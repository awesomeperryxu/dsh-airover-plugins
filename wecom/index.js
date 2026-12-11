// L2 厂商包：企业微信。能力声明必须与网关 CAPS.wecom 一致（ADR-0013 §能力矩阵）；
// 这里为 true 只表示真实可用。凭据与同步走网关既有 /__aipaddle/api/wecom/* 路由。
import { AiroverUnavailable } from 'dsh-airover-core'
import { createTurnHandler, TURN_PATH } from './turn.js'

export const inject = []

export const CAPS = Object.freeze({
  org: true, person: true, message: false, calendar: false, meeting: false,
  mail: false, drive: false, approval: false, sheet: false, sso: true,
})

const SYNC_PATH = '/__aipaddle/api/wecom/sync'
const CHANNELS_PATH = '/__aipaddle/api/im/channels'

function summary(detail) {
  if (!detail || typeof detail !== 'object') return '同步完成'
  const parts = [`扫描 ${detail.scanned ?? 0} 人`, `新绑定 ${detail.bound ?? 0} 人`]
  if (detail.deactivated) parts.push(`停用 ${detail.deactivated} 人`)
  if (detail.pending) parts.push(`待建号 ${detail.pending} 人`)
  return parts.join('，') + (detail.warnings?.length ? `；${detail.warnings.length} 条告警` : '')
}

export function createAdapter(airover) {
  return {
    id: 'wecom',
    name: '企业微信',
    caps: { ...CAPS },

    async status() {
      const view = await airover.api('GET', CHANNELS_PATH)
      const ch = (view?.channels ?? []).find(c => c.id === 'wecom')
      if (!ch) throw new AiroverUnavailable('网关未返回企业微信通道')
      return { ready: Boolean(ch.ready), detail: String(ch.detail ?? ''), caps: { ...CAPS }, lastSyncAt: ch.lastSyncAt ?? null }
    },

    actions: {
      /** 拉企微通讯录 → 本地快照 → 自动绑定 / 离职停用 / 未匹配进待建号。只读企微。 */
      async sync_org() {
        const r = await airover.api('POST', SYNC_PATH)
        return summary(r?.detail)
      },
    },
  }
}

export function apply(ctx) {
  ctx.inject(['airoverIm', 'airover'], c => c.effect(() => c.airoverIm.register(createAdapter(c.airover))))
  // 企微机器人 turn 路由（原 @aipaddle-dsh/wecom-bot）：网关把归一化消息送到成员自己的会话。
  ctx.inject(['webServer', 'sessionController'], c => c.effect(() => c.webServer.register({
    kind: 'exact',
    path: TURN_PATH,
    handler: createTurnHandler(c),
  }), 'aipaddle-wecom: turn route'))
}

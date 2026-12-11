// L2 厂商包：飞书（骨架，ADR-0013 迁移路径第 4 步：补组织/人员/扫码登录适配器）。
// caps 全 false 是刻意的：没有真实实现前不得声明能力。接入时同步改网关 CAPS.lark。
import { AiroverUnavailable } from 'dsh-airover-core'

export const inject = []

export const CAPS = Object.freeze({
  org: false, person: false, message: false, calendar: false, meeting: false,
  mail: false, drive: false, approval: false, sheet: false, sso: false,
})

const CHANNELS_PATH = '/__aipaddle/api/im/channels'

export function createAdapter(airover) {
  return {
    id: 'lark',
    name: '飞书',
    caps: { ...CAPS },

    async status() {
      const view = await airover.api('GET', CHANNELS_PATH)
      const ch = (view?.channels ?? []).find(c => c.id === 'lark')
      if (!ch) throw new AiroverUnavailable('网关未返回飞书通道')
      return { ready: Boolean(ch.ready), detail: String(ch.detail ?? ''), caps: { ...CAPS }, lastSyncAt: ch.lastSyncAt ?? null }
    },

    actions: {},
  }
}

export function apply(ctx) {
  ctx.inject(['airoverIm', 'airover'], c => c.effect(() => c.airoverIm.register(createAdapter(c.airover))))
}

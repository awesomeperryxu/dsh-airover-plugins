// 宿主半（ADR-0013）：IM 通道抽象层。厂商包把自己的适配器注册进来，统一工具按
// 「组织当前激活的那个通道」分发；本包不含任何厂商代码，也不直连 IM 平台。
import { defineTool } from '@deepseek-ai/dsh-tools'
import { CAPABILITIES, createRegistry } from './registry.js'

export { ADAPTER_VERSION, CAPABILITIES, createRegistry, validateAdapter } from './registry.js'

export const inject = []

async function channelsOf(airover) {
  const view = await airover.api('GET', '/__aipaddle/api/im/channels')
  return { active: view?.active ?? '', channels: Array.isArray(view?.channels) ? view.channels : [] }
}

function statusTool(c) {
  return defineTool({
    name: 'im_channel_status',
    description: '查看本组织 IM 通道：当前启用哪个通道、各通道是否已配置凭据、开通了哪些能力。用户问「IM/企微/钉钉/飞书接了吗、能做什么」时先调用。',
    parameters: {},
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          active: { type: 'string', required: true },
          channels: {
            type: 'array',
            required: true,
            items: {
              type: 'object',
              additionalProperties: false,
              properties: {
                id: { type: 'string', required: true },
                name: { type: 'string', required: true },
                ready: { type: 'boolean', required: true },
                detail: { type: 'string', required: true },
                caps: { type: 'array', required: true, items: { type: 'string' } },
              },
            },
          },
        },
      },
      render: (_args, value) => [{
        type: 'text',
        text: value.channels.map(ch => {
          const state = ch.id === value.active ? '当前启用' : ch.ready ? '已接入未启用' : '未接入'
          const caps = ch.caps.length ? `；能力：${ch.caps.join('、')}` : ''
          return `- ${ch.name}（${state}）${ch.detail}${caps}`
        }).join('\n') || '没有任何 IM 通道',
      }],
    },
    timeoutMs: 10_000,
    isConcurrencySafe: () => true,
    async execute() {
      const view = await channelsOf(c.airover)
      return {
        active: view.active,
        channels: view.channels.map(ch => ({
          id: String(ch.id),
          name: String(ch.name),
          ready: Boolean(ch.ready),
          detail: String(ch.detail ?? ''),
          caps: CAPABILITIES.filter(k => ch.caps?.[k] === true),
        })),
      }
    },
    presentCall: () => ({ card: 'generic', title: '查看 IM 通道状态', kind: 'search', rawInput: {} }),
  })
}

function syncTool(c, registry) {
  return defineTool({
    name: 'im_sync_org',
    description: '同步当前启用 IM 通道的通讯录到 AIPaddle 成员（自动绑定、离职停用、未匹配成员进待绑定）。管理员手动触发时用。',
    parameters: {},
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          channel: { type: 'string', required: true },
          detail: { type: 'string', required: true },
        },
      },
      render: (_args, value) => [{ type: 'text', text: `${value.channel} 通讯录同步：${value.detail}` }],
    },
    timeoutMs: 120_000,
    async execute() {
      const { active } = await channelsOf(c.airover)
      const result = await registry.dispatch(active, 'sync_org')
      return { channel: active, detail: typeof result === 'string' ? result : JSON.stringify(result ?? null) }
    },
    presentCall: () => ({ card: 'generic', title: '同步 IM 通讯录', kind: 'run', rawInput: {} }),
  })
}

function sendTool(c, registry) {
  return defineTool({
    name: 'im_send_message',
    description: '通过当前启用的 IM 通道给指定成员发一条文本消息。通道未开通主动外发时会返回「尚未开通此能力」，此时改让管理员在群里 @ 机器人。',
    parameters: {
      to: { type: 'string', required: true, description: '接收人：IM 账号（企微 userid / 钉钉 userid / 飞书 open_id）。' },
      text: { type: 'string', required: true, description: '消息正文，纯文本。' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          channel: { type: 'string', required: true },
          ok: { type: 'boolean', required: true },
        },
      },
      render: (_args, value) => [{ type: 'text', text: value.ok ? `已通过 ${value.channel} 发送` : `${value.channel} 发送未完成` }],
    },
    timeoutMs: 30_000,
    async execute(args) {
      const { active } = await channelsOf(c.airover)
      await registry.dispatch(active, 'send_message', { to: args.to, text: args.text })
      return { channel: active, ok: true }
    },
    presentCall: args => ({ card: 'generic', title: `发送 IM 消息给 ${args?.to ?? ''}`, kind: 'run', rawInput: args }),
  })
}

export function apply(ctx) {
  const registry = createRegistry()
  ctx.provide('airoverIm', registry)
  ctx.inject(['airover', 'tools'], c => {
    c.effect(() => c.tools.register(statusTool(c)), 'dsh-airover-im: im_channel_status')
    c.effect(() => c.tools.register(syncTool(c, registry)), 'dsh-airover-im: im_sync_org')
    c.effect(() => c.tools.register(sendTool(c, registry)), 'dsh-airover-im: im_send_message')
  })
}

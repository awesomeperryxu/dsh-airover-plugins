// 宿主半：身份文件由 supervisor 维护（root 所有，本进程只读），进程与成员一一绑定，所以这里不再验签。
// web 与 headless 两个 profile 都加载本插件；各能力按所需服务是否存在分别挂上（headless 没有 webServer）。
import { readFileSync } from 'node:fs'
import { defineTool } from '@deepseek-ai/dsh-tools'

export const inject = []

const ME_PATH = '/aipaddle/org/me'

function readIdentity() {
  try {
    const id = JSON.parse(readFileSync(process.env.AIPADDLE_IDENTITY_FILE ?? '', 'utf8'))
    return { userId: id.userId, name: id.name, role: id.role, tenantId: id.tenantId, tenantName: id.tenantName }
  } catch {
    return null
  }
}

// supervisor 把进程 cwd 设为成员自己的 workspace；首次进入即可直接对话，不必先选目录。
async function ensureDefaultWorkspace(ctx) {
  if (ctx.workspaceRegistry.list().length > 0) return
  await ctx.workspaceRegistry.create(process.cwd(), '我的工作区')
}

const hitSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    n: { type: 'integer', required: true },
    documentId: { type: 'string', required: true },
    title: { type: 'string', required: true },
    ord: { type: 'integer', required: true },
    content: { type: 'string', required: true },
    score: { type: 'number', required: true },
  },
}

/** 检索走成员自己的模型端口（supervisor 代查网关），租户与成员由端口绑定决定，本进程拿不到也改不了。 */
function kbTool() {
  return defineTool({
    name: 'kb_search',
    description: '检索本组织知识库（组织上传的制度、产品、流程等文档）。用户问到组织内部信息、规定、产品资料时先调用。'
      + '回答时在引用处用 [序号]《文档名》标注来源；结果与问题无关或不足以回答时如实说明，不要编造。',
    parameters: {
      query: { type: 'string', required: true, description: '检索内容：用户问题的关键表述，可改写成更利于检索的说法。' },
      k: { type: 'integer', description: '返回段落数，1–10，默认 5。' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          query: { type: 'string', required: true },
          results: { type: 'array', required: true, items: hitSchema },
        },
      },
      render: (_args, value) => [{
        type: 'text',
        text: value.results.length === 0
          ? `知识库中没有找到与「${value.query}」相关的内容。`
          : `知识库检索「${value.query}」，找到 ${value.results.length} 段：\n\n`
            + value.results.map(h => `[${h.n}]《${h.title}》（相关度 ${h.score}）\n${h.content}`).join('\n\n')
            + '\n\n引用时请标注 [序号]《文档名》。',
      }],
    },
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const url = process.env.AIPADDLE_KB_URL
      if (!url) throw new Error('知识库未启用')
      const r = await fetch(url, {
        method: 'POST', signal: exec.signal,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query: args.query, k: args.k ?? 5 }),
      })
      const body = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(body.error ?? `知识库检索失败 ${r.status}`)
      return { query: args.query, results: body.results }
    },
    presentCall: (args) => ({ card: 'generic', title: `检索知识库：${args?.query ?? ''}`, kind: 'search', rawInput: args }),
  })
}

// 自动化任务：把最近一次到期时刻报给 supervisor，容器还活着时由它把被回收的成员进程提前拉起来
const SCHEDULE_REPORT_URL = 'http://127.0.0.1:8080/__supervisor/schedule/next'
const REPORT_FALLBACK_MS = 10 * 60_000

function nextDueAt(entries) {
  let next
  for (const e of entries) {
    if (e.status !== 'active' || !e.scheduledAt) continue
    const floor = e.deliveryFloorEndsAt ? Date.parse(e.deliveryFloorEndsAt) : 0
    const at = Math.max(Date.parse(e.scheduledAt), Number.isFinite(floor) ? floor : 0)
    if (Number.isFinite(at) && (next === undefined || at < next)) next = at
  }
  return next === undefined ? null : new Date(next).toISOString()
}

async function reportSchedule(c) {
  const token = process.env.AIPADDLE_SCHEDULE_TOKEN
  if (!token) return
  try {
    const nextDue = nextDueAt(await c.schedule.catalog())
    await fetch(SCHEDULE_REPORT_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-aipaddle-service': token },
      body: JSON.stringify({ nextDueAt: nextDue }),
    })
  } catch (e) {
    c.logger?.warn?.('aipaddle-org: 上报自动化任务到期时间失败', e)
  }
}

export function apply(ctx) {
  ctx.inject(['workspaceRegistry'], (c) => {
    ensureDefaultWorkspace(c).catch(e => c.logger?.warn?.('aipaddle-org: 默认工作区创建失败', e))
  })
  ctx.inject(['webServer'], (c) => {
    c.effect(() => c.webServer.register({
      kind: 'exact',
      path: ME_PATH,
      handler: (req, res) => {
        const me = readIdentity()
        res.writeHead(me ? 200 : 503, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
        res.end(JSON.stringify(me ?? { error: 'identity_unavailable' }))
      },
    }), 'aipaddle-org: identity route')
  })
  ctx.inject(['schedule'], (c) => {
    const report = () => { void reportSchedule(c) }
    c.on('schedule/changed', report)
    report()
    // 兜底：漏掉一次变更通知也能在一轮内自愈
    c.effect(() => {
      const timer = setInterval(report, REPORT_FALLBACK_MS)
      timer.unref?.()
      return () => clearInterval(timer)
    }, 'aipaddle-org: schedule report fallback')
  })
  ctx.inject(['tools'], (c) => {
    c.effect(() => c.tools.register(kbTool()), 'aipaddle-org: kb_search tool')
  })
}

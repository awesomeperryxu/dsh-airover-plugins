// 宿主半：身份文件由 supervisor 维护（root 所有，本进程只读），进程与成员一一绑定，所以这里不再验签。
// web 与 headless 两个 profile 都加载本插件；各能力按所需服务是否存在分别挂上（headless 没有 webServer）。
import { readFileSync, renameSync, writeFileSync } from 'node:fs'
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

/** 任务板同样走成员自己的模型端口（supervisor 转发到网关），写入归属由端口绑定的成员决定。 */
const TASK_STATUS_LABEL = { todo: '待办', doing: '进行中', done: '已完成' }

async function taskCall(payload, exec) {
  const url = process.env.AIPADDLE_TASKS_URL
  if (!url) throw new Error('任务板未启用')
  const r = await fetch(url, {
    method: 'POST', signal: exec.signal,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const body = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(body.error ?? `任务板操作失败 ${r.status}`)
  return body
}

function taskListTool() {
  return defineTool({
    name: 'task_list',
    description: '查看本组织的团队任务板。数字员工开始一轮工作、或用户问「有什么要做的」时，先用 filter=me 看自己名下待办；'
      + '也可看未认领任务（filter=open）主动认领。',
    parameters: {
      filter: { type: 'string', enum: ['todo', 'me', 'open', 'board'], description: 'todo=我名下与未认领（默认）；me=指派给我；open=未认领；board=全部。' },
      status: { type: 'string', enum: ['todo', 'doing', 'done'], description: '只看某一状态。' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          tasks: {
            type: 'array', required: true, items: {
              type: 'object', additionalProperties: false,
              properties: {
                id: { type: 'string', required: true },
                title: { type: 'string', required: true },
                status: { type: 'string', required: true },
                priority: { type: 'string', required: true },
                dueAt: { type: 'string', required: true },
                assignee: { type: 'string', required: true },
                detail: { type: 'string', required: true },
              },
            },
          },
        },
      },
      render: (_args, value) => [{
        type: 'text',
        text: value.tasks.length === 0
          ? '任务板上没有符合条件的任务。'
          : `共 ${value.tasks.length} 个任务：\n\n` + value.tasks.map(t =>
            `- [${TASK_STATUS_LABEL[t.status] ?? t.status}] ${t.title}（${t.priority === 'high' ? '高' : t.priority === 'low' ? '低' : '普通'}优先级，负责人：${t.assignee}${t.dueAt ? `，截止 ${t.dueAt.slice(0, 10)}` : ''}）\n  编号 ${t.id}${t.detail ? `\n  ${t.detail}` : ''}`).join('\n'),
      }],
    },
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const body = await taskCall({ action: 'list', assignee: args.filter ?? 'todo', status: args.status }, exec)
      return { tasks: (body.tasks ?? []).map(t => ({ ...t, dueAt: t.dueAt ?? '' })) }
    },
    presentCall: (args) => ({ card: 'generic', title: `查看任务板${args?.filter ? `（${args.filter}）` : ''}`, kind: 'search', rawInput: args }),
  })
}

function taskCreateTool() {
  return defineTool({
    name: 'task_create',
    description: '在团队任务板上新建任务。用户交办一件事、或你判断需要后续跟进时使用；负责人可填成员姓名或数字员工名称。',
    parameters: {
      title: { type: 'string', required: true, description: '任务标题，单行，1–100 字。' },
      detail: { type: 'string', description: '任务说明，可以是步骤、验收标准等。' },
      assignee: { type: 'string', description: '负责人姓名（成员或数字员工）。不填=派给自己。' },
      assigneeKind: { type: 'string', enum: ['member', 'agent'], description: '重名时指定是成员还是数字员工。' },
      priority: { type: 'string', enum: ['low', 'normal', 'high'], description: '优先级，默认 normal。' },
      dueAt: { type: 'string', description: '截止日期，ISO 时间或 YYYY-MM-DD。' },
    },
    output: {
      schema: {
        type: 'object', additionalProperties: false,
        properties: {
          id: { type: 'string', required: true },
          title: { type: 'string', required: true },
          status: { type: 'string', required: true },
        },
      },
      render: (args, value) => [{
        type: 'text',
        text: `已创建任务「${value.title}」（编号 ${value.id}${args?.assignee ? `，负责人 ${args.assignee}` : '，负责人：我'}）。用 task_update 可改状态。`,
      }],
    },
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const body = await taskCall({
        action: 'create', title: args.title, detail: args.detail, priority: args.priority, dueAt: args.dueAt,
        assignee: args.assignee, assigneeKind: args.assigneeKind,
      }, exec)
      return { id: body.id, title: args.title, status: 'todo' }
    },
    presentCall: (args) => ({ card: 'generic', title: `新建任务：${args?.title ?? ''}`, kind: 'edit', rawInput: args }),
  })
}

function taskUpdateTool() {
  return defineTool({
    name: 'task_update',
    description: '修改任务状态。开始干活时把任务改成 doing，做完改成 done；不要替别人宣称完成。',
    parameters: {
      id: { type: 'string', required: true, description: '任务编号（task_list 返回的 id）。' },
      status: { type: 'string', required: true, enum: ['todo', 'doing', 'done'], description: '新状态。' },
    },
    output: {
      schema: {
        type: 'object', additionalProperties: false,
        properties: {
          id: { type: 'string', required: true },
          status: { type: 'string', required: true },
        },
      },
      render: (_args, value) => [{ type: 'text', text: `任务 ${value.id} 已改为「${TASK_STATUS_LABEL[value.status] ?? value.status}」。` }],
    },
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      await taskCall({ action: 'update', id: args.id, status: args.status }, exec)
      return { id: args.id, status: args.status }
    },
    presentCall: (args) => ({ card: 'generic', title: `更新任务状态：${args?.status ?? ''}`, kind: 'edit', rawInput: args }),
  })
}

/** 企业工具（项目/知识库文档/工作流）同样走成员自己的模型端口；权限由网关按调用成员复核。 */
const HEALTH_LABEL = { on_track: '正常', at_risk: '有风险', overdue: '已逾期', archived: '已归档' }
const PROJECT_STATUS_LABEL = { active: '进行中', archived: '已归档' }
const RUN_STATUS_LABEL = { succeeded: '成功', failed: '失败', running: '进行中' }

async function officeCall(payload, exec) {
  const url = process.env.AIPADDLE_OFFICE_URL
  if (!url) throw new Error('企业工具未启用')
  const r = await fetch(url, {
    method: 'POST', signal: exec.signal,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const body = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(body.error ?? `企业工具操作失败 ${r.status}`)
  return body
}

const textOutput = (schemaExtra = {}) => ({
  schema: {
    type: 'object', additionalProperties: false,
    properties: { text: { type: 'string', required: true }, ...schemaExtra },
  },
  render: (_args, value) => [{ type: 'text', text: value.text }],
})

function projectListTool() {
  return defineTool({
    name: 'project_list',
    description: '查看本组织的项目（PMO 视图）：进度、负责人、截止日期、健康度。用户问「项目进展」「有哪些项目」时先调用。只列出调用者有权看的项目。',
    parameters: {},
    output: textOutput(),
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(_args, exec) {
      const b = await officeCall({ action: 'project_list' }, exec)
      const list = b.projects ?? []
      if (!list.length) return { text: '没有可见的项目。' }
      return { text: `共 ${list.length} 个项目（今天 ${b.today}）：\n\n` + list.map(p => {
        const c = p.counts ?? {}
        return `- ${p.name}（${PROJECT_STATUS_LABEL[p.status] ?? p.status}，健康度 ${HEALTH_LABEL[p.health?.state] ?? p.health?.state ?? '未知'}`
          + `${p.dueDate ? `，截止 ${p.dueDate}` : ''}${p.owner ? `，负责人 ${p.owner}` : ''}）\n`
          + `  任务 ${c.tasksDone ?? 0}/${c.tasksTotal ?? 0} 完成${c.tasksOverdue ? `，逾期 ${c.tasksOverdue}` : ''}；`
          + `里程碑 ${c.milestonesDone ?? 0}/${c.milestonesTotal ?? 0} 完成${c.milestonesOverdue ? `，逾期 ${c.milestonesOverdue}` : ''}\n`
          + `  编号 ${p.id}`
      }).join('\n') }
    },
    presentCall: () => ({ card: 'generic', title: '查看项目', kind: 'search', rawInput: {} }),
  })
}

function projectDetailTool() {
  return defineTool({
    name: 'project_detail',
    description: '查看单个项目的明细：里程碑、任务、周报。需要汇总某个项目进展时使用；项目编号来自 project_list。',
    parameters: {
      id: { type: 'string', required: true, description: '项目编号（project_list 返回的 id）。' },
    },
    output: textOutput(),
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const b = await officeCall({ action: 'project_detail', id: args.id }, exec)
      const p = b.project ?? {}
      const c = p.counts ?? {}
      const head = `项目「${p.name}」（${PROJECT_STATUS_LABEL[p.status] ?? p.status}，健康度 ${HEALTH_LABEL[p.health?.state] ?? '未知'}`
        + `${p.dueDate ? `，截止 ${p.dueDate}` : ''}${p.owner?.name ? `，负责人 ${p.owner.name}` : ''}）\n`
        + `任务 ${c.tasksDone ?? 0}/${c.tasksTotal ?? 0} 完成${c.tasksOverdue ? `，逾期 ${c.tasksOverdue}` : ''}；`
        + `里程碑 ${c.milestonesDone ?? 0}/${c.milestonesTotal ?? 0} 完成${c.milestonesOverdue ? `，逾期 ${c.milestonesOverdue}` : ''}`
      const ms = (b.milestones ?? []).map(m => `- [${m.status === 'done' ? '已完成' : '未完成'}] ${m.title}${m.dueDate ? `（目标 ${m.dueDate}）` : ''}`)
      const ts = (b.tasks ?? []).slice(0, 30).map(t =>
        `- [${TASK_STATUS_LABEL[t.status] ?? t.status}] ${t.title}${t.assignee ? `（${t.assignee}）` : ''}${t.dueAt ? `，截止 ${String(t.dueAt).slice(0, 10)}` : ''}`)
      const report = b.report ? `\n\n周报：\n${String(b.report).slice(0, 2000)}` : ''
      return { text: head
        + (ms.length ? `\n\n里程碑：\n${ms.join('\n')}` : '\n\n没有里程碑。')
        + (ts.length ? `\n\n任务：\n${ts.join('\n')}` : '\n\n没有任务。')
        + report }
    },
    presentCall: (args) => ({ card: 'generic', title: '查看项目明细', kind: 'search', rawInput: args }),
  })
}

function projectCreateTool() {
  return defineTool({
    name: 'project_create',
    description: '新建项目。用户要立项、或一件事需要按项目跟踪时使用。负责人默认是调用者本人。',
    parameters: {
      name: { type: 'string', required: true, description: '项目名称，单行，1–60 字。' },
      description: { type: 'string', description: '项目说明，最多 2000 字。' },
      dueDate: { type: 'string', description: '截止日期，YYYY-MM-DD。' },
      owner: { type: 'string', description: '负责人：成员姓名。不填=自己；重名时填成员编号。' },
    },
    output: {
      schema: {
        type: 'object', additionalProperties: false,
        properties: { id: { type: 'string', required: true }, name: { type: 'string', required: true } },
      },
      render: (args, value) => [{ type: 'text', text: `已创建项目「${value.name}」（编号 ${value.id}）。用 milestone_create 可以加里程碑。` }],
    },
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const b = await officeCall({
        action: 'project_create', name: args.name, description: args.description,
        dueDate: args.dueDate, owner: args.owner,
      }, exec)
      return { id: b.id, name: args.name }
    },
    presentCall: (args) => ({ card: 'generic', title: `新建项目：${args?.name ?? ''}`, kind: 'edit', rawInput: args }),
  })
}

function milestoneCreateTool() {
  return defineTool({
    name: 'milestone_create',
    description: '给项目加里程碑。只有创建者、负责人或管理员可以加。',
    parameters: {
      projectId: { type: 'string', required: true, description: '项目编号（project_list 返回的 id）。' },
      title: { type: 'string', required: true, description: '里程碑名称，单行，1–60 字。' },
      dueDate: { type: 'string', description: '目标日期，YYYY-MM-DD。' },
    },
    output: {
      schema: {
        type: 'object', additionalProperties: false,
        properties: { id: { type: 'string', required: true }, title: { type: 'string', required: true } },
      },
      render: (_args, value) => [{ type: 'text', text: `已添加里程碑「${value.title}」（编号 ${value.id}）。` }],
    },
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const b = await officeCall({ action: 'milestone_create', projectId: args.projectId, title: args.title, dueDate: args.dueDate }, exec)
      return { id: b.id, title: args.title }
    },
    presentCall: (args) => ({ card: 'generic', title: `加里程碑：${args?.title ?? ''}`, kind: 'edit', rawInput: args }),
  })
}

function kbDocCreateTool() {
  return defineTool({
    name: 'kb_doc_create',
    description: '把本轮产出的文档（整理好的结论、方案、SOP 等）保存进组织知识库，后续全组织可检索。'
      + '正文用 Markdown。仅管理员与 AI 业务伙伴可写入；被拒绝时如实告诉用户，不要改写权限。',
    parameters: {
      title: { type: 'string', required: true, description: '文档标题，最多 80 字，会成为文件名。' },
      content: { type: 'string', required: true, description: '文档正文（Markdown），最多 20 万字。' },
    },
    output: {
      schema: {
        type: 'object', additionalProperties: false,
        properties: {
          id: { type: 'string', required: true },
          title: { type: 'string', required: true },
          status: { type: 'string', required: true },
        },
      },
      render: (_args, value) => [{
        type: 'text',
        text: `已提交《${value.title}》进知识库（编号 ${value.id}），后台解析与向量化完成后即可被 kb_search 检索到。`,
      }],
    },
    timeoutMs: 60_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const b = await officeCall({ action: 'kb_doc_create', title: args.title, content: args.content }, exec)
      return { id: b.id, title: args.title, status: b.status ?? 'processing' }
    },
    presentCall: (args) => ({ card: 'generic', title: `存入知识库：${args?.title ?? ''}`, kind: 'edit', rawInput: { title: args?.title } }),
  })
}

function workflowListTool() {
  return defineTool({
    name: 'workflow_list',
    description: '列出本组织已启用的工作流（名称、用途、最近一次运行结果）。用户要「跑某个流程」时先看有哪些。',
    parameters: {},
    output: textOutput(),
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    async execute(_args, exec) {
      const b = await officeCall({ action: 'workflow_list' }, exec)
      const list = b.workflows ?? []
      if (!list.length) return { text: '本组织还没有可运行的工作流。' }
      return { text: `共 ${list.length} 个工作流：\n\n` + list.map(w =>
        `- ${w.name}${w.description ? `：${w.description}` : ''}`
        + `\n  最近一次：${w.lastStatus ? RUN_STATUS_LABEL[w.lastStatus] ?? w.lastStatus : '从未运行'}；编号 ${w.id}`
      ).join('\n') }
    },
    presentCall: () => ({ card: 'generic', title: '查看工作流', kind: 'search', rawInput: {} }),
  })
}

function workflowRunTool() {
  return defineTool({
    name: 'workflow_run',
    description: '运行一个工作流（同步等待结果，可能耗时几分钟）。运行内容填本次要处理的具体输入，如「本周周报」「这个客户的资料」。',
    parameters: {
      id: { type: 'string', required: true, description: '工作流编号（workflow_list 返回的 id）。' },
      input: { type: 'string', description: '运行内容，最多 8000 字。' },
    },
    output: textOutput(),
    timeoutMs: 200_000,
    isConcurrencySafe: () => true,
    async execute(args, exec) {
      const b = await officeCall({ action: 'workflow_run', id: args.id, input: args.input ?? '' }, exec)
      const steps = (b.steps ?? []).map(s => `- [${s.ok ? '完成' : '失败'}] ${s.nodeType}${s.error ? `：${s.error}` : ''}`)
      return { text: `工作流运行 ${b.id}：${RUN_STATUS_LABEL[b.status] ?? b.status}（${b.ms ?? 0} ms）`
        + `${b.output ? `\n\n输出：\n${b.output}` : ''}`
        + `${b.error ? `\n\n错误：${b.error}` : ''}`
        + (steps.length ? `\n\n各步：\n${steps.join('\n')}` : '') }
    },
    presentCall: (args) => ({ card: 'generic', title: '运行工作流', kind: 'edit', rawInput: args }),
  })
}

// 自动化任务：把最近一次到期时刻写进家目录（成员连不上 supervisor 端口），容器还活着时由它把被回收的成员进程提前拉起来
const SCHEDULE_FILE = `${process.env.HOME ?? '/tmp'}/.dsh/schedule-next.json`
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
  try {
    const entries = await c.schedule.catalog()
    writeFileSync(SCHEDULE_FILE + '.tmp', JSON.stringify({ nextDueAt: nextDueAt(entries) }))
    renameSync(SCHEDULE_FILE + '.tmp', SCHEDULE_FILE)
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
    c.effect(() => c.tools.register(taskListTool()), 'aipaddle-org: task_list tool')
    c.effect(() => c.tools.register(taskCreateTool()), 'aipaddle-org: task_create tool')
    c.effect(() => c.tools.register(taskUpdateTool()), 'aipaddle-org: task_update tool')
    c.effect(() => c.tools.register(projectListTool()), 'aipaddle-org: project_list tool')
    c.effect(() => c.tools.register(projectDetailTool()), 'aipaddle-org: project_detail tool')
    c.effect(() => c.tools.register(projectCreateTool()), 'aipaddle-org: project_create tool')
    c.effect(() => c.tools.register(milestoneCreateTool()), 'aipaddle-org: milestone_create tool')
    c.effect(() => c.tools.register(kbDocCreateTool()), 'aipaddle-org: kb_doc_create tool')
    c.effect(() => c.tools.register(workflowListTool()), 'aipaddle-org: workflow_list tool')
    c.effect(() => c.tools.register(workflowRunTool()), 'aipaddle-org: workflow_run tool')
  })
}

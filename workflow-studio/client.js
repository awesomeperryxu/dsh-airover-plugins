// 工作流工作室：把画布从 org 里提取成独立插件。只支持网关已批准的四类节点
// （start / model / condition / end），旧 DSL 里的工具、审批、检索、循环等节点显式拒绝。
// 浏览器半必须自包含：ModuleLoader 不给手写插件解析相对模块。
window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/workflow-studio',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'aipaddle-workflow-studio'

    const zh = {
      title: '工作流工作室',
      subtitle: '在画布上编排开始、模型、条件、结束四类节点。保存与运行都走网关现有接口。',
      refresh: '刷新',
      loading: '正在加载工作流…',
      empty: '还没有工作流。新建一个，从开始节点连到结束节点。',
      error: '加载失败：{msg}',
      new: '新建工作流', open: '打开', run: '运行', save: '保存', back: '返回',
      saving: '正在保存…', saved: '已保存',
      'wf.name': '请填写工作流名称',
      'wf.name.placeholder': '工作流名称',
      'wf.desc.placeholder': '说明（可选）',
      'wf.enabled': '启用',
      'wf.start': '开始', 'wf.model': '模型', 'wf.condition': '条件', 'wf.end': '结束',
      'wf.system': '系统提示', 'wf.prompt': '提示词', 'wf.op': '判断方式', 'wf.value': '比较内容', 'wf.template': '输出模板',
      'wf.op.contains': '包含', 'wf.op.notContains': '不包含', 'wf.op.equals': '等于', 'wf.op.notEquals': '不等于',
      'wf.hint': '选中一个节点查看配置。拖动节点移动，点节点右侧端口再点目标节点连线。',
      'wf.startHint': '开始节点是执行入口，位置可以拖动，但不能删除。',
      'wf.add': '添加节点', 'wf.delNode': '删除节点', 'wf.edges': '连线',
      'wf.link': '连线', 'wf.linking': '点击目标节点完成连线', 'wf.unlink': '取消', 'wf.delete': '删除',
      'wf.true': '真', 'wf.false': '假',
      'wf.zoomIn': '放大', 'wf.zoomOut': '缩小', 'wf.fit': '适应画布', 'wf.layout': '自动布局',
      'wf.compat.title': '这个工作流不能在这里编辑',
      'wf.compat.hint': '画布只支持 start / model / condition / end 四类节点，并且不允许循环、悬空连线或缺失起止节点。请先在下方的报告里修正定义，或联系管理员处理。',
      'wf.compat.unsupported': '不支持的节点类型',
      'wf.compat.legacy': '工具、人工审批、检索、交付、循环等节点目前只是演示，不新增为运行节点。',
      'wf.invalid': '定义校验未通过，先处理这些错误再保存。',
      'wf.input': '运行输入', 'wf.runNow': '运行', 'wf.running': '运行中…', 'wf.output': '输出', 'wf.steps': '步骤',
      'wf.step.node': '节点', 'wf.step.type': '类型', 'wf.step.result': '结果', 'wf.step.tokens': 'Tokens',
      'wf.ok': '成功', 'wf.failed': '失败', 'wf.ms': '{ms} 毫秒', 'wf.badInput': '请先填写运行输入',
      'wf.selectStep': '点击步骤可定位到画布节点',
      'wf.noSteps': '这次运行没有产生步骤。',
      'wf.err.cycle': '工作流不能有环：节点「{id}」回连了。',
      'wf.err.unsupported': '节点「{id}」的类型「{type}」不受支持。',
      'wf.err.nodeLimit': '节点数超过上限（{n}）。',
      'wf.err.edgeLimit': '连线数超过上限（{n}）。',
    }
    const en = {
      title: 'Workflow studio',
      subtitle: 'Arrange start, model, condition and end nodes on a canvas. Saving and running use the existing gateway APIs.',
      refresh: 'Refresh',
      loading: 'Loading workflows…',
      empty: 'No workflows yet. Create one and connect start to end.',
      error: 'Failed to load: {msg}',
      new: 'New workflow', open: 'Open', run: 'Run', save: 'Save', back: 'Back',
      saving: 'Saving…', saved: 'Saved',
      'wf.name': 'Workflow name is required',
      'wf.name.placeholder': 'Workflow name',
      'wf.desc.placeholder': 'Description (optional)',
      'wf.enabled': 'Enabled',
      'wf.start': 'Start', 'wf.model': 'Model', 'wf.condition': 'Condition', 'wf.end': 'End',
      'wf.system': 'System prompt', 'wf.prompt': 'Prompt', 'wf.op': 'Operator', 'wf.value': 'Value', 'wf.template': 'Output template',
      'wf.op.contains': 'contains', 'wf.op.notContains': 'does not contain', 'wf.op.equals': 'equals', 'wf.op.notEquals': 'does not equal',
      'wf.hint': 'Select a node to edit it. Drag to move; click the port, then the target node, to connect.',
      'wf.startHint': 'The start node is the entry point: draggable, but not deletable.',
      'wf.add': 'Add node', 'wf.delNode': 'Delete node', 'wf.edges': 'Connections',
      'wf.link': 'Connect', 'wf.linking': 'Click the target node to connect', 'wf.unlink': 'Cancel', 'wf.delete': 'Delete',
      'wf.true': 'true', 'wf.false': 'false',
      'wf.zoomIn': 'Zoom in', 'wf.zoomOut': 'Zoom out', 'wf.fit': 'Fit', 'wf.layout': 'Auto layout',
      'wf.compat.title': 'This workflow cannot be edited here',
      'wf.compat.hint': 'The canvas only supports start / model / condition / end nodes, with no cycles, dangling edges, or missing start/end. Fix the definition using the report below, or ask an administrator.',
      'wf.compat.unsupported': 'Unsupported node types',
      'wf.compat.legacy': 'Tool, approval, retrieval, delivery and loop nodes are demos only; they are not runnable nodes.',
      'wf.invalid': 'Definition validation failed. Fix these errors before saving.',
      'wf.input': 'Run input', 'wf.runNow': 'Run', 'wf.running': 'Running…', 'wf.output': 'Output', 'wf.steps': 'Steps',
      'wf.step.node': 'Node', 'wf.step.type': 'Type', 'wf.step.result': 'Result', 'wf.step.tokens': 'Tokens',
      'wf.ok': 'Succeeded', 'wf.failed': 'Failed', 'wf.ms': '{ms} ms', 'wf.badInput': 'Enter a run input first',
      'wf.selectStep': 'Click a step to locate its node on the canvas.',
      'wf.noSteps': 'This run produced no steps.',
      'wf.err.cycle': 'Workflows cannot contain cycles: node "{id}" connects back.',
      'wf.err.unsupported': 'Node "{id}" has unsupported type "{type}".',
      'wf.err.nodeLimit': 'Too many nodes (limit {n}).',
      'wf.err.edgeLimit': 'Too many edges (limit {n}).',
    }

    const STYLES = `
.apd-ws { font-size: 13px; color: var(--dsw-alias-label-primary); }
.apd-ws-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
.apd-ws-bar p { margin: 0; color: var(--dsw-alias-label-secondary); flex: 1; }
.apd-ws-btn { padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.apd-ws-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-ws-btn[disabled] { opacity: .45; cursor: not-allowed; }
.apd-ws-primary { padding: 5px 14px; border-radius: 8px; border: 0; background: var(--dsw-alias-brand-primary, #4f46e5); color: #fff; font: inherit; cursor: pointer; }
.apd-ws-primary[disabled] { opacity: .5; cursor: not-allowed; }
.apd-ws-off { color: var(--dsw-alias-label-secondary); }
.apd-ws-table { width: 100%; border-collapse: collapse; }
.apd-ws-table th { text-align: left; font-weight: 400; color: var(--dsw-alias-label-secondary); padding: 7px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-ws-table td { padding: 7px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); }
.apd-ws-grid { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 12px; }
.apd-ws-canvas { position: relative; overflow: auto; height: 460px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); border-radius: 10px; background:
  radial-gradient(circle, rgba(127,127,127,.18) 1px, transparent 1px) 0 0 / 16px 16px; }
.apd-ws-scale { position: relative; }
.apd-ws-node { position: absolute; width: 168px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: var(--dsw-alias-bg-elevated, #1c1c22); cursor: grab; user-select: none; }
.apd-ws-node b { display: block; font-weight: 500; font-size: 12px; }
.apd-ws-node span { display: block; margin-top: 4px; font-size: 11px; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.apd-ws-node[data-sel="true"] { border-color: var(--dsw-alias-brand-primary, #6366f1); box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary, #6366f1); }
.apd-ws-node[data-focus="true"] { border-color: #22c55e; box-shadow: 0 0 0 2px rgba(34,197,94,.5); }
.apd-ws-port { position: absolute; right: -9px; top: 50%; transform: translateY(-50%); min-width: 18px; height: 18px; padding: 0 3px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.45)); background: var(--dsw-alias-bg-elevated, #1c1c22); color: inherit; font-size: 9px; line-height: 16px; cursor: crosshair; }
.apd-ws-port[data-when="false"] { top: 72%; }
.apd-ws-port[data-when="true"] { top: 28%; }
.apd-ws-port[data-on="true"] { border-color: var(--dsw-alias-brand-primary, #6366f1); color: var(--dsw-alias-brand-primary, #6366f1); }
.apd-ws-panel { border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); border-radius: 10px; padding: 10px; overflow: auto; max-height: 460px; }
.apd-ws-panel h3 { margin: 10px 0 6px; font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.apd-ws-panel label { display: block; margin: 8px 0; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-ws-panel input, .apd-ws-panel textarea, .apd-ws-panel select { display: block; width: 100%; box-sizing: border-box; margin-top: 4px; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-ws-panel textarea { min-height: 64px; resize: vertical; }
.apd-ws-edges { list-style: none; margin: 0; padding: 0; font-size: 12px; }
.apd-ws-edges li { display: flex; justify-content: space-between; gap: 8px; padding: 3px 0; color: var(--dsw-alias-label-secondary); }
.apd-ws-msg { margin: 6px 0; font-size: 12px; }
.apd-ws-msg[data-kind="error"] { color: #f87171; }
.apd-ws-alert { border: 1px solid rgba(248,113,113,.5); border-radius: 10px; padding: 12px; margin: 10px 0; }
.apd-ws-alert h3 { margin: 0 0 6px; font-size: 13px; }
.apd-ws-alert ul { margin: 6px 0; padding-left: 18px; font-size: 12px; }
.apd-ws-run { margin-top: 12px; border-top: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); padding-top: 10px; }
.apd-ws-run textarea { width: 100%; box-sizing: border-box; min-height: 64px; padding: 8px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-ws-steps { list-style: none; margin: 6px 0 0; padding: 0; }
.apd-ws-steps li { padding: 4px 6px; border-radius: 6px; cursor: pointer; font-size: 12px; }
.apd-ws-steps li:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-ws-out { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 12px; background: rgba(127,127,127,.08); padding: 8px; border-radius: 8px; }
`

    // ---- 纯函数：校验、布局、缩放、定位（不碰 DOM，单测直接调用）----
    const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
    const TYPES = ['start', 'model', 'condition', 'end']
    const OPS = ['contains', 'notContains', 'equals', 'notEquals']
    const LIMITS = { nodes: 30, edges: 60, definitionBytes: 128 * 1024, system: 4000, prompt: 8000, template: 4000, value: 200 }
    const LEGACY = { tool: '工具', approval: '人工审批', retrieval: '检索', delivery: '交付', loop: '循环', subworkflow: '子工作流', foreach: '遍历', retry: '重试', parallel: '并行', delay: '延时' }

    const asStr = (v, max, allowEmpty = true) => typeof v !== 'string' ? null : (!allowEmpty && !v.trim()) ? null : v.length > max ? null : v
    const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => vars && k in vars ? String(vars[k]) : m)
    const pos = v => { const n = typeof v === 'number' && Number.isFinite(v) ? v : 0; return Math.min(4000, Math.max(0, Math.round(n))) }
    const err = (code, message, extra) => ({ code, message, ...extra })

    /** 与网关 parseDefinition 同规则归一化；额外把不支持的节点类型收集成兼容报告。 */
    function normalizeDefinition(raw) {
      const errors = []
      const unsupported = []
      const fail = e => ({ ok: false, errors: [e], unsupported })
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail(err('shape', '工作流定义格式不正确'))
      let size = 0
      try { size = JSON.stringify(raw).length } catch { return fail(err('shape', '工作流定义无法序列化')) }
      if (size > LIMITS.definitionBytes) return fail(err('too_large', '工作流定义过大（上限 128KB）'))
      const r = raw
      if (!Array.isArray(r.nodes) || !Array.isArray(r.edges)) return fail(err('shape', '工作流定义缺少 nodes / edges'))
      if (!r.nodes.length) return fail(err('empty', '至少需要一个开始节点'))
      if (r.nodes.length > LIMITS.nodes) return fail(err('node_limit', '节点数超过上限（30）'))
      if (r.edges.length > LIMITS.edges) return fail(err('edge_limit', '连线数超过上限（60）'))

      for (const item of r.nodes) {
        const type = item && typeof item === 'object' ? item.type : undefined
        if (typeof type === 'string' && !TYPES.includes(type)) {
          const id = typeof item.id === 'string' ? item.id : '?'
          unsupported.push({ id, type })
          errors.push(err('unsupported_type', `节点「${id}」类型「${type}」不受支持（仅支持 start/model/condition/end）`, { nodeId: id, nodeType: type }))
        }
      }
      if (unsupported.length) return { ok: false, errors, unsupported }

      const nodes = []
      const seen = new Set()
      for (const item of r.nodes) {
        if (!item || typeof item !== 'object') return fail(err('bad_node', '节点格式不正确'))
        const n = item
        if (typeof n.id !== 'string' || n.id.length > 32 || !ID_RE.test(n.id)) return fail(err('bad_id', '节点 id 只能用小写字母、数字和单个连字符（最长 32 位）'))
        if (seen.has(n.id)) return fail(err('dup_id', `节点 id 重复：${n.id}`))
        seen.add(n.id)
        if (typeof n.type !== 'string' || !TYPES.includes(n.type)) return fail(err('unsupported_type', `节点「${n.id}」类型「${String(n.type)}」不受支持（仅支持 start/model/condition/end）`, { nodeId: n.id, nodeType: n.type }))
        const cfgIn = n.config ?? {}
        if (typeof cfgIn !== 'object' || Array.isArray(cfgIn)) return fail(err('bad_config', `节点「${n.id}」配置格式不正确`))
        const config = {}
        if (n.type === 'model') {
          const system = asStr(cfgIn.system ?? '', LIMITS.system)
          const prompt = asStr(cfgIn.prompt, LIMITS.prompt, false)
          if (system === null) return fail(err('bad_config', `节点「${n.id}」系统提示过长`))
          if (prompt === null) return fail(err('bad_config', `节点「${n.id}」提示词不能为空且不超过 ${LIMITS.prompt} 字`))
          config.system = system
          config.prompt = prompt
        } else if (n.type === 'condition') {
          if (typeof cfgIn.op !== 'string' || !OPS.includes(cfgIn.op)) return fail(err('bad_config', `节点「${n.id}」判断方式不正确`))
          const value = asStr(cfgIn.value ?? '', LIMITS.value)
          if (value === null) return fail(err('bad_config', `节点「${n.id}」比较内容过长`))
          config.op = cfgIn.op
          config.value = value
        } else if (n.type === 'end') {
          const template = asStr(cfgIn.template ?? '{{text}}', LIMITS.template)
          if (template === null) return fail(err('bad_config', `节点「${n.id}」输出模板过长`))
          config.template = template
        }
        nodes.push({ id: n.id, type: n.type, x: pos(n.x), y: pos(n.y), config })
      }

      const byId = new Map(nodes.map(n => [n.id, n]))
      const starts = nodes.filter(n => n.type === 'start')
      if (starts.length !== 1) return fail(err('start', '必须且只能有一个开始节点'))
      if (!nodes.some(n => n.type === 'end')) return fail(err('end', '至少需要一个结束节点'))

      const edges = []
      const keys = new Set()
      for (const item of r.edges) {
        if (!item || typeof item !== 'object') return fail(err('bad_edge', '连线格式不正确'))
        const e = item
        if (typeof e.from !== 'string' || typeof e.to !== 'string') return fail(err('bad_edge', '连线缺少起点或终点'))
        const from = byId.get(e.from)
        const to = byId.get(e.to)
        if (!from) return fail(err('bad_edge', `连线起点不存在：${e.from}`))
        if (!to) return fail(err('bad_edge', `连线终点不存在：${e.to}`))
        if (from.type === 'end') return fail(err('bad_edge', `结束节点「${from.id}」不能再连接后续节点`))
        let when
        if (e.when !== undefined) {
          if (e.when !== 'true' && e.when !== 'false') return fail(err('bad_branch', '条件连线的分支只能是 true / false'))
          if (from.type !== 'condition') return fail(err('bad_branch', `节点「${from.id}」不是条件节点，不能带分支`))
          when = e.when
        }
        const key = `${e.from}\u0000${when ?? ''}`
        if (keys.has(key)) return fail(err('dup_branch', `节点「${from.id}」的分支有重复连线`))
        keys.add(key)
        edges.push(when ? { from: e.from, to: e.to, when } : { from: e.from, to: e.to })
      }

      const outs = new Map()
      for (const e of edges) {
        if (!outs.has(e.from)) outs.set(e.from, [])
        outs.get(e.from).push(e)
      }
      for (const n of nodes) {
        const list = outs.get(n.id) ?? []
        if (n.type === 'end') continue
        if (n.type === 'condition') {
          const t = list.filter(e => e.when === 'true').length
          const f = list.filter(e => e.when === 'false').length
          if (t !== 1 || f !== 1 || list.length !== 2) return fail(err('branch', `条件节点「${n.id}」必须连一条真分支和一条假分支`))
        } else if (list.length !== 1) {
          return fail(err('arity', `节点「${n.id}」必须连接且只连接一个后续节点`))
        }
      }

      const reached = new Set([starts[0].id])
      const queue = [starts[0].id]
      while (queue.length) {
        const id = queue.shift()
        for (const e of outs.get(id) ?? []) {
          if (!reached.has(e.to)) { reached.add(e.to); queue.push(e.to) }
        }
      }
      const unreachable = nodes.find(n => !reached.has(n.id))
      if (unreachable) return fail(err('unreachable', `节点「${unreachable.id}」从开始节点走不到`))

      const color = new Map()
      const visit = id => {
        color.set(id, 1)
        for (const e of outs.get(id) ?? []) {
          const c = color.get(e.to)
          if (c === 1) return false
          if (!c && !visit(e.to)) return false
        }
        color.set(id, 2)
        return true
      }
      if (!visit(starts[0].id)) return fail(err('cycle', '工作流不能有环，请删掉回连的连线'))

      return { ok: true, definition: { nodes, edges }, errors, unsupported }
    }

    /** 确定性自动布局：按最长路径分层，层内按 id 排序。要求图已通过校验。 */
    function autoLayout(nodes, edges) {
      if (!nodes.length) return nodes
      const ids = new Set(nodes.map(n => n.id))
      const outs = new Map()
      const indeg = new Map(nodes.map(n => [n.id, 0]))
      for (const e of edges) {
        if (!ids.has(e.from) || !ids.has(e.to)) continue
        if (!outs.has(e.from)) outs.set(e.from, [])
        outs.get(e.from).push(e.to)
        indeg.set(e.to, (indeg.get(e.to) ?? 0) + 1)
      }
      const ready = [...indeg.entries()].filter(([, d]) => d === 0).map(([id]) => id).sort()
      const depth = new Map(ready.map(id => [id, 0]))
      while (ready.length) {
        const id = ready.shift()
        for (const to of (outs.get(id) ?? []).slice().sort()) {
          depth.set(to, Math.max(depth.get(to) ?? 0, (depth.get(id) ?? 0) + 1))
          indeg.set(to, indeg.get(to) - 1)
          if (indeg.get(to) === 0) { ready.push(to); ready.sort() }
        }
      }
      const layers = []
      for (const n of nodes) {
        const d = depth.get(n.id) ?? 0
        if (!layers[d]) layers[d] = []
        layers[d].push(n.id)
      }
      const placed = new Map()
      layers.forEach((idsInLayer, d) => {
        idsInLayer.sort()
        idsInLayer.forEach((id, i) => placed.set(id, { x: 40 + d * 240, y: 40 + i * 120 }))
      })
      return nodes.map(n => ({ ...n, ...(placed.get(n.id) ?? { x: n.x, y: n.y }) }))
    }

    const clampZoom = z => {
      const n = typeof z === 'number' && Number.isFinite(z) ? Math.round(z * 10) / 10 : 1
      return Math.min(2, Math.max(0.5, n))
    }

    /** 拖动换算：屏幕位移先减去滚动、再除以缩放，最后减抓取点偏移。 */
    function dragPos({ clientX, clientY, rectLeft, rectTop, scrollLeft, scrollTop, grabX, grabY, zoom }) {
      const z = clampZoom(zoom)
      const x = Math.round((clientX - rectLeft + scrollLeft) / z - grabX)
      const y = Math.round((clientY - rectTop + scrollTop) / z - grabY)
      return { x: Math.min(4000, Math.max(0, x)), y: Math.min(4000, Math.max(0, y)) }
    }

    /** 运行定位：把节点中心滚到视口中心。 */
    function centerOn(node, size, zoom, nodeW = 168, nodeH = 60) {
      const z = clampZoom(zoom)
      return {
        left: Math.max(0, Math.round(node.x * z + (nodeW * z) / 2 - size.width / 2)),
        top: Math.max(0, Math.round(node.y * z + (nodeH * z) / 2 - size.height / 2)),
      }
    }

    function fitZoom(contentW, contentH, viewW, viewH) {
      if (!viewW || !viewH || !contentW || !contentH) return 1
      return clampZoom(Math.min(viewW / (contentW + 60), viewH / (contentH + 60)))
    }

    const blankDef = () => ({
      nodes: [
        { id: 'start', type: 'start', x: 40, y: 40, config: {} },
        { id: 'end', type: 'end', x: 520, y: 40, config: { template: '{{text}}' } },
      ],
      edges: [{ from: 'start', to: 'end' }],
    })

    const api = (method, path, body) => fetch(path, {
      method,
      cache: 'no-store',
      credentials: 'same-origin',
      headers: { 'x-aipaddle-csrf': '1', ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    }).then(r => r.json().catch(() => ({})).then(b => {
      if (!r.ok) throw new Error(b.error || `HTTP ${r.status}`)
      return b
    }))

    function CompatReport(props) {
      const { t, result } = props
      const legacy = result.errors.filter(e => e.code === 'unsupported_type')
      const rest = result.errors.filter(e => e.code !== 'unsupported_type')
      return h('div', { className: 'apd-ws-alert', role: 'alert', 'data-testid': 'wf-compat-report' },
        h('h3', null, t('wf.compat.title')),
        h('p', { className: 'apd-ws-off' }, t('wf.compat.hint')),
        legacy.length ? h(React.Fragment, null,
          h('h3', null, t('wf.compat.unsupported')),
          h('ul', null, legacy.map((e, i) => h('li', { key: i }, `${e.nodeId ?? '?'} · ${e.nodeType}${LEGACY[e.nodeType] ? `（${LEGACY[e.nodeType]}）` : ''}`))),
          h('p', { className: 'apd-ws-off' }, t('wf.compat.legacy'))) : null,
        rest.length ? h('ul', null, rest.map((e, i) => h('li', { key: i }, e.message))) : null)
    }

    function Editor(props) {
      const { t, onBack, onSaved } = props
      const initial = props.initial
      const norm0 = React.useMemo(() => normalizeDefinition(initial.definition), [])
      const [name, setName] = React.useState(initial.name ?? '')
      const [description, setDescription] = React.useState(initial.description ?? '')
      const [enabled, setEnabled] = React.useState(initial.enabled !== false)
      const [def, setDef] = React.useState(() => norm0.ok ? norm0.definition : null)
      const [sel, setSel] = React.useState(() => norm0.ok ? (norm0.definition.nodes[0]?.id ?? null) : null)
      const [focus, setFocus] = React.useState(null)
      const [link, setLink] = React.useState(null)
      const [zoom, setZoom] = React.useState(1)
      const [msg, setMsg] = React.useState(null)
      const [input, setInput] = React.useState('')
      const [runState, setRunState] = React.useState({ status: 'idle' })
      const canvas = React.useRef(null)
      const drag = React.useRef(null)

      const compat = React.useMemo(() => def ? normalizeDefinition(def) : norm0, [def, norm0])

      React.useEffect(() => {
        const move = e => {
          const d = drag.current
          if (!d || !canvas.current) return
          if (!d.moved && Math.abs(e.clientX - d.x0) < 4 && Math.abs(e.clientY - d.y0) < 4) return
          d.moved = true
          const rect = canvas.current.getBoundingClientRect()
          const p = dragPos({
            clientX: e.clientX, clientY: e.clientY, rectLeft: rect.left, rectTop: rect.top,
            scrollLeft: canvas.current.scrollLeft, scrollTop: canvas.current.scrollTop,
            grabX: d.grabX, grabY: d.grabY, zoom: d.zoom,
          })
          setDef(cur => cur ? { ...cur, nodes: cur.nodes.map(n => n.id === d.id ? { ...n, x: p.x, y: p.y } : n) } : cur)
        }
        const up = () => { drag.current = null }
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', up)
        window.addEventListener('pointercancel', up)
        return () => {
          window.removeEventListener('pointermove', move)
          window.removeEventListener('pointerup', up)
          window.removeEventListener('pointercancel', up)
        }
      }, [])

      const connect = to => {
        if (!link) return
        if (to === link.from) { setLink(null); return }
        const { from, when } = link
        setDef(d => d ? {
          ...d,
          edges: [...d.edges.filter(e => !(e.from === from && e.when === when)), when ? { from, to, when } : { from, to }],
        } : d)
        setLink(null)
        setMsg(null)
      }

      const startDrag = (n, e) => {
        if (e.button !== 0) return
        if (link) { connect(n.id); return }
        setSel(n.id)
        if (!canvas.current) return
        const rect = canvas.current.getBoundingClientRect()
        drag.current = {
          id: n.id, moved: false, x0: e.clientX, y0: e.clientY, zoom,
          grabX: (e.clientX - rect.left + canvas.current.scrollLeft) / zoom - n.x,
          grabY: (e.clientY - rect.top + canvas.current.scrollTop) / zoom - n.y,
        }
        e.preventDefault()
      }

      if (!def) {
        return h('div', { className: 'apd-ws', 'data-testid': 'workflow-studio-compat' },
          h('style', null, STYLES),
          h('div', { className: 'apd-ws-bar' },
            h('button', { type: 'button', className: 'apd-ws-btn', onClick: onBack }, `← ${t('back')}`),
            h('p', null, initial.name ?? '')),
          h(CompatReport, { t, result: norm0 }))
      }

      const node = def.nodes.find(n => n.id === sel) ?? null
      const patchNode = patch => setDef(d => ({ ...d, nodes: d.nodes.map(n => n.id === sel ? { ...n, config: { ...n.config, ...patch } } : n) }))
      const removeNode = () => {
        if (!node || node.type === 'start') return
        setDef(d => ({ nodes: d.nodes.filter(n => n.id !== sel), edges: d.edges.filter(e => e.from !== sel && e.to !== sel) }))
        setSel(null)
      }
      const addNode = type => {
        let id = type
        let i = 1
        while (def.nodes.some(n => n.id === id)) id = `${type}-${i++}`
        const config = type === 'model' ? { system: '', prompt: '{{text}}' } : type === 'condition' ? { op: 'contains', value: '' } : { template: '{{text}}' }
        setDef(d => ({ ...d, nodes: [...d.nodes, { id, type, x: 40 + (d.nodes.length % 4) * 240, y: 40 + Math.floor(d.nodes.length / 4) * 120, config }] }))
        setSel(id)
      }

      const save = () => {
        if (!name.trim()) { setMsg({ kind: 'error', text: t('wf.name') }); return }
        if (!compat.ok) { setMsg({ kind: 'error', text: t('wf.invalid') }); return }
        setMsg({ kind: 'info', text: t('saving') })
        const body = { name: name.trim(), description: description.trim(), enabled, definition: compat.definition }
        const p = initial.id
          ? api('PATCH', `/__aipaddle/api/workflows/${initial.id}`, body)
          : api('POST', '/__aipaddle/api/workflows', body)
        p.then(d => { setMsg({ kind: 'info', text: t('saved') }); onSaved(d.id ?? initial.id) })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }

      const scrollToNode = id => {
        const n = def.nodes.find(x => x.id === id)
        if (!n || !canvas.current) return
        setFocus(id)
        const p = centerOn(n, { width: canvas.current.clientWidth, height: canvas.current.clientHeight }, zoom)
        canvas.current.scrollTo({ left: p.left, top: p.top, behavior: 'smooth' })
      }

      const run = () => {
        if (!input.trim()) { setRunState({ status: 'error', message: t('wf.badInput') }); return }
        if (!initial.id) { setRunState({ status: 'error', message: t('wf.name') }); return }
        setRunState({ status: 'busy' })
        api('POST', `/__aipaddle/api/workflows/${initial.id}/run`, { input })
          .then(d => {
            setRunState({ status: 'done', res: d })
            const last = d.steps && d.steps.length ? d.steps[d.steps.length - 1].nodeId : null
            if (last) scrollToNode(last)
          })
          .catch(e => setRunState({ status: 'error', message: e.message }))
      }

      const contents = def.nodes
      const width = Math.max(760, ...contents.map(n => n.x + 220))
      const height = Math.max(420, ...contents.map(n => n.y + 150))
      const fit = () => {
        if (!canvas.current) return
        setZoom(fitZoom(width, height, canvas.current.clientWidth, canvas.current.clientHeight))
        canvas.current.scrollTo({ left: 0, top: 0 })
      }

      const byId = id => def.nodes.find(n => n.id === id)
      const previewOf = n => n.type === 'model' ? (n.config.system ? `[${n.config.system.slice(0, 12)}] ` : '') + (n.config.prompt ?? '')
        : n.type === 'condition' ? `${t(`wf.op.${n.config.op}`)} «${n.config.value ?? ''}»`
          : n.type === 'end' ? (n.config.template || '') : '{{input}}'

      const port = (n, when, label) => h('button', {
        key: when ?? 'next', type: 'button', className: 'apd-ws-port',
        'data-when': when ?? 'next', 'data-on': link && link.from === n.id && link.when === when,
        title: when ? `${t('wf.link')}（${label}）` : t('wf.link'),
        onPointerDown: e => e.stopPropagation(),
        onClick: e => { e.stopPropagation(); setLink(link && link.from === n.id && link.when === when ? null : { from: n.id, when }) },
      }, label)

      const nodeBox = n => h('div', {
        key: n.id, className: 'apd-ws-node', 'data-sel': sel === n.id, 'data-focus': focus === n.id,
        'data-testid': `wf-node-${n.id}`, style: { left: n.x, top: n.y }, onPointerDown: e => startDrag(n, e),
      },
        h('b', null, `${t(`wf.${n.type}`)} · ${n.id}`),
        h('span', null, previewOf(n) || '—'),
        n.type === 'end' ? null : n.type === 'condition'
          ? [port(n, 'true', t('wf.true')), port(n, 'false', t('wf.false'))]
          : port(n, undefined, '→'))

      const edgeList = h('ul', { className: 'apd-ws-edges' }, def.edges.map((e, i) => h('li', { key: `${e.from}-${e.to}-${e.when ?? ''}-${i}` },
        h('span', null, `${e.from} → ${e.to}${e.when ? `（${e.when === 'true' ? t('wf.true') : t('wf.false')}）` : ''}`),
        h('button', { type: 'button', className: 'apd-ws-btn', style: { padding: '1px 8px' }, onClick: () => setDef(d => ({ ...d, edges: d.edges.filter((_, j) => j !== i) })) }, t('wf.delete')))))
      const edgeLines = def.edges.map((e, i) => {
        const a = byId(e.from)
        const b = byId(e.to)
        if (!a || !b) return null
        return h('line', {
          key: i, x1: a.x + 168, y1: a.y + (e.when === 'true' ? 30 : e.when === 'false' ? 62 : 36), x2: b.x, y2: b.y + 36,
          stroke: e.when === 'true' ? '#22c55e' : e.when === 'false' ? '#f59e0b' : 'var(--dsw-alias-label-secondary, #888)',
          strokeWidth: 1.5, markerEnd: 'url(#apd-ws-arrow)',
        })
      })

      const inspector = !node ? h('p', { className: 'apd-ws-off' }, t('wf.hint')) : h(React.Fragment, null,
        h('h3', null, `${t(`wf.${node.type}`)} · ${node.id}`),
        node.type === 'start' ? h('p', { className: 'apd-ws-off' }, t('wf.startHint')) : null,
        node.type === 'model' ? h(React.Fragment, null,
          h('label', null, t('wf.system'), h('textarea', { value: node.config.system ?? '', onChange: e => patchNode({ system: e.target.value }) })),
          h('label', null, t('wf.prompt'), h('textarea', { value: node.config.prompt ?? '', onChange: e => patchNode({ prompt: e.target.value }) }))) : null,
        node.type === 'condition' ? h(React.Fragment, null,
          h('label', null, t('wf.op'), h('select', { value: node.config.op ?? 'contains', onChange: e => patchNode({ op: e.target.value }) },
            OPS.map(op => h('option', { key: op, value: op }, t(`wf.op.${op}`))))),
          h('label', null, t('wf.value'), h('input', { value: node.config.value ?? '', onChange: e => patchNode({ value: e.target.value }) }))) : null,
        node.type === 'end' ? h('label', null, t('wf.template'), h('input', { value: node.config.template ?? '', onChange: e => patchNode({ template: e.target.value }) })) : null,
        node.type === 'start' ? null : h('button', { type: 'button', className: 'apd-ws-btn', style: { marginTop: 0 }, onClick: removeNode }, t('wf.delNode')))

      const steps = runState.status === 'done' && runState.res ? runState.res.steps ?? [] : []

      return h('div', { className: 'apd-ws', 'data-testid': 'workflow-studio-editor', 'data-zoom': zoom },
        h('style', null, STYLES),
        h('div', { className: 'apd-ws-bar' },
          h('button', { type: 'button', className: 'apd-ws-btn', 'data-testid': 'workflow-back', onClick: onBack }, `← ${t('back')}`),
          h('button', { type: 'button', className: 'apd-ws-primary', 'data-testid': 'workflow-save', onClick: save }, t('save')),
          h('span', { className: 'apd-ws-off' }, t('wf.selectStep'))),
        h('div', { className: 'apd-ws-bar' },
          h('input', { placeholder: t('wf.name.placeholder'), 'aria-label': t('wf.name.placeholder'), value: name, maxLength: 64, style: { flex: '1 1 200px' }, onChange: e => setName(e.target.value) }),
          h('input', { placeholder: t('wf.desc.placeholder'), 'aria-label': t('wf.desc.placeholder'), value: description, maxLength: 500, style: { flex: '2 1 260px' }, onChange: e => setDescription(e.target.value) }),
          h('label', { style: { display: 'flex', gap: 6, alignItems: 'center', fontSize: 12 } },
            h('input', { type: 'checkbox', checked: enabled, onChange: e => setEnabled(e.target.checked) }), t('wf.enabled'))),
        msg ? h('p', { className: 'apd-ws-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
        link ? h('p', { className: 'apd-ws-msg', role: 'status' }, `${t('wf.linking')} `,
          h('button', { type: 'button', className: 'apd-ws-btn', style: { padding: '1px 8px' }, onClick: () => setLink(null) }, t('wf.unlink'))) : null,
        compat.ok ? null : h('div', { className: 'apd-ws-alert', role: 'alert', 'data-testid': 'wf-inline-errors' },
          h('p', null, t('wf.invalid')),
          h('ul', null, compat.errors.map((e, i) => h('li', { key: i }, e.message)))),
        h('div', { className: 'apd-ws-bar' },
          h('button', { type: 'button', className: 'apd-ws-btn', 'data-testid': 'wf-zoom-out', onClick: () => setZoom(z => clampZoom(z - 0.1)) }, '−'),
          h('span', { className: 'apd-ws-off', 'data-testid': 'wf-zoom-level' }, `${Math.round(zoom * 100)}%`),
          h('button', { type: 'button', className: 'apd-ws-btn', 'data-testid': 'wf-zoom-in', onClick: () => setZoom(z => clampZoom(z + 0.1)) }, '+'),
          h('button', { type: 'button', className: 'apd-ws-btn', 'data-testid': 'wf-fit', onClick: fit }, t('wf.fit')),
          h('button', { type: 'button', className: 'apd-ws-btn', 'data-testid': 'wf-auto-layout', onClick: () => setDef(d => ({ ...d, nodes: autoLayout(d.nodes, d.edges) })) }, t('wf.layout')),
          h('span', { style: { flex: 1 } }),
          ...['model', 'condition', 'end'].map(type => h('button', { key: type, type: 'button', className: 'apd-ws-btn', onClick: () => addNode(type) }, `+ ${t(`wf.${type}`)}`))),
        h('div', { className: 'apd-ws-grid' },
          h('div', { ref: canvas, className: 'apd-ws-canvas', 'data-testid': 'workflow-canvas' },
            h('div', { className: 'apd-ws-scale', style: { width: width * zoom, height: height * zoom } },
              h('div', { style: { position: 'relative', width, height, transform: `scale(${zoom})`, transformOrigin: '0 0' } },
                h('svg', { width, height, style: { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' } },
                  h('defs', null, h('marker', { id: 'apd-ws-arrow', markerWidth: 8, markerHeight: 8, refX: 7, refY: 4, orient: 'auto' },
                    h('path', { d: 'M0 0 L8 4 L0 8 z', fill: 'context-stroke' }))),
                  edgeLines),
                contents.map(nodeBox)))),
          h('div', { className: 'apd-ws-panel' },
            inspector,
            h('h3', null, t('wf.edges')), edgeList)),
        h('div', { className: 'apd-ws-run' },
          h('label', { style: { display: 'block', fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } }, t('wf.input'),
            h('textarea', { value: input, maxLength: 8000, 'data-testid': 'workflow-run-input', onChange: e => setInput(e.target.value) })),
          h('div', { className: 'apd-ws-bar' },
            h('button', { type: 'button', className: 'apd-ws-primary', disabled: runState.status === 'busy', 'data-testid': 'workflow-run-now', onClick: run }, runState.status === 'busy' ? t('wf.running') : t('wf.runNow'))),
          runState.status === 'error' ? h('p', { className: 'apd-ws-msg', 'data-kind': 'error', role: 'alert' }, runState.message) : null,
          runState.status === 'done' ? h('div', null,
            h('p', { className: 'apd-ws-msg', 'data-kind': runState.res.status === 'succeeded' ? 'info' : 'error', role: 'status', 'data-testid': 'workflow-run-status' },
              `${t(runState.res.status === 'succeeded' ? 'wf.ok' : 'wf.failed')} · ${fill(t('wf.ms'), { ms: String(runState.res.ms ?? 0) })} · ${t('wf.steps')} ${steps.length}`),
            runState.res.output !== null && runState.res.output !== undefined ? h('div', null, h('h3', null, t('wf.output')), h('div', { className: 'apd-ws-out' }, runState.res.output)) : null,
            steps.length === 0 ? h('p', { className: 'apd-ws-off' }, t('wf.noSteps')) : h('ul', { className: 'apd-ws-steps' }, steps.map((s, i) => h('li', {
              key: i, 'data-testid': `workflow-step-${s.nodeId}`, onClick: () => scrollToNode(s.nodeId),
            }, `${s.nodeId} · ${t(`wf.${s.nodeType}`)} · ${s.ok ? (s.output ?? '') : (s.error ?? '')}`)))) : null))
    }

    function Studio(props) {
      const { t, org } = props
      const [state, setState] = React.useState({ kind: 'loading' })
      const [editing, setEditing] = React.useState(null)
      const [me, setMe] = React.useState(null)
      const load = React.useCallback(() => {
        setState({ kind: 'loading' })
        api('GET', '/__aipaddle/api/workflows')
          .then(d => setState({ kind: 'ok', items: d.workflows ?? [] }))
          .catch(e => setState({ kind: 'error', message: e.message }))
      }, [])
      React.useEffect(load, [load])
      React.useEffect(() => {
        if (!org || !org.me) return
        let live = true
        org.me().then(v => { if (live && v) setMe(v) }).catch(() => {})
        return () => { live = false }
      }, [org])
      if (editing) return h(Editor, {
        t, initial: editing, org,
        onBack: () => { setEditing(null); load() },
        onSaved: () => { setEditing(null); load() },
      })
      return h('div', { className: 'apd-ws', 'data-testid': 'workflow-studio-page', 'data-state': state.kind },
        h('style', null, STYLES),
        h('div', { className: 'apd-ws-bar' },
          h('p', null, t('subtitle')),
          h('button', { type: 'button', className: 'apd-ws-btn', 'data-testid': 'workflow-studio-refresh', onClick: load }, t('refresh'))),
        me ? h('p', { className: 'apd-ws-off' }, `${me.name || me.userId} · ${me.role || ''}`) : null,
        h('div', { className: 'apd-ws-bar' },
          h('button', { type: 'button', className: 'apd-ws-primary', 'data-testid': 'workflow-studio-new', onClick: () => setEditing({ name: '', description: '', enabled: true, definition: blankDef() }) }, t('new'))),
        state.kind === 'loading' ? h('p', { className: 'apd-ws-off' }, t('loading'))
          : state.kind === 'error' ? h('p', { role: 'alert' }, fill(t('error'), { msg: state.message }))
            : state.items.length === 0 ? h('p', { className: 'apd-ws-off', 'data-testid': 'workflow-studio-empty' }, t('empty'))
              : h('table', { className: 'apd-ws-table' },
                h('thead', null, h('tr', null, ['name', 'desc', 'enabled'].map(k => h('th', { key: k }, k === 'name' ? t('wf.name.placeholder') : k === 'desc' ? t('wf.desc.placeholder') : t('wf.enabled'))))),
                h('tbody', null, state.items.map(w => h('tr', { key: w.id, 'data-testid': `workflow-studio-row-${w.id}` },
                  h('td', null, w.name),
                  h('td', { className: 'apd-ws-off' }, w.description ?? ''),
                  h('td', null, w.enabled ? '✓' : '—'),
                  h('td', null, h('button', { type: 'button', className: 'apd-ws-btn', 'data-testid': `workflow-studio-open-${w.id}`, onClick: () => api('GET', `/__aipaddle/api/workflows/${w.id}`).then(setEditing).catch(e => setState({ kind: 'error', message: e.message })) }, t('open'))))))))
    }

    return {
      __internals: { normalizeDefinition, autoLayout, clampZoom, dragPos, centerOn, fitZoom, blankDef, LEGACY },
      inject: ['locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'aipaddle-workflow-studio: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.inject(['aipaddleOrg'], (scope) => {
          scope.effect(() => scope.aipaddleOrg.subpages.register({
            id: 'workflow-studio',
            label: () => t('title'),
            hint: () => t('subtitle'),
            render: () => h(Studio, { t, org: scope.aipaddleOrg }),
          }), 'aipaddle-workflow-studio: subpage')
        })
      },
    }
  },
})

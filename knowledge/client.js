// 浏览器半（ADR-0014 / ADR-0015）：知识与技能三页。
//  - `skills` 作为管理中心主 tab（subpages.register 的 `tab: true` 扩展点）内联渲染；
//  - `kb` / `mcp` 作为「其他管理」子页对话框渲染。
// 自 org-settings 抽出；只做网关既有 /__aipaddle/api/{skills,kb,mcp}* 的界面，未装 org-settings 时子页永不出现。
window.__ModuleLoader__.load({
  id: 'dsh-airover-knowledge',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'airover-knowledge'

    let core = null
    try { core = require('dsh-airover-core') } catch { core = null }

    const zh = {
      'label.skills': '技能', 'hint.skills': '组织技能与审批',
      'label.kb': '知识库', 'hint.kb': '共享文档与检索',
      'label.mcp': 'MCP 服务', 'hint.mcp': '外部工具与服务接入',
      close: '关闭', saving: '正在保存…', saved: '已保存',

      'sk.title': '组织技能', 'sk.subtitle': '组织统一发布的技能，对话中智能体会按需调用。改动约 1 分钟内对所有成员生效。',
      'sk.readonly': '技能由管理员或 AI 业务伙伴发布。', 'sk.new': '新建技能', 'sk.import': '导入 SKILL.md',
      'sk.on': '已启用', 'sk.off': '已停用', 'sk.edit': '编辑', 'sk.enable': '启用', 'sk.disable': '停用', 'sk.delete': '删除', 'sk.confirmDelete': '确定删除这个技能？',
      'sk.name': '技能名（小写字母、数字、连字符，如 weekly-report）', 'sk.desc': '说明：做什么、什么时候用（智能体据此判断）', 'sk.body': '技能内容（Markdown：步骤、格式要求、示例）',
      'sk.files': '附加文件', 'sk.fileHint': '可选：随技能一起下发的文本文件，如 scripts/run.py、references/format.md。SKILL.md 由上面三项自动生成。',
      'sk.filePath': '相对路径（如 scripts/run.py）', 'sk.fileBody': '文件内容', 'sk.addFile': '添加文件', 'sk.removeFile': '删除',
      'sk.fileCount': '个附加文件',
      'sk.save': '保存并发布', 'sk.cancel': '取消', 'sk.empty': '组织还没有发布技能', 'sk.error': '技能加载失败',
      'sk.appr': '待审批', 'sk.apprApprove': '批准', 'sk.apprReject': '驳回', 'sk.apprWithdraw': '撤回', 'sk.apprDone': '已处理',
      'sk.submitted': '已提交审批，等待管理员批准', 'sk.confirmReject': '驳回这条审批？', 'sk.stale': '已失效',
      'sk.kind.create': '新建', 'sk.kind.update': '修改', 'sk.kind.delete': '删除',
      'sk.subtitleAibp': '你提交的改动要管理员批准后才会对所有成员生效。',
      'sk.search': '搜索技能名称或说明', 'sk.all': '全部', 'sk.filterOn': '已发布', 'sk.filterOff': '已停用', 'sk.hint': '组织统一发布的技能，启用后对所有成员生效。',

      'kb.title': '组织知识库', 'kb.subtitle': '本组织共享的文档。对话中智能体会自动检索并标注来源。',
      'kb.readonly': '上传与删除由管理员或 AI 业务伙伴操作。', 'kb.upload': '上传文档', 'kb.hint': '支持 .txt .md .csv .pdf .docx，单个 ≤ 20MB',
      'kb.col.title': '文档', 'kb.col.size': '大小', 'kb.col.status': '状态', 'kb.col.chunks': '段落', 'kb.col.uploader': '上传人', 'kb.col.at': '时间',
      'kb.status.processing': '处理中…', 'kb.status.ready': '可检索', 'kb.status.failed': '失败', 'kb.delete': '删除', 'kb.confirmDelete': '确定删除这份文档？',
      'kb.empty': '还没有文档', 'kb.search': '试检索', 'kb.searchPh': '输入问题，看看能检索到哪些段落', 'kb.searchBtn': '检索', 'kb.noHit': '没有检索到相关内容',
      'kb.uploading': '正在上传…', 'kb.error': '知识库加载失败',

      'mcp.title': '组织 MCP 服务', 'mcp.subtitle': '登记远程 MCP 服务后，所有成员的智能体自动获得其工具（mcp__名称__工具）。鉴权头加密保存，成员拿不到。',
      'mcp.readonly': '以下 MCP 服务由管理员或 AI 业务伙伴登记，智能体可直接调用。', 'mcp.new': '登记服务',
      'mcp.col.name': '名称', 'mcp.col.desc': '说明', 'mcp.col.url': '地址', 'mcp.col.headers': '鉴权头', 'mcp.col.status': '状态',
      'mcp.name': '名称（小写字母、数字、- 或 _，如 crm）', 'mcp.desc': '说明（可选）', 'mcp.url': 'MCP 地址（https://…，streamable-http）',
      'mcp.headers': '鉴权头，每行一个，如 Authorization: Bearer xxx', 'mcp.headersKeep': '留空则保留现有鉴权头', 'mcp.confirmDelete': '确定删除这个 MCP 服务？',
      'mcp.empty': '组织还没有登记 MCP 服务', 'mcp.error': 'MCP 服务加载失败', 'mcp.save': '保存', 'mcp.badHeader': '鉴权头格式应为「名称: 值」',

      down: '未接入 AIPaddle', downBody: '当前工作台没有连接 AIPaddle 网关，无法管理组织知识。',
    }
    const en = {
      'label.skills': 'Skills', 'hint.skills': 'Organization skills and approvals',
      'label.kb': 'Knowledge base', 'hint.kb': 'Shared documents and retrieval',
      'label.mcp': 'MCP services', 'hint.mcp': 'External tools and services',
      close: 'Close', saving: 'Saving…', saved: 'Saved',

      'sk.title': 'Organization skills', 'sk.subtitle': 'Skills published by the organization; the agent calls them on demand. Changes apply to every member within about a minute.',
      'sk.readonly': 'Skills are published by admins or AI business partners.', 'sk.new': 'New skill', 'sk.import': 'Import SKILL.md',
      'sk.on': 'Enabled', 'sk.off': 'Disabled', 'sk.edit': 'Edit', 'sk.enable': 'Enable', 'sk.disable': 'Disable', 'sk.delete': 'Delete', 'sk.confirmDelete': 'Delete this skill?',
      'sk.name': 'Skill name (lowercase letters, digits, hyphens, e.g. weekly-report)', 'sk.desc': 'Description: what it does and when to use it (the agent decides from this)', 'sk.body': 'Skill content (Markdown: steps, format requirements, examples)',
      'sk.files': 'Attached files', 'sk.fileHint': 'Optional text files shipped with the skill, e.g. scripts/run.py, references/format.md. SKILL.md is generated from the three fields above.',
      'sk.filePath': 'Relative path (e.g. scripts/run.py)', 'sk.fileBody': 'File content', 'sk.addFile': 'Add file', 'sk.removeFile': 'Remove',
      'sk.fileCount': 'attached files',
      'sk.save': 'Save and publish', 'sk.cancel': 'Cancel', 'sk.empty': 'No skills published yet', 'sk.error': 'Could not load skills',
      'sk.appr': 'Pending approval', 'sk.apprApprove': 'Approve', 'sk.apprReject': 'Reject', 'sk.apprWithdraw': 'Withdraw', 'sk.apprDone': 'Done',
      'sk.submitted': 'Submitted for approval; waiting for an admin', 'sk.confirmReject': 'Reject this request?', 'sk.stale': 'Stale',
      'sk.kind.create': 'Create', 'sk.kind.update': 'Update', 'sk.kind.delete': 'Delete',
      'sk.subtitleAibp': 'Changes you submit take effect for everyone after an admin approves them.',
      'sk.search': 'Search skill name or description', 'sk.all': 'All', 'sk.filterOn': 'Published', 'sk.filterOff': 'Disabled', 'sk.hint': 'Skills published by the organization; enabled ones apply to every member.',

      'kb.title': 'Organization knowledge base', 'kb.subtitle': 'Documents shared by this organization. The agent retrieves them during chat and cites sources automatically.',
      'kb.readonly': 'Uploading and deleting are done by admins or AI business partners.', 'kb.upload': 'Upload document', 'kb.hint': 'Supports .txt .md .csv .pdf .docx, up to 20MB each',
      'kb.col.title': 'Document', 'kb.col.size': 'Size', 'kb.col.status': 'Status', 'kb.col.chunks': 'Chunks', 'kb.col.uploader': 'Uploader', 'kb.col.at': 'Time',
      'kb.status.processing': 'Processing…', 'kb.status.ready': 'Searchable', 'kb.status.failed': 'Failed', 'kb.delete': 'Delete', 'kb.confirmDelete': 'Delete this document?',
      'kb.empty': 'No documents yet', 'kb.search': 'Try a search', 'kb.searchPh': 'Ask a question to see which chunks are retrieved', 'kb.searchBtn': 'Search', 'kb.noHit': 'No matching content found',
      'kb.uploading': 'Uploading…', 'kb.error': 'Could not load the knowledge base',

      'mcp.title': 'Organization MCP services', 'mcp.subtitle': 'Register a remote MCP service and every member’s agent gains its tools (mcp__name__tool). Auth headers are stored encrypted and never reach members.',
      'mcp.readonly': 'These MCP services are registered by admins or AI business partners; agents can call them directly.', 'mcp.new': 'Register service',
      'mcp.col.name': 'Name', 'mcp.col.desc': 'Description', 'mcp.col.url': 'URL', 'mcp.col.headers': 'Auth headers', 'mcp.col.status': 'Status',
      'mcp.name': 'Name (lowercase letters, digits, - or _, e.g. crm)', 'mcp.desc': 'Description (optional)', 'mcp.url': 'MCP URL (https://…, streamable-http)',
      'mcp.headers': 'Auth headers, one per line, e.g. Authorization: Bearer xxx', 'mcp.headersKeep': 'Leave empty to keep current headers', 'mcp.confirmDelete': 'Delete this MCP service?',
      'mcp.empty': 'No MCP services registered yet', 'mcp.error': 'Could not load MCP services', 'mcp.save': 'Save', 'mcp.badHeader': 'Auth headers must be “Name: value” per line',

      down: 'AIPaddle not connected', downBody: 'This workbench is not connected to an AIPaddle gateway, so organization knowledge cannot be managed.',
    }

    // core 缺失时的等价实现：只为让本包单独装上也不崩。
    const fallback = (() => {
      class AiroverUnavailable extends Error {
        constructor(message = '未接入 AIPaddle') { super(message); this.name = 'AiroverUnavailable'; this.code = 'AIROVER_UNAVAILABLE' }
      }
      async function api(method, path, body) {
        let r
        try {
          r = await fetch(path, {
            method, cache: 'no-store',
            headers: body ? { 'content-type': 'application/json', 'x-aipaddle-csrf': '1' } : { 'x-aipaddle-csrf': '1' },
            body: body ? JSON.stringify(body) : undefined,
          })
        } catch (e) { throw new AiroverUnavailable(`网络不可达：${e.message}`) }
        const type = r.headers.get('content-type') ?? ''
        if (!type.includes('application/json')) throw new AiroverUnavailable(`网关未接入（HTTP ${r.status}）`)
        const data = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(data.error || String(r.status))
        return data
      }
      function bindLocale(ctx, ns, dicts) {
        ctx.effect(() => ctx.locale.register(ns, dicts), `${ns}: dictionaries`)
        return ctx.locale.bind(ns)
      }
      return { AiroverUnavailable, api, bindLocale }
    })()

    const ai = core ?? fallback
    const isDown = e => e?.code === 'AIROVER_UNAVAILABLE' || e?.name === 'AiroverUnavailable'

    // 只带本包三页用到的规则；与 org-settings 的 .apd-* 同名同义，单独装上也不依赖被方的样式表。
    const STYLES = `
.apd-m-mask { position: fixed; inset: 0; z-index: 1100; display: grid; place-items: center; padding: 16px; background: rgba(0,0,0,.45); }
.apd-m-dialog { width: min(920px, 100%); max-height: calc(100vh - 32px); overflow: auto; padding: 28px; border-radius: 16px; background: var(--dsw-alias-bg-base, #fff); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); box-shadow: 0 24px 64px rgba(0,0,0,.3); font-size: 13px; }
.apd-m-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
.apd-m-head h2 { margin: 0; font-size: 18px; font-weight: 500; }
.apd-m-head p { margin: 4px 0 0; color: var(--dsw-alias-label-secondary); }
.apd-m-table { width: 100%; border-collapse: collapse; }
.apd-m-table th { text-align: left; font-weight: 400; color: var(--dsw-alias-label-secondary); padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-m-table td { padding: 10px 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); vertical-align: middle; }
.apd-m-off { color: var(--dsw-alias-label-secondary); }
.apd-m-msg { margin-top: 12px; font-size: 12px; }
.apd-m-msg[data-kind=error] { color: #ef4444; }
.apd-u-num { text-align: right; font-variant-numeric: tabular-nums; }
.apd-u-bar { display: flex; gap: 8px; align-items: center; }
.apd-u-h3 { margin: 24px 0 8px; font-size: 14px; font-weight: 500; }
.apd-kb-hits { display: grid; gap: 10px; margin-top: 12px; }
.apd-kb-hit { padding: 10px 12px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); white-space: pre-wrap; line-height: 1.6; }
.apd-kb-hit b { font-weight: 500; }
.apd-kb-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.apd-kb-row input[type=text] { flex: 1; min-width: 200px; padding: 6px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-sk-form { display: grid; gap: 10px; margin-top: 20px; padding: 16px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-sk-form input, .apd-sk-form textarea { padding: 7px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-sk-form textarea { min-height: 220px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.6; }
.apd-sk-files { display: grid; gap: 8px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-sk-file { display: grid; gap: 8px; padding: 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-sk-file textarea { min-height: 110px; }
.apd-org-primary { padding: 5px 12px; border-radius: 8px; border: 0; background: var(--dsw-alias-button-primary-fill, #0071df); color: #fff; font: inherit; cursor: pointer; }
.apd-org-logout { margin-top: 14px; padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.apd-c-sub { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
.apd-c-sub h2 { margin: 0; font-size: 15px; font-weight: 500; }
.apd-c-sub span { font-size: 12px; }
.apd-c-bar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 16px; }
.apd-c-bar input[type=search] { flex: 1 1 240px; padding: 7px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-c-btn { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
.apd-c-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-c-primary { background: var(--dsw-alias-button-primary-fill, #0071df); border-color: transparent; color: #fff; }
.apd-c-chip { padding: 5px 12px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; font-size: 12px; cursor: pointer; }
.apd-c-chip[data-on="1"] { border-color: var(--dsw-alias-button-primary-fill, #0071df); color: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-sc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; }
.apd-sc-card { display: grid; gap: 10px; padding: 16px; border-radius: 14px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); background: var(--dsw-alias-bg-elevated, transparent); }
.apd-sc-card[data-enabled="0"] { opacity: .62; }
.apd-sc-top { display: flex; gap: 10px; align-items: center; }
.apd-sc-icon { width: 32px; height: 32px; border-radius: 9px; display: grid; place-items: center; flex: none; font-weight: 600; font-size: 13px; color: #fff; background: linear-gradient(135deg, var(--dsw-alias-button-primary-fill, #0071df), #0091ff); }
.apd-sc-name { display: block; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; font-weight: 500; }
.apd-sc-meta { display: block; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-sc-desc { margin: 0; font-size: 12.5px; line-height: 1.6; color: var(--dsw-alias-label-secondary); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; min-height: 3.2em; }
.apd-sc-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); }
.apd-c-switch { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px 3px 6px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; font-size: 12px; cursor: pointer; }
.apd-c-switch i { width: 22px; height: 12px; border-radius: 999px; background: var(--dsw-alias-border-primary, rgba(127,127,127,.45)); position: relative; }
.apd-c-switch i::after { content: ''; position: absolute; top: 1px; left: 1px; width: 10px; height: 10px; border-radius: 50%; background: #fff; transition: transform .15s; }
.apd-c-switch[data-on="1"] { border-color: var(--dsw-alias-button-primary-fill, #0071df); color: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-c-switch[data-on="1"] i { background: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-c-switch[data-on="1"] i::after { transform: translateX(10px); }
`

    const fmtSize = n => n >= 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`

    /** 解析导入的 SKILL.md：取 frontmatter 里的 name / description，其余为正文 */
    function parseSkillMd(text) {
      const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text.replace(/^﻿/, ''))
      if (!m) return { body: text }
      const field = k => {
        const line = m[1].split(/\r?\n/).find(l => l.startsWith(`${k}:`))
        if (!line) return ''
        const v = line.slice(k.length + 1).trim()
        try { return v.startsWith('"') ? JSON.parse(v) : v.replace(/^'(.*)'$/, '$1') } catch { return v }
      }
      return { name: field('name'), description: field('description'), body: m[2].trim() }
    }

    /** 「名称: 值」逐行解析；返回 null 表示格式不对 */
    function parseHeaders(text) {
      const out = {}
      for (const line of text.split('\n').map(l => l.trim()).filter(Boolean)) {
        const i = line.indexOf(':')
        if (i <= 0) return null
        out[line.slice(0, i).trim()] = line.slice(i + 1).trim()
      }
      return out
    }

    function Down(props) {
      return h('div', { 'data-testid': 'aipaddle-knowledge-down', style: { padding: '32px 8px', textAlign: 'center' } },
        h('h2', { style: { margin: '0 0 8px', fontSize: 16, fontWeight: 500 } }, props.t('down')),
        h('p', { className: 'apd-m-off', style: { margin: 0 } }, props.t('downBody')))
    }

    // ── 技能：管理中心主 tab（卡片网格 + 内嵌表单） ──
    function SkillsPage(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [q, setQ] = React.useState('')
      const [filter, setFilter] = React.useState('all')
      const [down, setDown] = React.useState(null)
      const fileRef = React.useRef(null)
      const load = React.useCallback(() => ai.api('GET', '/__aipaddle/api/skills').then(d => { setDown(null); setData(d) }).catch(e => {
        if (isDown(e)) setDown(e.message); else setMsg({ kind: 'error', text: `${t('sk.error')}：${e.message}` })
      }), [])
      React.useEffect(() => { load() }, [load])
      // 表单打开时 Escape 只关表单，向上传播会顺带关掉整个管理中心
      React.useEffect(() => {
        if (form === null) return
        const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); setForm(null) } }
        window.addEventListener('keydown', onKey, true)
        return () => window.removeEventListener('keydown', onKey, true)
      }, [form])

      const act = p => { setMsg({ kind: 'info', text: t('saving') }); return p.then(d => { setMsg({ kind: 'info', text: d && d.pending ? t('sk.submitted') : t('saved') }); setForm(null); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const decide = (a, verb) => {
        setMsg({ kind: 'info', text: t('saving') })
        ai.api('POST', `/__aipaddle/api/approvals/${a.id}/${verb}`).then(r => {
          setMsg({ kind: 'info', text: r && r.stale ? `${t('sk.stale')}：${r.stale}` : t('sk.apprDone') })
          return load()
        }).catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const reject = a => { if (!window.confirm(t('sk.confirmReject'))) return; decide(a, 'reject') }
      const save = e => {
        e.preventDefault()
        // 附文件是全量替换：提交时给出的列表就是最终列表
        const files = (form.files ?? []).filter(f => f.path.trim() || f.content).map(f => ({ path: f.path.trim(), content: f.content }))
        if (form.id) act(ai.api('PATCH', `/__aipaddle/api/skills/${form.id}`, { description: form.description, body: form.body, files }))
        else act(ai.api('POST', '/__aipaddle/api/skills', { name: form.name, description: form.description, body: form.body, files }))
      }
      const setFile = (i, patch) => setForm(f => ({ ...f, files: f.files.map((x, j) => (j === i ? { ...x, ...patch } : x)) }))
      const addFile = () => setForm(f => ({ ...f, files: [...(f.files ?? []), { path: '', content: '' }] }))
      const removeFile = i => setForm(f => ({ ...f, files: f.files.filter((_, j) => j !== i) }))
      const importFile = async e => {
        const f = e.target.files?.[0]
        if (!f) return
        const p = parseSkillMd(await f.text())
        setForm({ name: p.name || '', description: p.description || '', body: p.body || '', files: [] })
        e.target.value = ''
      }
      const toggle = sk => { setMsg(null); ai.api('PATCH', `/__aipaddle/api/skills/${sk.id}`, { enabled: !sk.enabled }).then(load).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const remove = sk => { if (window.confirm(t('sk.confirmDelete'))) act(ai.api('DELETE', `/__aipaddle/api/skills/${sk.id}`)) }

      if (down) return h('div', { 'data-testid': 'aipaddle-knowledge-skills' }, h('style', null, STYLES), h(Down, { t }))

      const manage = data?.canManage
      const all = data?.skills ?? []
      const on = all.filter(s => s.enabled).length
      const counts = { all: all.length, on, off: all.length - on }
      const needle = q.trim().toLowerCase()
      const list = all.filter(s => (filter === 'all' || (filter === 'on') === s.enabled)
        && (!needle || `${s.name} ${s.description}`.toLowerCase().includes(needle)))
      const chip = (k, label) => h('button', {
        key: k, type: 'button', className: 'apd-c-chip', 'data-on': filter === k ? '1' : '0',
        'data-testid': `center-skill-filter-${k}`, onClick: () => setFilter(k),
      }, `${label} ${counts[k]}`)

      return h('div', { 'data-testid': 'aipaddle-knowledge-skills' },
        h('style', null, STYLES),
        h('div', { className: 'apd-c-sub' },
          h('h2', null, t('sk.title')),
          h('span', { className: 'apd-m-off' }, data && !manage ? t('sk.readonly') : data?.role === 'AIBP' ? t('sk.subtitleAibp') : t('sk.subtitle')),
          h('div', { className: 'apd-u-bar', style: { marginLeft: 'auto' } },
            manage ? h(React.Fragment, null,
              h('input', { ref: fileRef, type: 'file', accept: '.md', style: { display: 'none' }, onChange: importFile }),
              h('button', { type: 'button', className: 'apd-c-btn', onClick: () => fileRef.current?.click() }, t('sk.import')),
              h('button', { type: 'button', className: 'apd-c-btn apd-c-primary', 'data-testid': 'aipaddle-skill-new', onClick: () => setForm({ name: '', description: '', body: '', files: [] }) }, t('sk.new'))) : null)),
        msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
        data && data.approvals?.length ? h('div', { 'data-testid': 'aipaddle-approvals', style: { marginTop: 16 } },
          h('h3', { style: { fontSize: 13, fontWeight: 500, margin: '0 0 8px' } }, `${t('sk.appr')} · ${data.approvals.length}`),
          h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 } },
            data.approvals.map(a => h('li', { key: a.id, 'data-testid': `skill-approval-${a.name}`, style: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: '8px 12px', border: '1px solid rgba(127,127,127,.2)', borderRadius: 8 } },
              h('span', { style: { fontFamily: 'ui-monospace, monospace' } }, `${t(`sk.kind.${a.kind.split('.')[1]}`)} ${a.name}`),
              h('span', { className: 'apd-m-off', style: { fontSize: 12 } }, `${a.requestedBy ?? '—'} · ${new Date(a.requestedAt).toLocaleString()}`),
              h('div', { className: 'apd-u-bar', style: { marginLeft: 'auto' } },
                data.canApprove ? h('button', { type: 'button', className: 'apd-org-primary', style: { marginTop: 0 }, 'data-testid': `skill-approve-${a.name}`, onClick: () => decide(a, 'approve') }, t('sk.apprApprove')) : null,
                data.canApprove ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `skill-reject-${a.name}`, onClick: () => reject(a) }, t('sk.apprReject')) : null,
                a.mine ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `skill-withdraw-${a.name}`, onClick: () => decide(a, 'withdraw') }, t('sk.apprWithdraw')) : null))))) : null,
        h('div', { className: 'apd-c-bar', style: { marginTop: 12 } },
          h('input', {
            type: 'search', value: q, placeholder: t('sk.search'), 'aria-label': t('sk.search'),
            'data-testid': 'center-skill-search', onChange: e => setQ(e.target.value),
          }),
          chip('all', t('sk.all')), chip('on', t('sk.filterOn')), chip('off', t('sk.filterOff'))),
        data && list.length === 0
          ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, all.length ? t('sk.empty') : t('sk.empty'))
          : h('div', { className: 'apd-sc-grid', 'data-testid': 'center-skill-grid' },
            list.map(sk => h('article', {
              key: sk.id, className: 'apd-sc-card', 'data-enabled': sk.enabled ? '1' : '0',
              'data-testid': `center-skill-${sk.name}`,
            },
              h('div', { className: 'apd-sc-top' },
                h('span', { className: 'apd-sc-icon', 'aria-hidden': true }, (sk.name || '?').slice(0, 1).toUpperCase()),
                h('div', null,
                  h('b', { className: 'apd-sc-name' }, sk.name),
                  h('span', { className: 'apd-sc-meta' },
                    `${sk.updatedBy ?? '—'} · v${sk.version}${sk.files?.length ? ` · ${sk.files.length} ${t('sk.fileCount')}` : ''}`))),
              h('p', { className: 'apd-sc-desc' }, sk.description || '—'),
              h('div', { className: 'apd-sc-foot' },
                manage
                  ? h('button', {
                    type: 'button', className: 'apd-c-switch', role: 'switch', 'aria-checked': sk.enabled,
                    'data-on': sk.enabled ? '1' : '0', 'data-testid': `center-skill-toggle-${sk.name}`, onClick: () => toggle(sk),
                  }, h('i', null), t(sk.enabled ? 'sk.on' : 'sk.off'))
                  : h('span', { className: sk.enabled ? '' : 'apd-m-off' }, t(sk.enabled ? 'sk.on' : 'sk.off')),
                manage
                  ? h('div', { className: 'apd-u-bar' },
                    h('button', { type: 'button', className: 'apd-c-btn', 'data-testid': `center-skill-edit-${sk.name}`, onClick: () => setForm({ id: sk.id, name: sk.name, description: sk.description, body: sk.body, files: sk.files ?? [] }) }, t('sk.edit')),
                    h('button', { type: 'button', className: 'apd-c-btn', 'data-testid': `center-skill-delete-${sk.name}`, onClick: () => remove(sk) }, t('sk.delete')))
                  : null)))),
        form !== null ? h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) setForm(null) } },
          h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('sk.title') },
            h('div', { className: 'apd-m-head' },
              h('div', null, h('h2', null, form.id ? t('sk.edit') : t('sk.new'))),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('close'))),
            h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-skill-form' },
              h('input', { required: true, placeholder: t('sk.name'), 'aria-label': t('sk.name'), value: form.name, disabled: !!form.id, pattern: '[a-z0-9]+(-[a-z0-9]+)*', onChange: e => setForm({ ...form, name: e.target.value }) }),
              h('input', { required: true, placeholder: t('sk.desc'), 'aria-label': t('sk.desc'), value: form.description, onChange: e => setForm({ ...form, description: e.target.value }) }),
              h('textarea', { required: true, placeholder: t('sk.body'), 'aria-label': t('sk.body'), value: form.body, onChange: e => setForm({ ...form, body: e.target.value }) }),
              h('div', { className: 'apd-sk-files' },
                h('div', { className: 'apd-u-bar' },
                  h('span', null, t('sk.files')),
                  h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0, marginLeft: 'auto' }, onClick: addFile }, t('sk.addFile'))),
                h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: 0 } }, t('sk.fileHint')),
                (form.files ?? []).map((f, i) => h('div', { key: i, className: 'apd-sk-file', 'data-testid': `aipaddle-skill-file-${i}` },
                  h('div', { className: 'apd-u-bar' },
                    h('input', { placeholder: t('sk.filePath'), 'aria-label': t('sk.filePath'), value: f.path, onChange: e => setFile(i, { path: e.target.value }) }),
                    h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => removeFile(i) }, t('sk.removeFile'))),
                  h('textarea', { placeholder: t('sk.fileBody'), 'aria-label': t('sk.fileBody'), value: f.content, onChange: e => setFile(i, { content: e.target.value }) })))),
              h('div', { className: 'apd-u-bar' },
                h('button', { type: 'submit', className: 'apd-org-primary' }, t('sk.save')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('sk.cancel')))))) : null)
    }

    // ── 知识库：子页对话框内容 ──
    function KbPage(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [query, setQuery] = React.useState('')
      const [hits, setHits] = React.useState(null)
      const [down, setDown] = React.useState(null)
      const fileRef = React.useRef(null)
      const load = React.useCallback(() => ai.api('GET', '/__aipaddle/api/kb/documents').then(d => { setDown(null); setData(d) }).catch(e => {
        if (isDown(e)) setDown(e.message); else setMsg({ kind: 'error', text: `${t('kb.error')}：${e.message}` })
      }), [])
      React.useEffect(() => { load() }, [load])
      // 有文档在处理中就每 2 秒刷新一次
      React.useEffect(() => {
        if (!data?.documents.some(d => d.status === 'processing')) return
        const id = setTimeout(load, 2000)
        return () => clearTimeout(id)
      }, [data])
      const upload = async e => {
        const file = e.target.files?.[0]
        if (!file) return
        setMsg({ kind: 'info', text: t('kb.uploading') })
        try {
          const r = await fetch('/__aipaddle/api/kb/documents', { method: 'POST', headers: { 'x-aipaddle-csrf': '1', 'x-file-name': encodeURIComponent(file.name), 'content-type': 'application/octet-stream' }, body: file })
          const d = await r.json().catch(() => ({}))
          if (!r.ok) throw new Error(d.error || String(r.status))
          setMsg(null)
          load()
        } catch (err) { setMsg({ kind: 'error', text: err.message }) }
        e.target.value = ''
      }
      const remove = id => { if (window.confirm(t('kb.confirmDelete'))) ai.api('DELETE', `/__aipaddle/api/kb/documents/${id}`).then(load).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const search = e => { e.preventDefault(); if (query.trim()) ai.api('POST', '/__aipaddle/api/kb/search', { query }).then(d => setHits(d.results)).catch(err => setMsg({ kind: 'error', text: err.message })) }

      if (down) return h('div', { 'data-testid': 'aipaddle-knowledge-kb' }, h('style', null, STYLES), h(Down, { t }))

      return h('div', { 'data-testid': 'aipaddle-knowledge-kb' },
        h('style', null, STYLES),
        h('div', { className: 'apd-u-bar', style: { justifyContent: 'space-between' } },
          h('p', { className: 'apd-m-off', style: { margin: 0, flex: 1 } }, data && !data.canManage ? t('kb.readonly') : t('kb.subtitle')),
          data?.canManage ? h(React.Fragment, null,
            h('input', { ref: fileRef, type: 'file', accept: '.txt,.md,.markdown,.csv,.pdf,.docx', style: { display: 'none' }, onChange: upload, 'data-testid': 'aipaddle-kb-file' }),
            h('button', { type: 'button', className: 'apd-org-primary', title: t('kb.hint'), onClick: () => fileRef.current?.click() }, t('kb.upload'))) : null),
        msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
        h('table', { className: 'apd-m-table' },
          h('thead', null, h('tr', null, ['title', 'size', 'status', 'chunks', 'uploader', 'at'].map(k => h('th', { key: k }, t(`kb.col.${k}`))), data?.canManage ? h('th', null, t('sk.delete')) : null)),
          h('tbody', null, (data?.documents ?? []).map(d => h('tr', { key: d.id, 'data-testid': `kb-row-${d.filename}`, 'data-status': d.status },
            h('td', null, d.title), h('td', { className: 'apd-m-off' }, fmtSize(d.size)),
            h('td', { className: d.status === 'ready' ? '' : 'apd-m-off', title: d.error || '' }, t(`kb.status.${d.status}`), d.error ? `：${d.error}` : ''),
            h('td', { className: 'apd-u-num' }, d.chunks), h('td', null, d.uploader ?? '—'), h('td', { className: 'apd-m-off' }, new Date(d.createdAt).toLocaleString()),
            data.canManage ? h('td', null, h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => remove(d.id) }, t('kb.delete'))) : null)))),
        data && data.documents.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('kb.empty')) : null,
        h('h3', { className: 'apd-u-h3' }, t('kb.search')),
        h('form', { className: 'apd-kb-row', onSubmit: search },
          h('input', { type: 'text', value: query, placeholder: t('kb.searchPh'), 'aria-label': t('kb.search'), onChange: e => setQuery(e.target.value), 'data-testid': 'aipaddle-kb-query' }),
          h('button', { type: 'submit', className: 'apd-org-primary' }, t('kb.searchBtn'))),
        hits ? (hits.length === 0 ? h('p', { className: 'apd-m-off' }, t('kb.noHit')) : h('div', { className: 'apd-kb-hits', 'data-testid': 'aipaddle-kb-hits' },
          hits.map(x => h('div', { key: `${x.documentId}-${x.ord}`, className: 'apd-kb-hit' }, h('b', null, `[${x.n}]《${x.title}》 `), h('span', { className: 'apd-m-off' }, x.score), '\n', x.content)))) : null)
    }

    // ── MCP：子页对话框内容 ──
    function McpPage(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [down, setDown] = React.useState(null)
      const load = React.useCallback(() => ai.api('GET', '/__aipaddle/api/mcp').then(d => { setDown(null); setData(d) }).catch(e => {
        if (isDown(e)) setDown(e.message); else setMsg({ kind: 'error', text: `${t('mcp.error')}：${e.message}` })
      }), [])
      React.useEffect(() => { load() }, [load])
      const act = p => { setMsg({ kind: 'info', text: t('saving') }); p.then(() => { setMsg({ kind: 'info', text: t('saved') }); setForm(null); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const save = e => {
        e.preventDefault()
        const headers = form.headers.trim() ? parseHeaders(form.headers) : undefined
        if (headers === null) { setMsg({ kind: 'error', text: t('mcp.badHeader') }); return }
        act(form.id
          ? ai.api('PATCH', `/__aipaddle/api/mcp/${form.id}`, { description: form.description, url: form.url, ...(headers ? { headers } : {}) })
          : ai.api('POST', '/__aipaddle/api/mcp', { name: form.name, description: form.description, url: form.url, headers: headers ?? {} }))
      }

      if (down) return h('div', { 'data-testid': 'aipaddle-knowledge-mcp' }, h('style', null, STYLES), h(Down, { t }))

      const manage = data?.canManage
      const cols = manage ? ['name', 'desc', 'url', 'headers', 'status'] : ['name', 'desc']
      return h('div', { 'data-testid': 'aipaddle-knowledge-mcp' },
        h('style', null, STYLES),
        h('div', { className: 'apd-u-bar', style: { justifyContent: 'space-between' } },
          h('p', { className: 'apd-m-off', style: { margin: 0, flex: 1 } }, data && !manage ? t('mcp.readonly') : t('mcp.subtitle')),
          manage ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-mcp-new', onClick: () => setForm({ name: '', description: '', url: 'https://', headers: '' }) }, t('mcp.new')) : null),
        msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
        h('table', { className: 'apd-m-table' },
          h('thead', null, h('tr', null, cols.map(k => h('th', { key: k }, t(`mcp.col.${k}`))), manage ? h('th', null, t('sk.delete')) : null)),
          h('tbody', null, (data?.servers ?? []).map(s => h('tr', { key: s.id, 'data-testid': `mcp-row-${s.name}` },
            h('td', { style: { fontFamily: 'ui-monospace, monospace' } }, s.name),
            h('td', null, s.description || '—'),
            manage ? h('td', { style: { fontFamily: 'ui-monospace, monospace', wordBreak: 'break-all' } }, s.url) : null,
            manage ? h('td', { className: 'apd-m-off' }, s.headerNames.length ? s.headerNames.join(', ') : '—') : null,
            manage ? h('td', { className: s.enabled ? '' : 'apd-m-off' }, t(s.enabled ? 'sk.on' : 'sk.off')) : null,
            manage ? h('td', null, h('div', { className: 'apd-u-bar' },
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm({ id: s.id, name: s.name, description: s.description, url: s.url, headers: '', headerNames: s.headerNames }) }, t('sk.edit')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => act(ai.api('PATCH', `/__aipaddle/api/mcp/${s.id}`, { enabled: !s.enabled })) }, t(s.enabled ? 'sk.disable' : 'sk.enable')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => { if (window.confirm(t('mcp.confirmDelete'))) act(ai.api('DELETE', `/__aipaddle/api/mcp/${s.id}`)) } }, t('sk.delete')))) : null)))),
        data && data.servers.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('mcp.empty')) : null,
        form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-mcp-form' },
          h('input', { required: true, placeholder: t('mcp.name'), 'aria-label': t('mcp.name'), value: form.name, disabled: !!form.id, pattern: '[a-z0-9]+([\\-_][a-z0-9]+)*', maxLength: 32, onChange: e => setForm({ ...form, name: e.target.value }) }),
          h('input', { placeholder: t('mcp.desc'), 'aria-label': t('mcp.desc'), value: form.description, onChange: e => setForm({ ...form, description: e.target.value }) }),
          h('input', { required: true, type: 'url', placeholder: t('mcp.url'), 'aria-label': t('mcp.url'), value: form.url, onChange: e => setForm({ ...form, url: e.target.value }) }),
          h('textarea', { placeholder: form.id ? `${t('mcp.headersKeep')}${form.headerNames?.length ? `（${form.headerNames.join(', ')}）` : ''}` : t('mcp.headers'), 'aria-label': t('mcp.headers'), value: form.headers, autoComplete: 'off', spellCheck: false, style: { minHeight: 80, fontFamily: 'ui-monospace, monospace' }, onChange: e => setForm({ ...form, headers: e.target.value }) }),
          h('div', { className: 'apd-u-bar' },
            h('button', { type: 'submit', className: 'apd-org-primary' }, t('mcp.save')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('sk.cancel')))) : null)
    }

    return {
      inject: ['locale'],
      apply(ctx) {
        const t = ai.bindLocale(ctx, NS, { en, zh })
        ctx.inject(['aipaddleOrg'], (scope) => {
          scope.effect(() => {
            const offs = [
              // tab: true —— 作为管理中心主 tab 内联渲染；id 即深链接 key（?aipaddle-center=skills）
              scope.aipaddleOrg.subpages.register({
                id: 'skills', tab: true,
                label: () => t('label.skills'), hint: () => t('hint.skills'),
                render: ({ onClose }) => h(SkillsPage, { t, onClose }),
              }),
              scope.aipaddleOrg.subpages.register({
                id: 'kb',
                label: () => t('label.kb'), hint: () => t('hint.kb'),
                render: ({ onClose }) => h(KbPage, { t, onClose }),
              }),
              scope.aipaddleOrg.subpages.register({
                id: 'mcp',
                label: () => t('label.mcp'), hint: () => t('hint.mcp'),
                render: ({ onClose }) => h(McpPage, { t, onClose }),
              }),
            ]
            return () => { for (const off of offs) off() }
          }, 'dsh-airover-knowledge: subpages')
        })
      },
    }
  },
})

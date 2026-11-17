window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/org',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement
    const NS = 'aipaddle-org'
    const PANEL_ID = 'aipaddle-org'

    const zh = {
      panel: '组织',
      title: '我的组织',
      subtitle: '身份由 AIPaddle-DSH 网关签发，本工作台的会话、文件与模型调用都归属于此身份。',
      member: '成员', org: '组织', role: '角色',
      loading: '正在读取身份…', error: '读取身份失败，请刷新页面或重新登录。',
      'role.Admin': '管理员', 'role.AIBP': 'AI 业务伙伴', 'role.User': '成员', 'role.Auditor': '审计员',
      logout: '退出登录',
      manage: '成员管理',
      'members.title': '成员管理', 'members.subtitle': '本组织的成员、角色与状态。变更立即生效并记入审计。',
      'members.readonly': '审计员只读，修改需管理员操作。',
      'col.name': '姓名', 'col.email': '邮箱', 'col.role': '角色', 'col.status': '状态', 'col.lastActive': '最近活跃', 'col.action': '操作',
      'status.active': '在用', 'status.inactive': '已停用', disable: '停用', enable: '启用', you: '（我）', never: '未登录过',
      'add.title': '添加成员', 'add.name': '姓名', 'add.email': '邮箱', 'add.password': '初始密码（至少 8 位）', 'add.submit': '添加',
      close: '关闭', saving: '正在保存…', saved: '已保存', 'load.error': '成员列表加载失败',
      myUsage: '本月用量', usage: '用量账单',
      'usage.title': '用量账单', 'usage.subtitle': '按北京时间自然月统计本组织每位成员的模型调用。', 'usage.self': '你本人的模型调用统计。',
      'usage.month': '月份', 'usage.calls': '调用次数', 'usage.prompt': '输入', 'usage.completion': '输出', 'usage.cached': '缓存命中', 'usage.total': '合计',
      'usage.byModel': '按模型', 'usage.model': '模型', 'usage.csv': '导出 CSV', 'usage.empty': '本月还没有模型调用', 'usage.error': '账单加载失败',
      audit: '审计日志', 'audit.title': '审计日志', 'audit.subtitle': '登录、成员变更与账单导出记录，只增不改。',
      'audit.at': '时间', 'audit.actor': '操作人', 'audit.action': '动作', 'audit.target': '对象', 'audit.detail': '详情',
      'audit.more': '加载更多', 'audit.empty': '暂无记录', 'audit.error': '审计日志加载失败',
      'act.auth.login': '登录', 'act.auth.login_failed': '登录失败', 'act.auth.locked': '登录被锁定', 'act.auth.logout': '退出登录',
      'act.member.create': '添加成员', 'act.member.update': '修改成员', 'act.usage.export': '导出账单',
    }
    const en = {
      panel: 'Organization', title: 'My organization',
      subtitle: 'Identity issued by the AIPaddle-DSH gateway. Sessions, files and model calls in this workspace belong to it.',
      member: 'Member', org: 'Organization', role: 'Role',
      loading: 'Loading identity…', error: 'Could not load identity. Refresh or sign in again.',
      'role.Admin': 'Admin', 'role.AIBP': 'AI business partner', 'role.User': 'Member', 'role.Auditor': 'Auditor',
      logout: 'Sign out',
      manage: 'Members',
      'members.title': 'Members', 'members.subtitle': 'Members, roles and status in this organization. Changes apply at once and are audited.',
      'members.readonly': 'Auditors have read-only access.',
      'col.name': 'Name', 'col.email': 'Email', 'col.role': 'Role', 'col.status': 'Status', 'col.lastActive': 'Last active', 'col.action': 'Action',
      'status.active': 'Active', 'status.inactive': 'Disabled', disable: 'Disable', enable: 'Enable', you: ' (you)', never: 'Never',
      'add.title': 'Add member', 'add.name': 'Name', 'add.email': 'Email', 'add.password': 'Initial password (8+ chars)', 'add.submit': 'Add',
      close: 'Close', saving: 'Saving…', saved: 'Saved', 'load.error': 'Could not load members',
      myUsage: 'This month', usage: 'Usage',
      'usage.title': 'Usage', 'usage.subtitle': 'Model calls per member, by calendar month (China time).', 'usage.self': 'Your own model calls.',
      'usage.month': 'Month', 'usage.calls': 'Calls', 'usage.prompt': 'Input', 'usage.completion': 'Output', 'usage.cached': 'Cached', 'usage.total': 'Total',
      'usage.byModel': 'By model', 'usage.model': 'Model', 'usage.csv': 'Export CSV', 'usage.empty': 'No model calls this month', 'usage.error': 'Could not load usage',
      audit: 'Audit log', 'audit.title': 'Audit log', 'audit.subtitle': 'Sign-ins, member changes and bill exports. Append-only.',
      'audit.at': 'Time', 'audit.actor': 'Actor', 'audit.action': 'Action', 'audit.target': 'Target', 'audit.detail': 'Detail',
      'audit.more': 'Load more', 'audit.empty': 'No records', 'audit.error': 'Could not load audit log',
      'act.auth.login': 'Signed in', 'act.auth.login_failed': 'Sign-in failed', 'act.auth.locked': 'Sign-in locked', 'act.auth.logout': 'Signed out',
      'act.member.create': 'Added member', 'act.member.update': 'Changed member', 'act.usage.export': 'Exported bill',
    }

    const STYLES = `
.apd-org-wrap { position: relative; }
.apd-org-btn { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; cursor: pointer; text-align: left; }
.apd-org-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-org-btn-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.apd-org-pop { position: absolute; left: 0; bottom: calc(100% + 8px); z-index: 50; width: 248px; padding: 16px; border-radius: 12px; background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base)); border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); box-shadow: 0 8px 32px rgba(0,0,0,.18); font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-primary); }
.apd-org-title { margin: 0 0 4px; font-size: 15px; font-weight: 500; }
.apd-org-subtitle { margin: 0 0 12px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-org-card { display: grid; grid-template-columns: 64px 1fr; gap: 6px 12px; }
.apd-org-k { color: var(--dsw-alias-label-secondary); }
.apd-org-v { font-weight: 500; overflow-wrap: anywhere; }
.apd-org-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.apd-org-actions form { margin: 0; }
.apd-org-primary { padding: 5px 12px; border-radius: 8px; border: 0; background: linear-gradient(90deg, #6366f1, #8b5cf6); color: #fff; font: inherit; cursor: pointer; }
.apd-m-mask { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 16px; background: rgba(0,0,0,.45); }
.apd-m-dialog { width: min(920px, 100%); max-height: calc(100vh - 32px); overflow: auto; padding: 28px; border-radius: 16px; background: var(--dsw-alias-bg-base, #fff); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); box-shadow: 0 24px 64px rgba(0,0,0,.3); font-size: 13px; }
.apd-m-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
.apd-m-head h2 { margin: 0; font-size: 18px; font-weight: 500; }
.apd-m-head p { margin: 4px 0 0; color: var(--dsw-alias-label-secondary); }
.apd-m-table { width: 100%; border-collapse: collapse; }
.apd-m-table th { text-align: left; font-weight: 400; color: var(--dsw-alias-label-secondary); padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-m-table td { padding: 10px 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); vertical-align: middle; }
.apd-m-table select, .apd-m-add input, .apd-m-add select { padding: 5px 8px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-m-off { color: var(--dsw-alias-label-secondary); }
.apd-m-add { display: grid; grid-template-columns: 1fr 1.4fr 1.2fr auto auto; gap: 8px; align-items: center; margin-top: 24px; }
.apd-m-add h3 { grid-column: 1 / -1; margin: 0 0 4px; font-size: 14px; font-weight: 500; }
@media (max-width: 720px) { .apd-m-add { grid-template-columns: 1fr; } }
.apd-m-msg { margin-top: 12px; font-size: 12px; }
.apd-m-msg[data-kind=error] { color: #ef4444; }
.apd-u-tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
@media (max-width: 720px) { .apd-u-tiles { grid-template-columns: repeat(2, 1fr); } }
.apd-u-tile { padding: 12px 14px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-u-tile b { display: block; font-size: 20px; font-weight: 500; margin-top: 2px; font-variant-numeric: tabular-nums; }
.apd-u-tile span { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.apd-u-num { text-align: right; font-variant-numeric: tabular-nums; }
.apd-u-bar { display: flex; gap: 8px; align-items: center; }
.apd-u-bar select, .apd-u-bar a { padding: 5px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; text-decoration: none; }
.apd-u-h3 { margin: 24px 0 8px; font-size: 14px; font-weight: 500; }
.apd-org-logout { margin-top: 14px; padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
`

    function OrgIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M2.5 14V3.5L8 1.5l5.5 2V14M6 14v-3h4v3M5 5.5h1.5M9.5 5.5H11M5 8h1.5M9.5 8H11', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function useIdentity() {
      const [state, setState] = React.useState({ kind: 'loading' })
      React.useEffect(() => {
        let live = true
        fetch('/aipaddle/org/me', { cache: 'no-store' })
          .then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status))))
          .then(me => { if (live) setState({ kind: 'ok', me }) })
          .catch(() => { if (live) setState({ kind: 'error' }) })
        return () => { live = false }
      }, [])
      return state
    }

    const ROLE_KEYS = ['Admin', 'AIBP', 'User', 'Auditor']

    async function api(method, path, body) {
      const r = await fetch(path, {
        method, cache: 'no-store',
        headers: body ? { 'content-type': 'application/json', 'x-aipaddle-csrf': '1' } : { 'x-aipaddle-csrf': '1' },
        body: body ? JSON.stringify(body) : undefined,
      })
      const data = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(data.error || String(r.status))
      return data
    }

    function MembersDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState({ name: '', email: '', password: '', role: 'User' })
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/org/members').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('load.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = (fn) => { setMsg({ kind: 'info', text: t('saving') }); fn().then(() => { setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const update = (id, patch) => act(() => api('PATCH', `/__aipaddle/api/org/members/${id}`, patch))
      const add = e => { e.preventDefault(); act(() => api('POST', '/__aipaddle/api/org/members', form).then(() => setForm({ name: '', email: '', password: '', role: 'User' }))) }
      const fmt = iso => iso ? new Date(iso).toLocaleString() : t('never')
      const rows = (data?.members ?? []).map(m => {
        const self = m.id === data.me
        const locked = self || !data.canWrite
        return h('tr', { key: m.id, 'data-testid': `member-row-${m.email}` },
          h('td', null, m.name, self ? t('you') : ''),
          h('td', null, m.email),
          h('td', null, h('select', { value: m.role, disabled: locked, 'aria-label': `${m.name} ${t('col.role')}`, onChange: e => update(m.id, { role: e.target.value }) },
            ROLE_KEYS.map(r => h('option', { key: r, value: r }, t(`role.${r}`))))),
          h('td', { className: m.status === 'active' ? '' : 'apd-m-off' }, t(`status.${m.status}`)),
          h('td', { className: 'apd-m-off' }, fmt(m.lastActiveAt)),
          h('td', null, locked ? null : h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => update(m.id, { status: m.status === 'active' ? 'inactive' : 'active' }) },
            m.status === 'active' ? t('disable') : t('enable'))))
      })
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('members.title'), 'data-testid': 'aipaddle-members-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('members.title')), h('p', null, data && !data.canWrite ? t('members.readonly') : t('members.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['name', 'email', 'role', 'status', 'lastActive', 'action'].map(k => h('th', { key: k }, t(`col.${k}`))))),
            h('tbody', null, rows)),
          data?.canWrite ? h('form', { className: 'apd-m-add', onSubmit: add, 'data-testid': 'aipaddle-add-member' },
            h('h3', null, t('add.title')),
            h('input', { required: true, placeholder: t('add.name'), 'aria-label': t('add.name'), value: form.name, onChange: e => setForm({ ...form, name: e.target.value }) }),
            h('input', { required: true, type: 'email', placeholder: t('add.email'), 'aria-label': t('add.email'), value: form.email, onChange: e => setForm({ ...form, email: e.target.value }) }),
            h('input', { required: true, type: 'password', minLength: 8, placeholder: t('add.password'), 'aria-label': t('add.password'), value: form.password, onChange: e => setForm({ ...form, password: e.target.value }) }),
            h('select', { value: form.role, 'aria-label': t('col.role'), onChange: e => setForm({ ...form, role: e.target.value }) }, ROLE_KEYS.map(r => h('option', { key: r, value: r }, t(`role.${r}`)))),
            h('button', { type: 'submit', className: 'apd-org-primary' }, t('add.submit'))) : null,
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null)),
        document.body)
    }

    const fmtTokens = n => n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : String(n)

    /** 最近 6 个月（北京时间） */
    function recentMonths() {
      const now = new Date(Date.now() + 8 * 3600e3)
      return Array.from({ length: 6 }, (_, i) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1)).toISOString().slice(0, 7))
    }

    function MyUsage(props) {
      const [total, setTotal] = React.useState(null)
      React.useEffect(() => {
        let live = true
        api('GET', '/__aipaddle/api/org/usage').then(d => {
          const mine = d.members.find(m => m.id === d.me)
          if (live && mine) setTotal(mine.prompt + mine.completion)
        }).catch(() => {})
        return () => { live = false }
      }, [])
      return h(React.Fragment, null,
        h('span', { className: 'apd-org-k' }, props.t('myUsage')),
        h('span', { className: 'apd-org-v', 'data-testid': 'aipaddle-my-usage' }, total === null ? '—' : `${fmtTokens(total)} tokens`))
    }

    function UsageDialog(props) {
      const t = props.t
      const months = recentMonths()
      const [month, setMonth] = React.useState(months[0])
      const [data, setData] = React.useState(null)
      const [err, setErr] = React.useState(null)
      React.useEffect(() => {
        setData(null); setErr(null)
        api('GET', `/__aipaddle/api/org/usage?month=${month}`).then(setData).catch(e => setErr(`${t('usage.error')}：${e.message}`))
      }, [month])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const tot = data?.totals
      const tile = (label, v) => h('div', { className: 'apd-u-tile' }, h('span', null, label), h('b', null, v))
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('usage.title'), 'data-testid': 'aipaddle-usage-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('usage.title')), h('p', null, data?.scope === 'self' ? t('usage.self') : t('usage.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              h('select', { value: month, 'aria-label': t('usage.month'), onChange: e => setMonth(e.target.value) }, months.map(m => h('option', { key: m, value: m }, m))),
              data?.scope === 'org' ? h('a', { href: `/__aipaddle/api/org/usage?month=${month}&format=csv`, download: true, 'data-testid': 'aipaddle-usage-csv' }, t('usage.csv')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          err ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, err) : null,
          tot ? h('div', { className: 'apd-u-tiles' },
            tile(t('usage.total'), fmtTokens(tot.prompt + tot.completion)), tile(t('usage.calls'), tot.calls),
            tile(t('usage.prompt'), fmtTokens(tot.prompt)), tile(t('usage.completion'), fmtTokens(tot.completion))) : null,
          data ? h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null,
              h('th', null, t('col.name')), h('th', null, t('col.email')),
              ['calls', 'prompt', 'completion', 'cached', 'total'].map(k => h('th', { key: k, className: 'apd-u-num' }, t(`usage.${k}`))))),
            h('tbody', null, data.members.map(m => h('tr', { key: m.id, 'data-testid': `usage-row-${m.email}` },
              h('td', null, m.name), h('td', { className: 'apd-m-off' }, m.email),
              h('td', { className: 'apd-u-num' }, m.calls), h('td', { className: 'apd-u-num' }, fmtTokens(m.prompt)),
              h('td', { className: 'apd-u-num' }, fmtTokens(m.completion)), h('td', { className: 'apd-u-num apd-m-off' }, fmtTokens(m.cached)),
              h('td', { className: 'apd-u-num' }, fmtTokens(m.prompt + m.completion)))))) : null,
          data && data.models.length ? h(React.Fragment, null,
            h('h3', { className: 'apd-u-h3' }, t('usage.byModel')),
            h('table', { className: 'apd-m-table' },
              h('thead', null, h('tr', null, h('th', null, t('usage.model')), ['calls', 'prompt', 'completion'].map(k => h('th', { key: k, className: 'apd-u-num' }, t(`usage.${k}`))))),
              h('tbody', null, data.models.map(m => h('tr', { key: m.model },
                h('td', null, m.model), h('td', { className: 'apd-u-num' }, m.calls),
                h('td', { className: 'apd-u-num' }, fmtTokens(m.prompt)), h('td', { className: 'apd-u-num' }, fmtTokens(m.completion))))))) : null,
          data && tot.calls === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('usage.empty')) : null)),
        document.body)
    }

    function AuditDialog(props) {
      const t = props.t
      const [items, setItems] = React.useState([])
      const [next, setNext] = React.useState(undefined)
      const [err, setErr] = React.useState(null)
      const load = before => api('GET', `/__aipaddle/api/org/audit?limit=50${before ? `&before=${before}` : ''}`)
        .then(d => { setItems(prev => before ? prev.concat(d.items) : d.items); setNext(d.next) })
        .catch(e => setErr(`${t('audit.error')}：${e.message}`))
      React.useEffect(() => { load(null) }, [])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const label = a => { const k = `act.${a}`; const v = t(k); return v === k ? a : v }
      const detail = it => {
        const d = it.detail || {}
        const parts = []
        if (d.role) parts.push(`${t('col.role')}：${t(`role.${d.role}`)}`)
        if (d.status) parts.push(`${t('col.status')}：${t(`status.${d.status}`)}`)
        if (d.email && !it.target) parts.push(d.email)
        if (d.month) parts.push(d.month)
        if (d.ip) parts.push(`IP ${d.ip}`)
        return parts.join(' · ')
      }
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('audit.title'), 'data-testid': 'aipaddle-audit-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('audit.title')), h('p', null, t('audit.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          err ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, err) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['at', 'actor', 'action', 'target', 'detail'].map(k => h('th', { key: k }, t(`audit.${k}`))))),
            h('tbody', null, items.map(it => h('tr', { key: it.id, 'data-testid': `audit-row-${it.action}` },
              h('td', { className: 'apd-m-off', style: { whiteSpace: 'nowrap' } }, new Date(it.at).toLocaleString()),
              h('td', null, it.actor ? it.actor.name : '—'),
              h('td', null, label(it.action)),
              h('td', null, it.target ? `${it.target.name}（${it.target.email}）` : '—'),
              h('td', { className: 'apd-m-off' }, detail(it)))))),
          next === null && items.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('audit.empty')) : null,
          next ? h('button', { type: 'button', className: 'apd-org-logout', 'data-testid': 'aipaddle-audit-more', onClick: () => load(next) }, t('audit.more')) : null)),
        document.body)
    }

    function OrgAction(props) {
      const t = props.t
      const state = useIdentity()
      const [open, setOpen] = React.useState(false)
      const [managing, setManaging] = React.useState(false)
      const [billing, setBilling] = React.useState(false)
      const [auditing, setAuditing] = React.useState(false)
      const label = state.kind === 'ok' ? `${state.me.tenantName ?? t('org')} · ${state.me.name}` : t('panel')
      const card = state.kind === 'loading' ? h('p', null, t('loading'))
        : state.kind === 'error' ? h('p', { role: 'alert' }, t('error'))
        : h(React.Fragment, null,
          h('div', { className: 'apd-org-card', 'data-testid': 'aipaddle-org-card' },
            h('span', { className: 'apd-org-k' }, t('member')), h('span', { className: 'apd-org-v' }, state.me.name),
            h('span', { className: 'apd-org-k' }, t('org')), h('span', { className: 'apd-org-v' }, state.me.tenantName ?? state.me.tenantId),
            h('span', { className: 'apd-org-k' }, t('role')), h('span', { className: 'apd-org-v' }, t(`role.${state.me.role}`)),
            h(MyUsage, { t })),
          h('div', { className: 'apd-org-actions' },
            state.me.role === 'Admin' || state.me.role === 'Auditor'
              ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-manage-members', onClick: () => { setManaging(true); setOpen(false) } }, t('manage'))
              : null,
            state.me.role === 'Admin' || state.me.role === 'Auditor'
              ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-audit-button', onClick: () => { setAuditing(true); setOpen(false) } }, t('audit'))
              : null,
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-usage-button', onClick: () => { setBilling(true); setOpen(false) } }, t('usage')),
            h('form', { method: 'post', action: '/__aipaddle/logout' }, h('button', { type: 'submit', className: 'apd-org-logout', style: { marginTop: 0 } }, t('logout')))))
      return h('div', { className: 'apd-org-wrap' },
        managing ? h(MembersDialog, { t, onClose: () => setManaging(false) }) : null,
        billing ? h(UsageDialog, { t, onClose: () => setBilling(false) }) : null,
        auditing ? h(AuditDialog, { t, onClose: () => setAuditing(false) }) : null,
        h('style', null, STYLES),
        h('button', { type: 'button', className: 'apd-org-btn', 'data-testid': 'aipaddle-org-button', 'aria-expanded': open, onClick: () => setOpen(!open), title: label },
          h(OrgIcon), props.wide === false ? null : h('span', { className: 'apd-org-btn-name' }, label)),
        open ? h('div', { className: 'apd-org-pop', role: 'dialog', 'aria-label': t('title') },
          h('p', { className: 'apd-org-title' }, t('title')),
          h('p', { className: 'apd-org-subtitle' }, t('subtitle')),
          card) : null)
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'aipaddle-org: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: PANEL_ID, locale: NS, inject: () => ({ t }),
        }, OrgAction))
      },
    }
  },
})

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
    }

    const STYLES = `
.apd-org-wrap { position: relative; }
.apd-org-btn { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; cursor: pointer; text-align: left; }
.apd-org-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-org-btn-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.apd-org-pop { position: absolute; left: 0; bottom: calc(100% + 8px); z-index: 50; width: 248px; padding: 16px; border-radius: 12px; background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base)); border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); box-shadow: 0 8px 32px rgba(0,0,0,.18); font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-primary); }
.apd-org-title { margin: 0 0 4px; font-size: 15px; font-weight: 500; }
.apd-org-subtitle { margin: 0 0 12px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-org-card { display: grid; grid-template-columns: 56px 1fr; gap: 6px 12px; }
.apd-org-k { color: var(--dsw-alias-label-secondary); }
.apd-org-v { font-weight: 500; overflow-wrap: anywhere; }
.apd-org-actions { display: flex; gap: 8px; margin-top: 14px; }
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

    function OrgAction(props) {
      const t = props.t
      const state = useIdentity()
      const [open, setOpen] = React.useState(false)
      const [managing, setManaging] = React.useState(false)
      const label = state.kind === 'ok' ? `${state.me.tenantName ?? t('org')} · ${state.me.name}` : t('panel')
      const card = state.kind === 'loading' ? h('p', null, t('loading'))
        : state.kind === 'error' ? h('p', { role: 'alert' }, t('error'))
        : h(React.Fragment, null,
          h('div', { className: 'apd-org-card', 'data-testid': 'aipaddle-org-card' },
            h('span', { className: 'apd-org-k' }, t('member')), h('span', { className: 'apd-org-v' }, state.me.name),
            h('span', { className: 'apd-org-k' }, t('org')), h('span', { className: 'apd-org-v' }, state.me.tenantName ?? state.me.tenantId),
            h('span', { className: 'apd-org-k' }, t('role')), h('span', { className: 'apd-org-v' }, t(`role.${state.me.role}`))),
          h('div', { className: 'apd-org-actions' },
            state.me.role === 'Admin' || state.me.role === 'Auditor'
              ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-manage-members', onClick: () => { setManaging(true); setOpen(false) } }, t('manage'))
              : null,
            h('form', { method: 'post', action: '/__aipaddle/logout' }, h('button', { type: 'submit', className: 'apd-org-logout', style: { marginTop: 0 } }, t('logout')))))
      return h('div', { className: 'apd-org-wrap' },
        managing ? h(MembersDialog, { t, onClose: () => setManaging(false) }) : null,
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

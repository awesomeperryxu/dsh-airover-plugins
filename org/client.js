window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/org',
  factory(require) {
    const React = require('react')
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
    }
    const en = {
      panel: 'Organization', title: 'My organization',
      subtitle: 'Identity issued by the AIPaddle-DSH gateway. Sessions, files and model calls in this workspace belong to it.',
      member: 'Member', org: 'Organization', role: 'Role',
      loading: 'Loading identity…', error: 'Could not load identity. Refresh or sign in again.',
      'role.Admin': 'Admin', 'role.AIBP': 'AI business partner', 'role.User': 'Member', 'role.Auditor': 'Auditor',
      logout: 'Sign out',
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

    function OrgAction(props) {
      const t = props.t
      const state = useIdentity()
      const [open, setOpen] = React.useState(false)
      const label = state.kind === 'ok' ? `${state.me.tenantName ?? t('org')} · ${state.me.name}` : t('panel')
      const card = state.kind === 'loading' ? h('p', null, t('loading'))
        : state.kind === 'error' ? h('p', { role: 'alert' }, t('error'))
        : h(React.Fragment, null,
          h('div', { className: 'apd-org-card', 'data-testid': 'aipaddle-org-card' },
            h('span', { className: 'apd-org-k' }, t('member')), h('span', { className: 'apd-org-v' }, state.me.name),
            h('span', { className: 'apd-org-k' }, t('org')), h('span', { className: 'apd-org-v' }, state.me.tenantName ?? state.me.tenantId),
            h('span', { className: 'apd-org-k' }, t('role')), h('span', { className: 'apd-org-v' }, t(`role.${state.me.role}`))),
          h('form', { method: 'post', action: '/__aipaddle/logout' }, h('button', { type: 'submit', className: 'apd-org-logout' }, t('logout'))))
      return h('div', { className: 'apd-org-wrap' },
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

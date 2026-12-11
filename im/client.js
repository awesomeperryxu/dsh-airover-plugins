// 浏览器半（ADR-0013）：IM 通道面板。只读网关推出的就绪态，不跨包耦合厂商 UI；
// 管理员在此启用/停用唯一激活的通道，厂商细节仍去各自的设置页。
window.__ModuleLoader__.load({
  id: 'dsh-airover-im',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'airover-im'
    const PANEL_ID = 'airover.im'

    let core = null
    try { core = require('dsh-airover-core') } catch { core = null }

    const zh = {
      panel: 'IM 通道',
      title: 'IM 通道',
      subtitle: '一个组织同时只启用一个 IM 通道；安装多个厂商包不会互相干扰。',
      active: '当前启用',
      activate: '启用',
      deactivate: '停用',
      badgeActive: '已启用',
      badgeReady: '已接入 · 未启用',
      badgeOff: '未接入',
      busy: '处理中…',
      error: '操作失败',
      loadError: '通道状态加载失败',
      refresh: '刷新',
      capsTitle: '能力',
      noCaps: '尚未开通任何能力',
      lastSync: '最近同步 {at}',
      adminHint: '只有组织管理员可以切换 IM 通道。',
      vendorHint: '凭据与同步设置在各通道自己的设置页完成。',
      down: '未接入 AIPaddle',
      downBody: '当前工作台没有连接 AIPaddle 网关，无法读取 IM 通道状态。',
      downHint: '在企业内使用时请联系管理员检查网关；社区自装环境可忽略本面板。',
      scopeTitle: '本版本已开通',
      scopeBody: '企业微信：组织结构与成员、成员绑定、扫码登录、通讯录同步。消息主动外发、日历、会议、邮箱、云盘、审批与智能表格将在后续版本按通道开通。',
      'cap.org': '通讯录',
      'cap.person': '成员绑定',
      'cap.message': '消息',
      'cap.calendar': '日历',
      'cap.meeting': '会议',
      'cap.mail': '邮箱',
      'cap.drive': '云盘',
      'cap.approval': '审批',
      'cap.sheet': '智能表格',
      'cap.sso': '扫码登录',
    }
    const en = {
      panel: 'IM channels',
      title: 'IM channels',
      subtitle: 'An organization activates one IM channel at a time; installing several vendor packages does not conflict.',
      active: 'Active',
      activate: 'Activate',
      deactivate: 'Deactivate',
      badgeActive: 'Active',
      badgeReady: 'Connected · inactive',
      badgeOff: 'Not connected',
      busy: 'Working…',
      error: 'Action failed',
      loadError: 'Could not load channel status',
      refresh: 'Refresh',
      capsTitle: 'Capabilities',
      noCaps: 'No capabilities yet',
      lastSync: 'Last synced {at}',
      adminHint: 'Only organization administrators can switch the IM channel.',
      vendorHint: 'Credentials and syncing are configured in each channel\'s own settings page.',
      down: 'AIPaddle not connected',
      downBody: 'This workbench is not connected to an AIPaddle gateway, so IM channel status is unavailable.',
      downHint: 'Inside an organization, ask an administrator to check the gateway. Standalone installs can ignore this panel.',
      scopeTitle: 'Available in this version',
      scopeBody: 'WeCom: org structure and members, member binding, QR sign-in, contact sync. Outbound messages, calendar, meetings, mail, drive, approvals and smart sheets arrive in later versions per channel.',
      'cap.org': 'Contacts',
      'cap.person': 'Member binding',
      'cap.message': 'Messages',
      'cap.calendar': 'Calendar',
      'cap.meeting': 'Meetings',
      'cap.mail': 'Mail',
      'cap.drive': 'Drive',
      'cap.approval': 'Approvals',
      'cap.sheet': 'Smart sheets',
      'cap.sso': 'QR sign-in',
    }

    const CAP_KEYS = ['org', 'person', 'message', 'calendar', 'meeting', 'mail', 'drive', 'approval', 'sheet', 'sso']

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
      const fmtAt = iso => iso ? new Date(iso).toLocaleString() : '—'
      let mePromise
      const readIdentity = () => mePromise ??= fetch('/aipaddle/org/me', { cache: 'no-store' })
        .then(r => (r.ok && (r.headers.get('content-type') ?? '').includes('application/json') ? r.json() : null))
        .catch(() => { mePromise = undefined; return null })
      function bindLocale(ctx, ns, dicts) {
        ctx.effect(() => ctx.locale.register(ns, dicts), `${ns}: dictionaries`)
        return ctx.locale.bind(ns)
      }
      return { AiroverUnavailable, api, readIdentity, fmtAt, bindLocale }
    })()

    const ai = core ?? fallback
    const isDown = e => e?.code === 'AIROVER_UNAVAILABLE' || e?.name === 'AiroverUnavailable'

    const STYLES = `
.ar-im-page { height: 100%; overflow: auto; padding: 32px 28px 64px; color: var(--dsw-alias-label-primary); font-size: 13px; }
.ar-im-inner { max-width: 880px; margin: 0 auto; }
.ar-im-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; }
.ar-im-head h1 { margin: 0; font-size: 20px; font-weight: 500; }
.ar-im-head p { margin: 6px 0 0; color: var(--dsw-alias-label-secondary); max-width: 560px; line-height: 1.6; }
.ar-im-btn { padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.ar-im-primary { padding: 5px 12px; border-radius: 8px; border: 0; background: var(--dsw-alias-button-primary-fill, #0071df); color: #fff; font: inherit; cursor: pointer; }
.ar-im-btn[disabled], .ar-im-primary[disabled] { opacity: .55; cursor: default; }
.ar-im-cards { display: grid; gap: 12px; }
.ar-im-card { padding: 16px 18px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); display: grid; gap: 10px; }
.ar-im-card[data-active="true"] { border-color: var(--dsw-alias-button-primary-fill, #0071df); }
.ar-im-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.ar-im-name { font-size: 15px; font-weight: 500; }
.ar-im-badge { font-size: 12px; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); color: var(--dsw-alias-label-secondary); }
.ar-im-badge[data-state="active"] { border-color: var(--dsw-alias-button-primary-fill, #0071df); color: var(--dsw-alias-button-primary-fill, #0071df); }
.ar-im-badge[data-state="ready"] { color: var(--dsw-alias-label-primary); }
.ar-im-detail { color: var(--dsw-alias-label-secondary); line-height: 1.6; }
.ar-im-caps { display: flex; gap: 6px; flex-wrap: wrap; }
.ar-im-chip { font-size: 12px; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); }
.ar-im-chip[data-on="false"] { opacity: .4; text-decoration: line-through; }
.ar-im-msg { margin-top: 12px; font-size: 12px; color: #ef4444; }
.ar-im-hint { margin-top: 20px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.7; }
.ar-im-hint b { font-weight: 500; color: var(--dsw-alias-label-primary); }
.ar-im-down { max-width: 460px; margin: 72px auto; padding: 28px; border-radius: 16px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); text-align: center; }
.ar-im-down h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
.ar-im-down p { margin: 0 0 6px; color: var(--dsw-alias-label-secondary); line-height: 1.6; }
`

    function ImPage(props) {
      const { t } = props
      const [view, setView] = React.useState(null)
      const [role, setRole] = React.useState(null)
      const [down, setDown] = React.useState(null)
      const [err, setErr] = React.useState(null)
      const [busy, setBusy] = React.useState(null)

      const load = React.useCallback(() => ai.api('GET', '/__aipaddle/api/im/channels')
        .then(d => { setDown(null); setView(d) })
        .catch(e => { if (isDown(e)) setDown(e.message); else setErr(`${t('loadError')}：${e.message}`) }), [t])

      React.useEffect(() => { ai.readIdentity().then(me => setRole(me ? me.role : null)) }, [])
      React.useEffect(() => { load() }, [load])

      const switchTo = channel => {
        setBusy(channel); setErr(null)
        ai.api('PUT', '/__aipaddle/api/im/active', { channel })
          .then(d => setView(d))
          .catch(e => setErr(`${t('error')}：${e.message}`))
          .finally(() => setBusy(null))
      }

      if (down) {
        return h('div', { className: 'ar-im-page', 'data-testid': 'airover-im' },
          h('style', null, STYLES),
          h('div', { className: 'ar-im-down' },
            h('h2', null, t('down')),
            h('p', null, t('downBody')),
            h('p', null, t('downHint'))))
      }

      const canManage = role === 'Admin'
      const badge = ch => ch.id === view?.active
        ? h('span', { className: 'ar-im-badge', 'data-state': 'active' }, t('badgeActive'))
        : h('span', { className: 'ar-im-badge', 'data-state': ch.ready ? 'ready' : 'off' }, t(ch.ready ? 'badgeReady' : 'badgeOff'))

      return h('div', { className: 'ar-im-page', 'data-testid': 'airover-im' },
        h('style', null, STYLES),
        h('div', { className: 'ar-im-inner' },
          h('div', { className: 'ar-im-head' },
            h('div', null, h('h1', null, t('title')), h('p', null, t('subtitle'))),
            h('button', { type: 'button', className: 'ar-im-btn', onClick: load }, t('refresh'))),
          err ? h('p', { className: 'ar-im-msg', role: 'alert' }, err) : null,
          h('div', { className: 'ar-im-cards' }, (view?.channels ?? []).map(ch => {
            const isActive = ch.id === view.active
            const enabled = CAP_KEYS.filter(k => ch.caps?.[k] === true)
            return h('section', { key: ch.id, className: 'ar-im-card', 'data-active': String(isActive), 'data-testid': `im-channel-${ch.id}` },
              h('div', { className: 'ar-im-row' },
                h('div', null, h('div', { className: 'ar-im-name' }, ch.name), badge(ch)),
                canManage && ch.ready
                  ? isActive
                    ? h('button', { type: 'button', className: 'ar-im-btn', disabled: busy === ch.id, 'data-testid': `im-deactivate-${ch.id}`, onClick: () => switchTo('') }, busy === ch.id ? t('busy') : t('deactivate'))
                    : h('button', { type: 'button', className: 'ar-im-primary', disabled: busy === ch.id, 'data-testid': `im-activate-${ch.id}`, onClick: () => switchTo(ch.id) }, busy === ch.id ? t('busy') : t('activate'))
                  : null),
              h('div', { className: 'ar-im-detail' }, ch.detail),
              ch.lastSyncAt ? h('div', { className: 'ar-im-detail' }, t('lastSync').replace('{at}', ai.fmtAt(ch.lastSyncAt))) : null,
              h('div', { className: 'ar-im-caps', 'aria-label': t('capsTitle') },
                CAP_KEYS.map(k => h('span', { key: k, className: 'ar-im-chip', 'data-on': String(enabled.includes(k)) }, t(`cap.${k}`))),
                enabled.length === 0 ? h('span', { className: 'ar-im-detail' }, t('noCaps')) : null))
          })),
          h('div', { className: 'ar-im-hint' },
            h('p', null, h('b', null, t('scopeTitle')), ' ', t('scopeBody')),
            h('p', null, t('vendorHint')),
            canManage ? null : h('p', null, t('adminHint')))))
    }

    function ImIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M2.5 4.2a1.7 1.7 0 0 1 1.7-1.7h7.6a1.7 1.7 0 0 1 1.7 1.7v4.3a1.7 1.7 0 0 1-1.7 1.7H7.6L4.4 13.2v-2.9H4.2a1.7 1.7 0 0 1-1.7-1.7V4.2Z', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' }),
        h('path', { d: 'M5.6 4.7v2.9M8.2 4.7v2.9M10.8 4.7v2.9', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const t = ai.bindLocale(ctx, NS, { en, zh })
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: PANEL_ID, order: 310, locale: NS, label: () => t('panel'),
        }, ImIcon))
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: PANEL_ID, locale: NS, inject: () => ({ t }),
        }, ImPage))
      },
    }
  },
})

// 浏览器半（ADR-0013 迁移 3）：把「企微接入」页收到本包，作为组织管理中心的子页注册。
// 只做网关既有 /__aipaddle/api/wecom/* 的界面；未装 org-settings 时子页永不出现，不影响宿主。
window.__ModuleLoader__.load({
  id: 'dsh-airover-wecom',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'airover-wecom'
    const SUBPAGE_ID = 'wecom'

    let core = null
    try { core = require('dsh-airover-core') } catch { core = null }

    const zh = {
      label: '企微接入',
      hint: '扫码登录与通讯录同步',
      title: '企业微信扫码登录',
      subtitle: '配置企微自建应用后，成员可在登录页扫码进入。应用 Secret 加密保存，接口不回显。',
      error: '企微登录配置加载失败',
      enabled: '开启扫码登录',
      corpid: 'CorpID（企业 ID，ww 开头）',
      agentid: 'AgentID（应用编号）',
      secret: '应用 Secret',
      secretKeep: '已保存，留空不修改',
      fileName: '可信域名验证文件名（如 WW_verify_xxx.txt，可留空）',
      fileContent: '验证文件内容',
      callback: '回调地址（填到应用登录授权的回调域名）',
      save: '保存',
      hint: '开启后登录页出现「企业微信扫码登录」。成员首次扫码若未绑定，页面会显示其企微账号，管理员在「成员管理」里给对应成员填上即可。',
      contactSecret: '通讯录同步 Secret（企微后台「通讯录同步」，与应用 Secret 不同）',
      syncTitle: '通讯录同步',
      syncNow: '立即同步',
      syncNever: '还没有同步过',
      syncRunning: '正在同步…',
      lastSync: '上次同步',
      syncOk: '最近同步成功',
      syncError: '最近同步失败',
      syncStats: '扫描 {scanned} 人 · 自动绑定 {bound} 人 · 停用 {deactivated} 人 · 待建号 {pending} 人',
      syncPending: '待建号成员',
      syncPendingNone: '没有待建号的成员',
      createAll: '全部建号',
      ignore: '忽略',
      createDone: '已建 {created} 人，跳过 {skipped} 人',
      departed: '已离开通讯录 {n} 人（已自动停用）',
      syncHint: '同步用通讯录同步 Secret 拉全员：邮箱能对上的自动绑定，离开通讯录的成员自动停用。批量建号用占位邮箱，成员只能扫码登录。',
      saving: '正在保存…',
      saved: '已保存',
      down: '未接入 AIPaddle',
      downBody: '当前工作台没有连接 AIPaddle 网关，无法配置企业微信。',
    }
    const en = {
      label: 'WeCom',
      hint: 'QR sign-in and directory sync',
      title: 'WeCom QR sign-in',
      subtitle: 'After you configure the WeCom app, members can sign in by scanning on the login page. The app secret is encrypted and never echoed back.',
      error: 'Could not load WeCom settings',
      enabled: 'Enable QR sign-in',
      corpid: 'CorpID (company ID, starts with ww)',
      agentid: 'AgentID (app number)',
      secret: 'App secret',
      secretKeep: 'Saved; leave blank to keep',
      fileName: 'Trusted-domain verification file (e.g. WW_verify_xxx.txt, optional)',
      fileContent: 'Verification file content',
      callback: 'Callback URL (fill into the app\'s sign-in redirect domain)',
      save: 'Save',
      hint: 'Once enabled, the login page shows "WeCom QR sign-in". An unbound first-time scanner sees their WeCom account; an admin then fills it into the matching member under Members.',
      contactSecret: 'Directory sync secret (WeCom console → Directory sync; different from the app secret)',
      syncTitle: 'Directory sync',
      syncNow: 'Sync now',
      syncNever: 'Never synced',
      syncRunning: 'Syncing…',
      lastSync: 'Last sync',
      syncOk: 'Last sync succeeded',
      syncError: 'Last sync failed',
      syncStats: '{scanned} scanned · {bound} bound · {deactivated} deactivated · {pending} pending',
      syncPending: 'Members to create',
      syncPendingNone: 'No pending members',
      createAll: 'Create all',
      ignore: 'Ignore',
      createDone: 'Created {created}, skipped {skipped}',
      departed: '{n} left the directory (deactivated automatically)',
      syncHint: 'Sync pulls the full directory with the sync secret: matching emails bind automatically, departed members are deactivated. Bulk-created accounts use placeholder emails and can only sign in by QR.',
      saving: 'Saving…',
      saved: 'Saved',
      down: 'AIPaddle not connected',
      downBody: 'This workbench is not connected to an AIPaddle gateway, so WeCom cannot be configured.',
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

    const STYLES = `
.ar-wc { font-size: 13px; color: var(--dsw-alias-label-primary); }
.ar-wc-sub { margin: 0 0 14px; color: var(--dsw-alias-label-secondary); line-height: 1.6; }
.ar-wc-msg { margin: 0 0 10px; font-size: 12px; }
.ar-wc-msg[data-kind="error"] { color: #ef4444; }
.ar-wc-msg[data-kind="info"] { color: var(--dsw-alias-label-secondary); }
.ar-wc-form { display: grid; gap: 10px; }
.ar-wc-field { display: grid; gap: 4px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.ar-wc-field input[type="text"], .ar-wc-field input[type="password"], .ar-wc-field input:not([type]) { padding: 6px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.ar-wc-check { display: flex; gap: 8px; align-items: center; font-size: 13px; }
.ar-wc-btn { padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.ar-wc-primary { padding: 5px 12px; border-radius: 8px; border: 0; background: var(--dsw-alias-button-primary-fill, #0071df); color: #fff; font: inherit; cursor: pointer; }
.ar-wc-btn[disabled], .ar-wc-primary[disabled] { opacity: .55; cursor: default; }
.ar-wc-off { font-size: 12px; color: var(--dsw-alias-label-secondary); margin: 0; }
.ar-wc-sync { margin-top: 20px; border-top: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); padding-top: 16px; }
.ar-wc-sync h3 { margin: 0 0 8px; font-size: 14px; font-weight: 500; }
.ar-wc-sync h4 { margin: 0; font-size: 13px; font-weight: 500; }
.ar-wc-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 16px; }
.ar-wc-item { display: flex; align-items: center; gap: 8px; padding: 6px 0; font-size: 12px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.ar-wc-down { max-width: 460px; margin: 48px auto; padding: 28px; border-radius: 16px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); text-align: center; }
.ar-wc-down h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
.ar-wc-down p { margin: 0; color: var(--dsw-alias-label-secondary); line-height: 1.6; }
`

    function WecomPage(props) {
      const { t } = props
      // 宿主 t() 不保证支持插值，这里自己替换 {key}
      const tf = (key, vars) => String(t(key)).replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] != null ? String(vars[k]) : ''))
      const [data, setData] = React.useState(null)
      const [sync, setSync] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [down, setDown] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const load = React.useCallback(() => Promise.all([
        ai.api('GET', '/__aipaddle/api/wecom/login'),
        ai.api('GET', '/__aipaddle/api/wecom/sync').catch(() => null),
      ]).then(([d, s]) => {
        setDown(null)
        setData(d)
        setSync(s)
        const c = d.settings
        setForm({ enabled: c?.enabled ?? false, corpid: c?.corpid ?? '', agentid: c?.agentid ?? '', secret: '', contactSecret: '',
          verifyFileName: c?.verifyFileName ?? '', verifyFileContent: c?.verifyFileContent ?? '' })
      }).catch(e => { if (isDown(e)) setDown(e.message); else setMsg({ kind: 'error', text: `${t('error')}：${e.message}` }) }), [])
      React.useEffect(() => { load() }, [load])

      if (down) {
        return h('div', { className: 'ar-wc', 'data-testid': 'aipaddle-wecom-page' },
          h('style', null, STYLES),
          h('div', { className: 'ar-wc-down' }, h('h2', null, t('down')), h('p', null, t('downBody'))))
      }

      const save = e => {
        e.preventDefault()
        setMsg({ kind: 'info', text: t('saving') })
        const body = { enabled: form.enabled, corpid: form.corpid.trim(), agentid: form.agentid.trim(),
          verifyFileName: form.verifyFileName.trim() || null, verifyFileContent: form.verifyFileContent.trim() || null,
          ...(form.secret ? { secret: form.secret } : {}), ...(form.contactSecret ? { contactSecret: form.contactSecret } : {}) }
        ai.api('PUT', '/__aipaddle/api/wecom/login', body).then(() => { setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const run = p => { setBusy(true); p.then(() => load()).catch(e => setMsg({ kind: 'error', text: e.message })).finally(() => setBusy(false)) }
      const syncNow = () => {
        setMsg({ kind: 'info', text: t('syncRunning') })
        run(ai.api('POST', '/__aipaddle/api/wecom/sync').then(d => {
          setMsg({ kind: 'info', text: d.detail ? tf('syncStats', d.detail) : t('syncOk') })
        }))
      }
      const createAll = () => run(ai.api('POST', '/__aipaddle/api/wecom/sync/create', {}).then(d => {
        setMsg({ kind: 'info', text: tf('createDone', { created: d.created.length, skipped: d.skipped.length }) })
      }))
      const ignoreOne = userid => run(ai.api('POST', '/__aipaddle/api/wecom/sync/ignore', { userid, ignored: true }))
      const field = (key, label, extra = {}) => h('label', { className: 'ar-wc-field' }, h('span', null, label),
        h('input', { id: `apd-wecom-${key}`, value: form[key], onChange: e => setForm({ ...form, [key]: e.target.value }), ...extra }))
      const ss = sync?.settings
      const pending = sync?.pending ?? []
      const departed = sync?.departed ?? []

      return h('div', { className: 'ar-wc', 'data-testid': 'aipaddle-wecom-page' },
        h('style', null, STYLES),
        h('p', { className: 'ar-wc-sub' }, t('subtitle')),
        msg ? h('p', { className: 'ar-wc-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status', 'data-testid': 'aipaddle-wecom-msg' }, msg.text) : null,
        form ? h('form', { className: 'ar-wc-form', onSubmit: save, 'data-testid': 'aipaddle-wecom-form', autoComplete: 'off' },
          h('label', { className: 'ar-wc-check' },
            h('input', { type: 'checkbox', checked: form.enabled, 'data-testid': 'wecom-enabled', onChange: e => setForm({ ...form, enabled: e.target.checked }) }),
            h('span', null, t('enabled'))),
          field('corpid', t('corpid'), { placeholder: 'ww1234567890abcdef' }),
          field('agentid', t('agentid'), { inputMode: 'numeric', placeholder: '1000002' }),
          field('secret', t('secret'), { type: 'password', autoComplete: 'new-password', placeholder: data?.settings?.hasSecret ? t('secretKeep') : '' }),
          field('contactSecret', t('contactSecret'), { type: 'password', autoComplete: 'new-password', placeholder: ss?.hasContactSecret ? t('secretKeep') : '' }),
          field('verifyFileName', t('fileName'), { placeholder: 'WW_verify_xxxxxxxxxxxxxxxx.txt' }),
          field('verifyFileContent', t('fileContent'), { maxLength: 200 }),
          h('label', { className: 'ar-wc-field' }, h('span', null, t('callback')),
            h('input', { readOnly: true, value: `${location.origin}/__aipaddle/auth/wecom/callback`, onFocus: e => e.target.select() })),
          h('p', { className: 'ar-wc-off' }, t('hint')),
          h('div', null, h('button', { type: 'submit', className: 'ar-wc-primary', 'data-testid': 'aipaddle-wecom-save' }, t('save'))),
          h('section', { className: 'ar-wc-sync' },
            h('h3', null, t('syncTitle')),
            h('p', { 'data-testid': 'aipaddle-wecom-sync-status', style: { margin: '0 0 4px' } },
              ss?.lastSyncAt
                ? `${t('lastSync')}：${new Date(ss.lastSyncAt).toLocaleString()} · ${ss.lastSyncStatus === 'ok' ? t('syncOk') : t('syncError')}`
                : t('syncNever')),
            ss?.lastSyncStatus === 'ok' && ss.lastSyncDetail
              ? h('p', { className: 'ar-wc-off' }, tf('syncStats', ss.lastSyncDetail)) : null,
            ss?.lastSyncDetail?.warnings?.length
              ? h('p', { className: 'ar-wc-off', style: { color: '#c96a00' } }, ss.lastSyncDetail.warnings.join('；')) : null,
            h('div', { style: { marginTop: 8 } },
              h('button', { type: 'button', className: 'ar-wc-primary', 'data-testid': 'aipaddle-wecom-sync', disabled: busy, onClick: syncNow }, t('syncNow'))),
            h('p', { className: 'ar-wc-off', style: { marginTop: 8 } }, t('syncHint')),
            h('div', { className: 'ar-wc-row' },
              h('h4', null, t('syncPending')),
              h('button', { type: 'button', className: 'ar-wc-btn', 'data-testid': 'aipaddle-wecom-create-all', disabled: busy || !pending.length, onClick: createAll }, t('createAll'))),
            pending.length
              ? h('div', { style: { marginTop: 4 } }, pending.map(x => h('div', { key: x.userid, className: 'ar-wc-item' },
                  h('span', { style: { flex: 1, overflowWrap: 'anywhere' } },
                    `${x.name || x.userid}${x.department ? ` · ${x.department}` : ''}${x.email ? ` · ${x.email}` : ''}`),
                  h('button', { type: 'button', className: 'ar-wc-btn', 'data-testid': `wecom-ignore-${x.userid}`, disabled: busy, onClick: () => ignoreOne(x.userid) }, t('ignore')))))
              : h('p', { className: 'ar-wc-off', style: { marginTop: 4 } }, t('syncPendingNone')),
            departed.length
              ? h('p', { className: 'ar-wc-off', style: { marginTop: 12 } }, tf('departed', { n: departed.length })) : null)) : null)
    }

    return {
      inject: ['locale'],
      apply(ctx) {
        const t = ai.bindLocale(ctx, NS, { en, zh })
        ctx.inject(['aipaddleOrg'], (scope) => {
          scope.effect(() => scope.aipaddleOrg.subpages.register({
            id: SUBPAGE_ID,
            label: () => t('label'),
            hint: () => t('hint'),
            roles: ['Admin'],
            render: () => h(WecomPage, { t }),
          }), 'dsh-airover-wecom: subpage')
        })
      },
    }
  },
})

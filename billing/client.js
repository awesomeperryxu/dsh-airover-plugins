// 浏览器半：用量账单 + 模型单价，独立侧栏入口与 main 面板。
// L1 契约（ADR-0012 D-3）：软依赖 dsh-airover-core，缺失时用等价内联实现；
// 未接入 AIPaddle 网关时渲染降级态，不抛错、不影响宿主其他面板。
window.__ModuleLoader__.load({
  id: 'dsh-airover-billing',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'airover-billing'
    const PANEL_ID = 'airover.billing'

    let core = null
    try { core = require('dsh-airover-core') } catch { core = null }

    const zh = {
      panel: '用量账单',
      title: '用量账单',
      subtitle: '按北京时间自然月统计本组织每位成员的模型调用。',
      self: '你本人的模型调用统计。',
      member: '成员', email: '邮箱',
      month: '月份', calls: '调用次数', prompt: '输入', completion: '输出', cached: '缓存命中', total: '合计',
      byModel: '按模型', model: '模型', csv: '导出 CSV', empty: '本月还没有模型调用', error: '账单加载失败',
      amount: '金额（元）', money: '本月金额', prices: '模型单价',
      note: '金额按每次调用当时的单价与汇率快照计算，历史月份不随价目变动（单价最近抓取于 {at}）。',
      noteStale: '价目上次抓取失败；金额仍按各次调用冻结的单价计算（最近一次成功抓取 {at}）。',
      unpriced: '未定价：{models}（调用当时还没有价目，只计 tokens）',
      nonToken: '非 Token 用量', nonTokenNote: '演练回执与媒体用量按各自单位单独计量，不折算成 Token 或金额。',
      training: '演练/教师运行', trainingSub: '回执 Token {n}',
      'unit.char': '字符', 'unit.audio_second': '音频秒', 'unit.video_second': '视频秒', 'unit.image': '图片张数',
      'price.title': '模型单价', 'price.subtitle': '单价从公开价目表自动抓取（美元 / 百万 token，按汇率折成人民币）。手工改过的模型不再被自动覆盖。',
      'price.in': '输入（元 / 百万 token）', 'price.out': '输出（元 / 百万 token）', 'price.source': '来源', 'price.updated': '更新时间',
      'price.manual': '手动', 'price.auto': '自动', 'price.refresh': '刷新价目', 'price.refreshing': '正在抓取…',
      'price.save': '保存', 'price.reset': '恢复自动', 'price.notPriced': '未定价', 'price.none': '还没有用到的模型', 'price.error': '单价加载失败',
      'price.note': '共 {n} 个模型有价；未匹配的只计 tokens。',
      'price.stale': '价目上次抓取失败，当前仍是上次成功的价目（{at}）。',
      down: '未接入 AIPaddle', downBody: '当前工作台没有连接 AIPaddle 网关，账单与单价不可用。',
      downHint: '在企业内使用时请联系管理员检查网关；社区自装环境可忽略本面板。',
      close: '收起',
    }
    const en = {
      panel: 'Usage',
      title: 'Usage',
      subtitle: 'Model calls per member, by calendar month (China time).',
      self: 'Your own model calls.',
      member: 'Member', email: 'Email',
      month: 'Month', calls: 'Calls', prompt: 'Input', completion: 'Output', cached: 'Cached', total: 'Total',      byModel: 'By model', model: 'Model', csv: 'Export CSV', empty: 'No model calls this month', error: 'Could not load usage',
      amount: 'Amount (CNY)', money: 'Month total', prices: 'Model prices',
      note: 'Amounts use the price and FX snapshot taken when each call was made, so past months do not change when the catalog updates (catalog last fetched {at}).',
      noteStale: 'The last price fetch failed; amounts still use each call\'s frozen snapshot (last successful fetch {at}).',
      unpriced: 'Unpriced: {models} (no catalog price when called; tokens only)',
      nonToken: 'Non-token usage', nonTokenNote: 'Training receipts and media usage are metered in their own units and are not converted to tokens or money.',
      training: 'Drills / teacher runs', trainingSub: 'Receipt tokens {n}',
      'unit.char': 'Characters', 'unit.audio_second': 'Audio seconds', 'unit.video_second': 'Video seconds', 'unit.image': 'Images',
      'price.title': 'Model prices', 'price.subtitle': 'Prices are fetched from a public catalog (USD per million tokens) and converted to CNY. Models you edit by hand are no longer overwritten automatically.',
      'price.in': 'Input (CNY / M tokens)', 'price.out': 'Output (CNY / M tokens)', 'price.source': 'Source', 'price.updated': 'Updated',
      'price.manual': 'Manual', 'price.auto': 'Auto', 'price.refresh': 'Refresh prices', 'price.refreshing': 'Fetching…',
      'price.save': 'Save', 'price.reset': 'Back to auto', 'price.notPriced': 'Unpriced', 'price.none': 'No models in use yet', 'price.error': 'Could not load prices',
      'price.note': 'Priced models: {n}. Unmatched models count tokens only.',
      'price.stale': 'The last price fetch failed; the catalog from the last successful fetch ({at}) is still in use.',
      down: 'AIPaddle not connected', downBody: 'This workbench is not connected to an AIPaddle gateway, so usage and prices are unavailable.',
      downHint: 'Inside an organization, ask an administrator to check the gateway. Standalone installs can ignore this panel.',
      close: 'Close',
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
      const fmtTokens = n => n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : String(n)
      const fmtMoney = n => n === null || n === undefined ? '—' : `¥${n > 0 && n < 0.01 ? n.toFixed(4) : n.toFixed(2)}`
      const fmtAt = iso => iso ? new Date(iso).toLocaleString() : '—'
      function recentMonths() {
        const now = new Date(Date.now() + 8 * 3600e3)
        return Array.from({ length: 6 }, (_, i) =>
          new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1)).toISOString().slice(0, 7))
      }
      let mePromise
      const readIdentity = () => mePromise ??= fetch('/aipaddle/org/me', { cache: 'no-store' })
        .then(r => (r.ok && (r.headers.get('content-type') ?? '').includes('application/json') ? r.json() : null))
        .catch(() => { mePromise = undefined; return null })
      function bindLocale(ctx, ns, dicts) {
        ctx.effect(() => ctx.locale.register(ns, dicts), `${ns}: dictionaries`)
        return ctx.locale.bind(ns)
      }
      return { AiroverUnavailable, api, readIdentity, fmtTokens, fmtMoney, fmtAt, recentMonths, bindLocale }
    })()

    const ai = core ?? fallback
    const { fmtTokens, fmtMoney, fmtAt } = ai

    const isDown = e => e?.code === 'AIROVER_UNAVAILABLE' || e?.name === 'AiroverUnavailable'

    const STYLES = `
.ar-b-page { height: 100%; overflow: auto; padding: 32px 28px 64px; color: var(--dsw-alias-label-primary); font-size: 13px; }
.ar-b-inner { max-width: 1080px; margin: 0 auto; }
.ar-b-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; }
.ar-b-head h1 { margin: 0; font-size: 20px; font-weight: 500; }
.ar-b-head p { margin: 6px 0 0; color: var(--dsw-alias-label-secondary); }
.ar-b-bar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.ar-b-bar select, .ar-b-bar a { padding: 5px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; text-decoration: none; }
.ar-b-btn { padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.ar-b-primary { padding: 5px 12px; border-radius: 8px; border: 0; background: var(--dsw-alias-button-primary-fill, #0071df); color: #fff; font: inherit; cursor: pointer; }
.ar-b-btn[disabled], .ar-b-primary[disabled] { opacity: .55; cursor: default; }
.ar-b-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 20px; }
@media (max-width: 720px) { .ar-b-tiles { grid-template-columns: repeat(2, 1fr); } }
.ar-b-tile { padding: 12px 14px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.ar-b-tile b { display: block; font-size: 20px; font-weight: 500; margin-top: 2px; font-variant-numeric: tabular-nums; }
.ar-b-tile span { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.ar-b-num { text-align: right; font-variant-numeric: tabular-nums; }
.ar-b-table { width: 100%; border-collapse: collapse; }
.ar-b-table th { text-align: left; font-weight: 400; color: var(--dsw-alias-label-secondary); padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.ar-b-table td { padding: 10px 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); vertical-align: middle; }
.ar-b-table input { padding: 4px 6px; border-radius: 6px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.ar-b-off { color: var(--dsw-alias-label-secondary); }
.ar-b-msg { margin-top: 12px; font-size: 12px; color: #ef4444; }
.ar-b-h3 { margin: 24px 0 8px; font-size: 14px; font-weight: 500; }
.ar-b-mon { font-family: ui-monospace, monospace; }
.ar-b-down { max-width: 460px; margin: 72px auto; padding: 28px; border-radius: 16px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); text-align: center; }
.ar-b-down h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
.ar-b-down p { margin: 0 0 6px; color: var(--dsw-alias-label-secondary); line-height: 1.6; }
`

    function Prices(props) {
      const { t, role } = props
      const [data, setData] = React.useState(null)
      const [draft, setDraft] = React.useState({})
      const [msg, setMsg] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const canEdit = role === 'Admin'
      const load = React.useCallback(() => ai.api('GET', '/__aipaddle/api/org/prices').then(d => {
        setData(d)
        setDraft(Object.fromEntries(d.prices.map(p => [p.model, { input: p.input === null ? '' : String(p.input), output: p.output === null ? '' : String(p.output) }])))
      }).catch(e => setMsg({ kind: 'error', text: `${t('price.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      const run = fn => { setBusy(true); setMsg(null); fn().then(() => load()).catch(e => setMsg({ text: e.message })).finally(() => setBusy(false)) }
      const save = model => run(() => ai.api('POST', '/__aipaddle/api/org/prices', {
        model,
        input: draft[model]?.input === '' ? null : Number(draft[model]?.input),
        output: draft[model]?.output === '' ? null : Number(draft[model]?.output),
      }))
      const reset = model => run(() => ai.api('DELETE', `/__aipaddle/api/org/prices/${encodeURIComponent(model)}`))
      const refresh = () => run(() => ai.api('POST', '/__aipaddle/api/org/prices/refresh'))
      const set = (model, k, v) => setDraft({ ...draft, [model]: { ...(draft[model] ?? {}), [k]: v } })
      return h('section', { 'data-testid': 'airover-prices' },
        h('div', { className: 'ar-b-head' },
          h('div', null, h('h2', { className: 'ar-b-h3', style: { margin: '24px 0 4px' } }, t('price.title')), h('p', { className: 'ar-b-off' }, t('price.subtitle'))),
          canEdit ? h('div', { className: 'ar-b-bar' },
            h('button', { type: 'button', className: 'ar-b-primary', disabled: busy, 'data-testid': 'aipaddle-prices-refresh', onClick: refresh }, busy ? t('price.refreshing') : t('price.refresh'))) : null),
        msg ? h('p', { className: 'ar-b-msg', role: 'alert' }, msg.text) : null,
        data ? h('p', { className: 'ar-b-off' },
          t('price.note').replace('{n}', data.prices.filter(p => p.input !== null || p.output !== null).length),
          ' ',
          data.ok ? `${t('price.updated')} ${fmtAt(data.fetchedAt)}（1 USD ≈ ${data.usdCny} CNY）` : `${t('price.stale').replace('{at}', fmtAt(data.fetchedAt))}${data.detail ? `：${data.detail}` : ''}`) : null,
        h('table', { className: 'ar-b-table' },
          h('thead', null, h('tr', null,
            h('th', null, t('model')), h('th', { className: 'ar-b-num' }, t('price.in')), h('th', { className: 'ar-b-num' }, t('price.out')),
            h('th', null, t('price.source')), h('th', null, t('price.updated')), canEdit ? h('th', null, '') : null)),
          h('tbody', null, (data?.prices ?? []).map(p => h('tr', { key: p.model, 'data-testid': `price-row-${p.model}` },
            h('td', { className: 'ar-b-mon' }, p.model),
            h('td', { className: 'ar-b-num' }, canEdit
              ? h('input', { className: 'ar-b-num', style: { width: 96 }, inputMode: 'decimal', 'aria-label': `${p.model} ${t('price.in')}`, value: draft[p.model]?.input ?? '', onChange: e => set(p.model, 'input', e.target.value) })
              : (p.input === null ? '—' : p.input)),
            h('td', { className: 'ar-b-num' }, canEdit
              ? h('input', { className: 'ar-b-num', style: { width: 96 }, inputMode: 'decimal', 'aria-label': `${p.model} ${t('price.out')}`, value: draft[p.model]?.output ?? '', onChange: e => set(p.model, 'output', e.target.value) })
              : (p.output === null ? '—' : p.output)),
            h('td', { className: 'ar-b-off' }, p.manual ? t('price.manual') : p.catalogKey ? `${t('price.auto')} · ${p.catalogKey}` : t('price.notPriced')),
            h('td', { className: 'ar-b-off' }, fmtAt(p.updatedAt)),
            canEdit ? h('td', null, h('div', { className: 'ar-b-bar' },
              h('button', { type: 'button', className: 'ar-b-btn', disabled: busy, onClick: () => save(p.model) }, t('price.save')),
              p.manual ? h('button', { type: 'button', className: 'ar-b-btn', disabled: busy, onClick: () => reset(p.model) }, t('price.reset')) : null)) : null)))),
        data && data.prices.length === 0 ? h('p', { className: 'ar-b-off', style: { marginTop: 16 } }, t('price.none')) : null)
    }

    function BillingPage(props) {
      const { t } = props
      const months = ai.recentMonths()
      const [month, setMonth] = React.useState(months[0])
      const [data, setData] = React.useState(null)
      const [extra, setExtra] = React.useState(null)
      const [err, setErr] = React.useState(null)
      const [down, setDown] = React.useState(null)
      const [role, setRole] = React.useState(null)
      const [showPrices, setShowPrices] = React.useState(false)
      React.useEffect(() => { ai.readIdentity().then(me => setRole(me ? me.role : null)) }, [])
      React.useEffect(() => {
        let live = true
        setData(null); setExtra(null); setErr(null); setDown(null)
        ai.api('GET', `/__aipaddle/api/org/usage?month=${month}`).then(d => { if (live) setData(d) }).catch(e => {
          if (!live) return
          if (isDown(e)) setDown(e.message)
          else setErr(`${t('error')}：${e.message}`)
        })
        // 非 Token 用量是独立月报，失败不影响 Token 账单展示
        ai.api('GET', `/__aipaddle/api/org/usage/summary?month=${month}`).then(d => { if (live) setExtra(d) }).catch(() => {})
        return () => { live = false }
      }, [month])
      if (down) {
        return h('div', { className: 'ar-b-page', 'data-testid': 'airover-billing' },
          h('style', null, STYLES),
          h('div', { className: 'ar-b-down' },
            h('h2', null, t('down')),
            h('p', null, t('downBody')),
            h('p', null, t('downHint'))))
      }
      const tot = data?.totals
      const canManage = role === 'Admin' || role === 'Auditor'
      const tile = (label, v, sub) => h('div', { className: 'ar-b-tile' },
        h('span', null, label), h('b', null, v), sub ? h('span', null, sub) : null)
      const money = data?.money
      const note = money && money.fetchedAt
        ? t(money.ok ? 'note' : 'noteStale').replace('{at}', fmtAt(money.fetchedAt))
        : null
      return h('div', { className: 'ar-b-page', 'data-testid': 'airover-billing' },
        h('style', null, STYLES),
        h('div', { className: 'ar-b-inner' },
          h('div', { className: 'ar-b-head' },
            h('div', null, h('h1', null, t('title')), h('p', null, data?.scope === 'self' ? t('self') : t('subtitle'))),
            h('div', { className: 'ar-b-bar' },
              h('select', { value: month, 'aria-label': t('month'), onChange: e => setMonth(e.target.value) }, months.map(m => h('option', { key: m, value: m }, m))),
              data?.scope === 'org' ? h('a', { href: `/__aipaddle/api/org/usage?month=${month}&format=csv`, download: true, 'data-testid': 'aipaddle-usage-csv' }, t('csv')) : null,
              canManage ? h('button', { type: 'button', className: 'ar-b-btn', 'data-testid': 'aipaddle-prices-button', onClick: () => setShowPrices(v => !v) }, t('prices')) : null)),
          err ? h('p', { className: 'ar-b-msg', role: 'alert' }, err) : null,
          tot ? h('div', { className: 'ar-b-tiles', 'data-testid': 'airover-billing-kpis' },
            tile(t('money'), fmtMoney(tot.amount)),
            tile(t('total'), fmtTokens(tot.prompt + tot.completion)),
            tile(t('calls'), tot.calls),
            tile(t('prompt'), fmtTokens(tot.prompt)),
            tile(t('completion'), fmtTokens(tot.completion))) : null,
          data ? h('table', { className: 'ar-b-table', 'data-testid': 'airover-billing-table' },
            h('thead', null, h('tr', null,
              h('th', null, t('member')), h('th', null, t('email')),
              ['calls', 'prompt', 'completion', 'cached', 'total'].map(k => h('th', { key: k, className: 'ar-b-num' }, t(k))),
              h('th', { className: 'ar-b-num' }, t('amount')))),
            h('tbody', null, data.members.map(m => h('tr', { key: m.id, 'data-testid': `usage-row-${m.email}` },
              h('td', null, m.name), h('td', { className: 'ar-b-off' }, m.email),
              h('td', { className: 'ar-b-num' }, m.calls), h('td', { className: 'ar-b-num' }, fmtTokens(m.prompt)),
              h('td', { className: 'ar-b-num' }, fmtTokens(m.completion)), h('td', { className: 'ar-b-num ar-b-off' }, fmtTokens(m.cached)),
              h('td', { className: 'ar-b-num' }, fmtTokens(m.prompt + m.completion)),
              h('td', { className: 'ar-b-num', 'data-testid': `usage-amount-${m.email}` }, fmtMoney(m.amount)))))) : null,
          data && data.models.length ? h(React.Fragment, null,
            h('h3', { className: 'ar-b-h3' }, t('byModel')),
            h('table', { className: 'ar-b-table' },
              h('thead', null, h('tr', null, h('th', null, t('model')), ['calls', 'prompt', 'completion'].map(k => h('th', { key: k, className: 'ar-b-num' }, t(k))), h('th', { className: 'ar-b-num' }, t('amount')))),
              h('tbody', null, data.models.map(m => h('tr', { key: m.model },
                h('td', { className: 'ar-b-mon' }, m.model), h('td', { className: 'ar-b-num' }, m.calls),
                h('td', { className: 'ar-b-num' }, fmtTokens(m.prompt)), h('td', { className: 'ar-b-num' }, fmtTokens(m.completion)),
                h('td', { className: 'ar-b-num ar-b-off' }, m.priced ? fmtMoney(m.amount) : t('price.notPriced'))))))) : null,
          note ? h('p', { className: 'ar-b-off', style: { marginTop: 12 } }, note) : null,
          money && money.unpriced.length ? h('p', { className: 'ar-b-off' }, t('unpriced').replace('{models}', money.unpriced.join('、'))) : null,
          extra ? h('div', { style: { marginTop: 24 }, 'data-testid': 'airover-billing-nontoken' },
            h('h3', { className: 'ar-b-h3', style: { marginTop: 0 } }, t('nonToken')),
            h('p', { className: 'ar-b-off', style: { margin: '0 0 12px' } }, t('nonTokenNote')),
            h('div', { className: 'ar-b-tiles' },
              tile(t('training'), extra.training.runs, t('trainingSub').replace('{n}', fmtTokens(extra.training.tokens))),
              ['char', 'audio_second', 'video_second', 'image'].map(u =>
                React.cloneElement(tile(t(`unit.${u}`), extra.media.totals?.[u] ?? 0), { key: u })))) : null,
          data && tot && tot.calls === 0
            ? h('p', { className: 'ar-b-off', style: { marginTop: 16 } }, t('empty'))
            : null,
          showPrices ? h(Prices, { t, role }) : null))
    }

    function BillingIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M3 14V2.5h10V14l-2.5-1.5L8 14l-2.5-1.5L3 14Zm2.5-9h5M5.5 7.5h5M5.5 10h3', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const t = ai.bindLocale(ctx, NS, { en, zh })
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: PANEL_ID, order: 320, locale: NS, label: () => t('panel'),
        }, BillingIcon))
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: PANEL_ID, locale: NS, inject: () => ({ t }),
        }, BillingPage))
      },
    }
  },
})

// 浏览器半（ADR-0012 D-4）：公开的 AIPaddle 适配 SDK。
// 其他 airover 包以 `require('dsh-airover-core')` 取用（软依赖，缺失时各包自行降级）。
window.__ModuleLoader__.load({
  id: 'dsh-airover-core',
  factory(require) {
    const React = require('react')

    const ME_PATH = '/aipaddle/org/me'

    class AiroverUnavailable extends Error {
      constructor(message = '未接入 AIPaddle') {
        super(message)
        this.name = 'AiroverUnavailable'
        this.code = 'AIROVER_UNAVAILABLE'
      }
    }

    /** 同源调用网关代理；非 JSON 响应（社区自装时命中宿主的 index.html）视为未接入。 */
    async function api(method, path, body) {
      let r
      try {
        r = await fetch(path, {
          method, cache: 'no-store',
          headers: body ? { 'content-type': 'application/json', 'x-aipaddle-csrf': '1' } : { 'x-aipaddle-csrf': '1' },
          body: body ? JSON.stringify(body) : undefined,
        })
      } catch (e) {
        throw new AiroverUnavailable(`网络不可达：${e.message}`)
      }
      const type = r.headers.get('content-type') ?? ''
      if (!type.includes('application/json')) throw new AiroverUnavailable(`网关未接入（HTTP ${r.status}）`)
      const data = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(data.error || String(r.status))
      return data
    }

    let mePromise
    function readIdentity() {
      return mePromise ??= fetch(ME_PATH, { cache: 'no-store' })
        .then(r => (r.ok && (r.headers.get('content-type') ?? '').includes('application/json') ? r.json() : null))
        .catch(() => { mePromise = undefined; return null })
    }

    function useIdentity() {
      const [state, setState] = React.useState({ kind: 'loading' })
      React.useEffect(() => {
        let live = true
        readIdentity().then(me => {
          if (live) setState(me ? { kind: 'ok', me } : { kind: 'error' })
        })
        return () => { live = false }
      }, [])
      return state
    }

    /** 各包自带字典，经 DSH locale 服务注册后拿到绑定 t。 */
    function bindLocale(ctx, ns, dicts) {
      ctx.effect(() => ctx.locale.register(ns, dicts), `${ns}: dictionaries`)
      return ctx.locale.bind(ns)
    }

    const fmtTokens = n => n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : String(n)
    /** 金额小到看不见时多给两位小数，免得一屏都是 ¥0.00 */
    const fmtMoney = n => n === null || n === undefined ? '—' : `¥${n > 0 && n < 0.01 ? n.toFixed(4) : n.toFixed(2)}`
    const fmtAt = iso => iso ? new Date(iso).toLocaleString() : '—'

    /** 最近 6 个月（北京时间自然月） */
    function recentMonths() {
      const now = new Date(Date.now() + 8 * 3600e3)
      return Array.from({ length: 6 }, (_, i) =>
        new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1)).toISOString().slice(0, 7))
    }

    return {
      AiroverUnavailable, api, readIdentity, useIdentity, bindLocale,
      fmtTokens, fmtMoney, fmtAt, recentMonths,
      inject: [],
      apply() {},
    }
  },
})

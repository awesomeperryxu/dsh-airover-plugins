// 浏览器半（ADR-0014）：组织模型服务页，作为组织管理中心子页注册（id `model`）。
// 自 org-settings 抽出；只做网关既有 /__aipaddle/api/model* 的界面，未装 org-settings 时子页永不出现。
window.__ModuleLoader__.load({
  id: 'dsh-airover-finops',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'airover-finops'
    const SUBPAGE_ID = 'model'

    let core = null
    try { core = require('dsh-airover-core') } catch { core = null }

    const zh = {
      label: '模型服务',
      hint: '自有模型端点与参数',
      title: '组织模型',
      subtitle: '组织使用自己的模型服务（OpenAI 兼容接口）。API Key 加密保存，成员和智能体都拿不到。改动立即对所有成员生效。',
      readonly: '组织模型由管理员统一配置。',
      current: '当前模型',
      'source.org': '组织自配',
      'source.platform': '平台默认模型',
      'source.none': '未配置',
      none: '组织还没有配置模型，智能体暂时无法对话。请管理员填写下面的信息。',
      noneMember: '组织还没有配置模型，请联系管理员。',
      baseUrl: 'API 地址（如 https://api.deepseek.com/v1）',
      modelId: '模型名（如 deepseek-chat）',
      apiKey: 'API Key',
      apiKeyKeep: '已设置，留空则不修改',
      context: '上下文长度（token）',
      maxTokens: '最大输出（token）',
      test: '测试连接',
      testing: '正在测试…',
      save: '保存',
      saving: '正在保存…',
      saved: '已保存',
      clear: '删除组织模型',
      confirmClear: '确定删除组织模型？删除后智能体将无法对话，直到重新配置。',
      updated: '最近修改',
      error: '模型设置加载失败',
      down: '未接入 AIPaddle',
      downBody: '当前工作台没有连接 AIPaddle 网关，无法配置组织模型。',
    }
    const en = {
      label: 'Model service',
      hint: 'Custom model endpoint and limits',
      title: 'Organization model',
      subtitle: 'Your organization uses its own model service (OpenAI-compatible API). The API key is stored encrypted and never reaches members or the agent. Changes apply to everyone immediately.',
      readonly: 'Admins configure the organization model.',
      current: 'Current model',
      'source.org': 'Organization',
      'source.platform': 'Platform default',
      'source.none': 'Not configured',
      none: 'No model is configured yet, so the agent cannot chat. Fill in the details below.',
      noneMember: 'No model is configured yet. Ask an admin to set one up.',
      baseUrl: 'API URL (e.g. https://api.deepseek.com/v1)',
      modelId: 'Model name (e.g. deepseek-chat)',
      apiKey: 'API key',
      apiKeyKeep: 'Set. Leave empty to keep it',
      context: 'Context window (tokens)',
      maxTokens: 'Max output (tokens)',
      test: 'Test connection',
      testing: 'Testing…',
      save: 'Save',
      saving: 'Saving…',
      saved: 'Saved',
      clear: 'Remove organization model',
      confirmClear: 'Remove the organization model? The agent cannot chat until a model is configured again.',
      updated: 'Last changed',
      error: 'Could not load model settings',
      down: 'AIPaddle not connected',
      downBody: 'This workbench is not connected to an AIPaddle gateway, so the organization model cannot be configured.',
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
.ar-fo { font-size: 13px; color: var(--dsw-alias-label-primary); }
.ar-fo-sub { margin: 0 0 14px; color: var(--dsw-alias-label-secondary); line-height: 1.6; }
.ar-fo-msg { margin: 0 0 10px; font-size: 12px; }
.ar-fo-msg[data-kind="error"] { color: #ef4444; }
.ar-fo-msg[data-kind="info"] { color: var(--dsw-alias-label-secondary); }
.ar-fo-card { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; padding: 10px 14px; margin-bottom: 14px;
  border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); border-radius: 10px; font-size: 12px; }
.ar-fo-k { color: var(--dsw-alias-label-secondary); }
.ar-fo-off { font-size: 12px; color: var(--dsw-alias-label-secondary); margin: 0; line-height: 1.6; }
.ar-fo-form { display: grid; gap: 10px; }
.ar-fo-field { display: grid; gap: 4px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.ar-fo-field input { padding: 6px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.ar-fo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.ar-fo-bar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 4px; }
.ar-fo-btn { padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.ar-fo-primary { padding: 5px 12px; border-radius: 8px; border: 0; background: var(--dsw-alias-button-primary-fill, #0071df); color: #fff; font: inherit; cursor: pointer; }
.ar-fo-down { max-width: 460px; margin: 48px auto; padding: 28px; border-radius: 16px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); text-align: center; }
.ar-fo-down h2 { margin: 0 0 8px; font-size: 16px; font-weight: 500; }
.ar-fo-down p { margin: 0; color: var(--dsw-alias-label-secondary); line-height: 1.6; }
`

    function ModelPage(props) {
      const { t } = props
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [down, setDown] = React.useState(null)
      const [confirming, setConfirming] = React.useState(false)
      const load = React.useCallback(() => ai.api('GET', '/__aipaddle/api/model').then(d => {
        setDown(null)
        setData(d)
        setForm({ baseUrl: d.baseUrl ?? 'https://', modelId: d.modelId && d.source === 'org' ? d.modelId : '', apiKey: '', contextWindow: d.contextWindow ?? 65536, maxTokens: d.maxTokens ?? 8192 })
      }).catch(e => { if (isDown(e)) setDown(e.message); else setMsg({ kind: 'error', text: `${t('error')}：${e.message}` }) }), [])
      React.useEffect(() => { load() }, [load])

      if (down) {
        return h('div', { className: 'ar-fo', 'data-testid': 'aipaddle-finops-model' },
          h('style', null, STYLES),
          h('div', { className: 'ar-fo-down' }, h('h2', null, t('down')), h('p', null, t('downBody'))))
      }

      const payload = () => ({ baseUrl: form.baseUrl, modelId: form.modelId, contextWindow: Number(form.contextWindow), maxTokens: Number(form.maxTokens), ...(form.apiKey ? { apiKey: form.apiKey } : {}) })
      const save = e => {
        e.preventDefault()
        setMsg({ kind: 'info', text: t('saving') })
        ai.api('PUT', '/__aipaddle/api/model', payload()).then(() => { setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const test = () => {
        setMsg({ kind: 'info', text: t('testing') })
        ai.api('POST', '/__aipaddle/api/model/test', payload()).then(r => setMsg({ kind: r.ok ? 'info' : 'error', text: r.message })).catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const clear = () => ai.api('DELETE', '/__aipaddle/api/model').then(() => { setConfirming(false); setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(err => setMsg({ kind: 'error', text: err.message }))
      const manage = data?.canManage
      const field = (key, label, extra = {}) => h('label', { className: 'ar-fo-field' }, h('span', null, label),
        h('input', { id: `apd-mdl-${key}`, value: form[key], onChange: e => setForm({ ...form, [key]: e.target.value }), ...extra }))

      return h('div', { className: 'ar-fo', 'data-testid': 'aipaddle-finops-model' },
        h('style', null, STYLES),
        h('p', { className: 'ar-fo-sub' }, data && !manage ? t('readonly') : t('subtitle')),
        msg ? h('p', { className: 'ar-fo-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status', 'data-testid': 'aipaddle-model-msg' }, msg.text) : null,
        data ? h('div', { className: 'ar-fo-card', 'data-testid': 'aipaddle-model-status' },
          h('span', { className: 'ar-fo-k' }, t('current')),
          h('span', null, data.source === 'org' ? `${data.modelId}（${t('source.org')}）` : t(`source.${data.source}`)),
          manage && data.updatedAt ? h('span', { className: 'ar-fo-k' }, t('updated')) : null,
          manage && data.updatedAt ? h('span', null, `${new Date(data.updatedAt).toLocaleString()} · ${data.updatedBy ?? ''}`) : null) : null,
        data && data.source === 'none' ? h('p', { className: 'ar-fo-off', style: { marginBottom: 12 } }, t(manage ? 'none' : 'noneMember')) : null,
        manage && form ? h('form', { className: 'ar-fo-form', onSubmit: save, 'data-testid': 'aipaddle-model-form', autoComplete: 'off' },
          field('baseUrl', t('baseUrl'), { required: true, type: 'url' }),
          field('modelId', t('modelId'), { required: true }),
          field('apiKey', t('apiKey'), { type: 'password', placeholder: data.hasKey ? t('apiKeyKeep') : '', autoComplete: 'new-password' }),
          h('div', { className: 'ar-fo-grid' },
            field('contextWindow', t('context'), { type: 'number', min: 4096 }),
            field('maxTokens', t('maxTokens'), { type: 'number', min: 256 })),
          h('div', { className: 'ar-fo-bar' },
            h('button', { type: 'submit', className: 'ar-fo-primary', 'data-testid': 'aipaddle-model-save' }, t('save')),
            h('button', { type: 'button', className: 'ar-fo-btn', 'data-testid': 'aipaddle-model-test', onClick: test }, t('test')),
            data.source === 'org' ? (confirming
              ? h('button', { type: 'button', className: 'ar-fo-btn', onClick: clear }, t('confirmClear'))
              : h('button', { type: 'button', className: 'ar-fo-btn', onClick: () => setConfirming(true) }, t('clear'))) : null)) : null)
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
            render: () => h(ModelPage, { t }),
          }), 'dsh-airover-finops: subpage')
        })
      },
    }
  },
})

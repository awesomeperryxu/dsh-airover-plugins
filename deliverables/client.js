// 浏览器半：向组织管理中心注册「会话交付物」子页，读取当前成员工作区文件。
// 列表与下载都绑当前成员：身份失效 503、文件被删 404、权限收回 403 都显式展示，不读旧缓存。
window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/deliverables',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'aipaddle-deliverables'

    const zh = {
      title: '会话交付物',
      subtitle: '当前成员工作区里的文件。只读：预览或下载，不会改动原文件。',
      member: '当前成员：{name}（{role}）',
      refresh: '刷新',
      loading: '正在读取文件…',
      empty: '工作区里还没有文件。让智能体生成内容后再回来看看。',
      error: '读取文件列表失败：{msg}',
      'error.identity_unavailable': '身份已失效，请重新登录后再试。',
      truncated: '只显示最近 {n} 个文件。',
      'col.path': '文件', 'col.size': '大小', 'col.time': '修改时间', 'col.action': '操作',
      preview: '预览', download: '下载', close: '关闭',
      'invalid.badge': '不可读',
      'invalid.not_found': '文件已被删除。',
      'invalid.permission_denied': '权限已收回，无法读取。',
      'invalid.identity_unavailable': '身份已失效。',
      'invalid.error': '读取失败。',
      'preview.loading': '正在读取…',
      'preview.error': '读不到这个文件：{msg}',
      'preview.binary': '这种格式不支持在线预览，请下载后查看。',
      'preview.title': '预览：{path}',
    }
    const en = {
      title: 'Session deliverables',
      subtitle: 'Files in your workspace. Read-only: preview or download without touching the originals.',
      member: 'Signed in as {name} ({role})',
      refresh: 'Refresh',
      loading: 'Loading files…',
      empty: 'No files yet. Ask the agent to produce something and come back.',
      error: 'Failed to load files: {msg}',
      'error.identity_unavailable': 'Your session has expired. Sign in again.',
      truncated: 'Showing the {n} most recent files.',
      'col.path': 'File', 'col.size': 'Size', 'col.time': 'Modified', 'col.action': 'Actions',
      preview: 'Preview', download: 'Download', close: 'Close',
      'invalid.badge': 'Unreadable',
      'invalid.not_found': 'This file was deleted.',
      'invalid.permission_denied': 'Access was revoked.',
      'invalid.identity_unavailable': 'Your session is no longer valid.',
      'invalid.error': 'Cannot read this file.',
      'preview.loading': 'Loading…',
      'preview.error': 'Cannot read this file: {msg}',
      'preview.binary': 'This format cannot be previewed; download it instead.',
      'preview.title': 'Preview: {path}',
    }

    const STYLES = `
.apd-d-wrap { font-size: 13px; color: var(--dsw-alias-label-primary); }
.apd-d-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.apd-d-bar p { margin: 0; color: var(--dsw-alias-label-secondary); flex: 1; }
.apd-d-who { margin: -4px 0 12px; color: var(--dsw-alias-label-secondary); }
.apd-d-btn { padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.apd-d-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-d-btn[disabled] { opacity: .45; cursor: not-allowed; }
.apd-d-table { width: 100%; border-collapse: collapse; }
.apd-d-table th { text-align: left; font-weight: 400; color: var(--dsw-alias-label-secondary); padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-d-table td { padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); vertical-align: middle; }
.apd-d-path { overflow-wrap: anywhere; }
.apd-d-acts { display: flex; gap: 8px; white-space: nowrap; }
.apd-d-off { color: var(--dsw-alias-label-secondary); }
.apd-d-bad { display: inline-block; margin-left: 8px; padding: 1px 6px; border-radius: 6px; font-size: 11px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); color: var(--dsw-alias-label-secondary); }
.apd-d-pv { margin-top: 16px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); border-radius: 10px; overflow: hidden; }
.apd-d-pv-head { display: flex; justify-content: space-between; gap: 12px; padding: 8px 12px; background: var(--dsw-alias-bg-elevated, rgba(127,127,127,.08)); }
.apd-d-pv pre { margin: 0; max-height: 320px; overflow: auto; padding: 12px; font-size: 12px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.apd-d-pv img { display: block; max-width: 100%; max-height: 360px; margin: 12px auto; }
.apd-d-pv-body { padding: 12px; }
`

    const fmtSize = n => n >= 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : n >= 1024 ? `${(n / 1024).toFixed(1)} KB` : `${n} B`
    const fmtTime = iso => { try { return new Date(iso).toLocaleString() } catch { return iso } }
    const fill = (tpl, vars) => Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), tpl)

    const invalidKey = code => ['not_found', 'permission_denied', 'identity_unavailable'].includes(code) ? `invalid.${code}` : 'invalid.error'
    const reasonOf = (code, status) => code === 'identity_unavailable' ? 'identity_unavailable'
      : (code === 'permission_denied' || status === 403) ? 'permission_denied'
        : (code === 'not_found' || status === 404) ? 'not_found'
          : status === 503 ? 'identity_unavailable' : 'error'
    const viewStateOf = s => s.kind === 'loading' ? 'loading' : s.kind === 'error' ? 'error' : (s.files || []).length === 0 ? 'empty' : 'list'
    const rowStateOf = (f, invalid) => invalid || f.readable === false ? 'invalid' : 'ok'

    const readError = r => r.json().catch(() => ({})).then(b => Promise.reject(Object.assign(new Error(b.error || String(r.status)), { code: b.error, status: r.status })))

    function PreviewBox(props) {
      const { t, file, onClose, onInvalid } = props
      const [state, setState] = React.useState({ kind: file.kind === 'text' ? 'loading' : 'binary' })
      React.useEffect(() => {
        if (file.kind !== 'text') return
        let live = true
        const url = `/aipaddle/deliverables/file?path=${encodeURIComponent(file.path)}`
        fetch(url, { cache: 'no-store' })
          .then(r => r.ok ? r.text() : readError(r))
          .then(text => { if (live) setState({ kind: 'text', text }) })
          .catch(e => {
            if (!live) return
            const code = e && e.code ? e.code : ''
            const status = e && e.status ? e.status : 0
            onInvalid(file.path, reasonOf(code, status))
            setState({ kind: 'error', message: fill(t('preview.error'), { msg: t(invalidKey(reasonOf(code, status))) }) })
          })
        return () => { live = false }
      }, [file.path, file.kind])
      return h('div', { className: 'apd-d-pv', 'data-testid': 'deliverables-preview' },
        h('div', { className: 'apd-d-pv-head' },
          h('span', null, fill(t('preview.title'), { path: file.path })),
          h('button', { type: 'button', className: 'apd-d-btn', onClick: onClose }, t('close'))),
        state.kind === 'loading' ? h('div', { className: 'apd-d-pv-body apd-d-off' }, t('preview.loading'))
          : state.kind === 'error' ? h('div', { className: 'apd-d-pv-body', role: 'alert', 'data-testid': 'deliverables-preview-error' }, state.message)
            : state.kind === 'binary' ? h('div', { className: 'apd-d-pv-body apd-d-off' }, t('preview.binary'))
              : h('pre', { 'data-testid': 'deliverables-preview-text' }, state.text))
    }

    function Page(props) {
      const t = props.t
      const org = props.org
      const [state, setState] = React.useState({ kind: 'loading' })
      const [preview, setPreview] = React.useState(null)
      const [invalid, setInvalid] = React.useState({})
      const [me, setMe] = React.useState(null)
      const markInvalid = React.useCallback((path, reason) => setInvalid(prev => prev[path] ? prev : { ...prev, [path]: reason }), [])
      const load = React.useCallback(() => {
        setState({ kind: 'loading' })
        setPreview(null)
        setInvalid({})
        fetch('/aipaddle/deliverables/list', { cache: 'no-store' })
          .then(r => r.ok ? r.json() : readError(r))
          .then(d => setState({ kind: 'ok', files: d.files ?? [], truncated: Boolean(d.truncated) }))
          .catch(e => {
            const reason = reasonOf(e && e.code, e && e.status)
            setState({ kind: 'error', message: reason === 'identity_unavailable' ? t('error.identity_unavailable') : fill(t('error'), { msg: e.message }) })
          })
      }, [t])
      React.useEffect(load, [load])
      React.useEffect(() => {
        if (!org || !org.me) return
        let live = true
        org.me().then(v => { if (live && v) setMe(v) }).catch(() => {})
        return () => { live = false }
      }, [org])
      const view = viewStateOf(state)
      return h('div', { className: 'apd-d-wrap', 'data-testid': 'deliverables-page', 'data-state': view },
        h('style', null, STYLES),
        h('div', { className: 'apd-d-bar' },
          h('p', null, t('subtitle')),
          h('button', { type: 'button', className: 'apd-d-btn', 'data-testid': 'deliverables-refresh', onClick: load }, t('refresh'))),
        me ? h('p', { className: 'apd-d-who', 'data-testid': 'deliverables-member' }, fill(t('member'), { name: me.name || me.userId, role: me.role || '' })) : null,
        view === 'loading' ? h('p', { className: 'apd-d-off' }, t('loading'))
          : view === 'error' ? h('p', { role: 'alert', 'data-testid': 'deliverables-error' }, state.message)
            : view === 'empty' ? h('p', { className: 'apd-d-off', 'data-testid': 'deliverables-empty' }, t('empty'))
              : h(React.Fragment, null,
                h('table', { className: 'apd-d-table' },
                  h('thead', null, h('tr', null, ['path', 'size', 'time', 'action'].map(k => h('th', { key: k }, t(`col.${k}`))))),
                  h('tbody', null, state.files.map(f => {
                    const kind = /\.(png|jpe?g|gif|webp|bmp)$/i.test(f.path) ? 'image'
                      : /\.(txt|md|markdown|json|csv|tsv|log|ya?ml|xml|ini|toml|js|ts|py|sh|sql|svg)$/i.test(f.path) ? 'text' : 'binary'
                    const bad = invalid[f.path] || (f.readable === false ? 'permission_denied' : '')
                    const row = rowStateOf(f, bad)
                    const href = `/aipaddle/deliverables/file?path=${encodeURIComponent(f.path)}&download=1`
                    return h('tr', { key: f.path, 'data-testid': `deliverable-row-${f.path}`, 'data-state': row },
                      h('td', { className: 'apd-d-path' }, f.path, row === 'invalid' ? h('span', { className: 'apd-d-bad', 'data-testid': `deliverable-invalid-${f.path}` }, t('invalid.badge')) : null),
                      h('td', { className: 'apd-d-off' }, fmtSize(f.size)),
                      h('td', { className: 'apd-d-off' }, fmtTime(f.mtime)),
                      h('td', null, h('div', { className: 'apd-d-acts' },
                        h('button', { type: 'button', className: 'apd-d-btn', disabled: row === 'invalid', title: row === 'invalid' ? t(invalidKey(bad)) : undefined, onClick: () => setPreview({ ...f, kind }) }, t('preview')),
                        row === 'invalid'
                          ? h('span', { className: 'apd-d-btn apd-d-off', 'aria-disabled': 'true', title: t(invalidKey(bad)) }, t('download'))
                          : h('a', { className: 'apd-d-btn', href, download: f.path.split('/').pop() }, t('download')))))
                  }))),
                state.truncated ? h('p', { className: 'apd-d-off', 'data-testid': 'deliverables-truncated' }, fill(t('truncated'), { n: state.files.length })) : null),
        preview ? h(PreviewBox, { t, file: preview, onClose: () => setPreview(null), onInvalid: markInvalid }) : null)
    }

    return {
      __internals: { fill, invalidKey, reasonOf, viewStateOf, rowStateOf },
      inject: ['locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'aipaddle-deliverables: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.inject(['aipaddleOrg'], (scope) => {
          scope.effect(() => scope.aipaddleOrg.subpages.register({
            id: 'deliverables',
            label: () => t('title'),
            hint: () => t('subtitle'),
            render: () => h(Page, { t, org: scope.aipaddleOrg }),
          }), 'aipaddle-deliverables: subpage')
        })
      },
    }
  },
})

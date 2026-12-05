// 浏览器半：向组织管理中心注册「会话交付物」子页，读取当前成员工作区文件。
window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/deliverables',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'aipaddle-deliverables'

    const zh = {
      title: '会话交付物',
      subtitle: '当前成员工作区里的文件。只读：预览或下载，不会改动原文件。',
      refresh: '刷新',
      loading: '正在读取文件…',
      empty: '工作区里还没有文件。让智能体生成内容后再回来看看。',
      error: '读取文件列表失败：{msg}',
      truncated: '只显示最近 {n} 个文件。',
      'col.path': '文件', 'col.size': '大小', 'col.time': '修改时间', 'col.action': '操作',
      preview: '预览', download: '下载', close: '关闭',
      'preview.loading': '正在读取…',
      'preview.error': '读不到这个文件：{msg}',
      'preview.binary': '这种格式不支持在线预览，请下载后查看。',
      'preview.title': '预览：{path}',
    }
    const en = {
      title: 'Session deliverables',
      subtitle: 'Files in your workspace. Read-only: preview or download without touching the originals.',
      refresh: 'Refresh',
      loading: 'Loading files…',
      empty: 'No files yet. Ask the agent to produce something and come back.',
      error: 'Failed to load files: {msg}',
      truncated: 'Showing the {n} most recent files.',
      'col.path': 'File', 'col.size': 'Size', 'col.time': 'Modified', 'col.action': 'Actions',
      preview: 'Preview', download: 'Download', close: 'Close',
      'preview.loading': 'Loading…',
      'preview.error': 'Cannot read this file: {msg}',
      'preview.binary': 'This format cannot be previewed; download it instead.',
      'preview.title': 'Preview: {path}',
    }

    const STYLES = `
.apd-d-wrap { font-size: 13px; color: var(--dsw-alias-label-primary); }
.apd-d-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.apd-d-bar p { margin: 0; color: var(--dsw-alias-label-secondary); flex: 1; }
.apd-d-btn { padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.apd-d-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-d-table { width: 100%; border-collapse: collapse; }
.apd-d-table th { text-align: left; font-weight: 400; color: var(--dsw-alias-label-secondary); padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-d-table td { padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); vertical-align: middle; }
.apd-d-path { overflow-wrap: anywhere; }
.apd-d-acts { display: flex; gap: 8px; white-space: nowrap; }
.apd-d-off { color: var(--dsw-alias-label-secondary); }
.apd-d-pv { margin-top: 16px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); border-radius: 10px; overflow: hidden; }
.apd-d-pv-head { display: flex; justify-content: space-between; gap: 12px; padding: 8px 12px; background: var(--dsw-alias-bg-elevated, rgba(127,127,127,.08)); }
.apd-d-pv pre { margin: 0; max-height: 320px; overflow: auto; padding: 12px; font-size: 12px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.apd-d-pv img { display: block; max-width: 100%; max-height: 360px; margin: 12px auto; }
.apd-d-pv-body { padding: 12px; }
`

    const fmtSize = n => n >= 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : n >= 1024 ? `${(n / 1024).toFixed(1)} KB` : `${n} B`
    const fmtTime = iso => { try { return new Date(iso).toLocaleString() } catch { return iso } }
    const fill = (tpl, vars) => Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), tpl)

    function PreviewBox(props) {
      const { t, file, onClose } = props
      const [state, setState] = React.useState({ kind: file.kind === 'text' ? 'loading' : 'binary' })
      React.useEffect(() => {
        if (file.kind !== 'text') return
        let live = true
        const url = `/aipaddle/deliverables/file?path=${encodeURIComponent(file.path)}`
        fetch(url, { cache: 'no-store' })
          .then(r => r.ok ? r.text() : Promise.reject(new Error(String(r.status))))
          .then(text => { if (live) setState({ kind: 'text', text }) })
          .catch(e => { if (live) setState({ kind: 'error', message: e.message }) })
        return () => { live = false }
      }, [file.path, file.kind])
      return h('div', { className: 'apd-d-pv', 'data-testid': 'deliverables-preview' },
        h('div', { className: 'apd-d-pv-head' },
          h('span', null, fill(t('preview.title'), { path: file.path })),
          h('button', { type: 'button', className: 'apd-d-btn', onClick: onClose }, t('close'))),
        state.kind === 'loading' ? h('div', { className: 'apd-d-pv-body apd-d-off' }, t('preview.loading'))
          : state.kind === 'error' ? h('div', { className: 'apd-d-pv-body', role: 'alert' }, fill(t('preview.error'), { msg: state.message }))
            : state.kind === 'binary' ? h('div', { className: 'apd-d-pv-body apd-d-off' }, t('preview.binary'))
              : h('pre', { 'data-testid': 'deliverables-preview-text' }, state.text))
    }

    function Page(props) {
      const t = props.t
      const [state, setState] = React.useState({ kind: 'loading' })
      const [preview, setPreview] = React.useState(null)
      const load = React.useCallback(() => {
        setState({ kind: 'loading' })
        setPreview(null)
        fetch('/aipaddle/deliverables/list', { cache: 'no-store' })
          .then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status))))
          .then(d => setState({ kind: 'ok', files: d.files ?? [], truncated: Boolean(d.truncated) }))
          .catch(e => setState({ kind: 'error', message: e.message }))
      }, [])
      React.useEffect(load, [load])
      return h('div', { className: 'apd-d-wrap', 'data-testid': 'deliverables-page' },
        h('style', null, STYLES),
        h('div', { className: 'apd-d-bar' },
          h('p', null, t('subtitle')),
          h('button', { type: 'button', className: 'apd-d-btn', 'data-testid': 'deliverables-refresh', onClick: load }, t('refresh'))),
        state.kind === 'loading' ? h('p', { className: 'apd-d-off' }, t('loading'))
          : state.kind === 'error' ? h('p', { role: 'alert' }, fill(t('error'), { msg: state.message }))
            : state.files.length === 0 ? h('p', { className: 'apd-d-off', 'data-testid': 'deliverables-empty' }, t('empty'))
              : h(React.Fragment, null,
                h('table', { className: 'apd-d-table' },
                  h('thead', null, h('tr', null, ['path', 'size', 'time', 'action'].map(k => h('th', { key: k }, t(`col.${k}`))))),
                  h('tbody', null, state.files.map(f => {
                    const kind = /\.(png|jpe?g|gif|webp|bmp)$/i.test(f.path) ? 'image'
                      : /\.(txt|md|markdown|json|csv|tsv|log|ya?ml|xml|ini|toml|js|ts|py|sh|sql|svg)$/i.test(f.path) ? 'text' : 'binary'
                    const href = `/aipaddle/deliverables/file?path=${encodeURIComponent(f.path)}&download=1`
                    return h('tr', { key: f.path, 'data-testid': `deliverable-row-${f.path}` },
                      h('td', { className: 'apd-d-path' }, f.path),
                      h('td', { className: 'apd-d-off' }, fmtSize(f.size)),
                      h('td', { className: 'apd-d-off' }, fmtTime(f.mtime)),
                      h('td', null, h('div', { className: 'apd-d-acts' },
                        h('button', { type: 'button', className: 'apd-d-btn', onClick: () => setPreview({ ...f, kind }) }, t('preview')),
                        h('a', { className: 'apd-d-btn', href, download: f.path.split('/').pop() }, t('download')))))
                  }))),
                state.truncated ? h('p', { className: 'apd-d-off' }, fill(t('truncated'), { n: state.files.length })) : null),
        preview ? h(PreviewBox, { t, file: preview, onClose: () => setPreview(null) }) : null)
    }

    return {
      inject: ['locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'aipaddle-deliverables: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.inject(['aipaddleOrg'], (scope) => {
          scope.effect(() => scope.aipaddleOrg.subpages.register({
            id: 'deliverables',
            label: () => t('title'),
            hint: () => t('subtitle'),
            render: () => h(Page, { t }),
          }), 'aipaddle-deliverables: subpage')
        })
      },
    }
  },
})

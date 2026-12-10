// M4-05 浏览器半：向组织管理中心注册「媒体工作台」子页。
// 三类内容：媒体任务（转写/音色/图文/视频/会议录音）、素材许可、用量（非 Token 口径）。
// 上游凭据只在网关，这里只调本域 /__aipaddle/api/org/media/*，写操作带 CSRF 头。
window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/media',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'aipaddle-media'
    const BASE = '/__aipaddle/api/org/media'

    const zh = {
      title: '媒体工作台',
      subtitle: '会议录音、转写、音色朗读、图文与视频。产物可直接下载，用量按非 Token 单位统计。',
      member: '当前成员：{name}（{role}）',
      'tab.jobs': '任务', 'tab.licenses': '素材许可', 'tab.usage': '用量',
      refresh: '刷新', loading: '正在读取…', empty: '还没有记录。',
      error: '请求失败：{msg}',
      'kind.tts': '音色朗读', 'kind.transcribe': '语音转写', 'kind.video': '视频合成',
      'kind.image': '图像生成', 'kind.meeting_audio': '会议录音拼接',
      'new.title': '新建任务',
      'new.text': '朗读文本（≤4000 字）', 'new.prompt': '画面描述', 'new.voice': '音色',
      'new.size': '尺寸', 'new.slides': '字卡（每行一张，第一行是标题）', 'new.submit': '提交',
      'new.audio': '音频文件', 'new.image': '图片文件', 'new.license': '素材许可（可选）',
      'upload.pick': '选择文件', 'upload.uploading': '正在上传…',
      'record.start': '开始录音', 'record.stop': '结束并拼接', 'record.hint': '会议录音在浏览器内分片，上传后由网关拼成一份音频并计时。',
      'record.denied': '无法使用麦克风：{msg}',
      'jobs.col.kind': '类型', 'jobs.col.status': '状态', 'jobs.col.duration': '时长', 'jobs.col.created': '创建时间', 'jobs.col.action': '操作',
      'jobs.download': '下载产物', 'jobs.cancel': '取消', 'jobs.license': '许可：{title}',
      'status.queued': '排队中', 'status.running': '生成中', 'status.succeeded': '已完成', 'status.failed': '失败', 'status.canceled': '已取消',
      'lic.title': '素材许可', 'lic.subtitle': '生成前登记素材来源；有许可的任务在用量里可追溯到许可编号。',
      'lic.col.kind': '用途', 'lic.col.title': '标题', 'lic.col.source': '来源', 'lic.col.status': '状态', 'lic.col.valid': '截止',
      'lic.new': '登记许可', 'lic.revoke': '撤销', 'lic.empty': '还没有登记许可。',
      'source.self': '自有', 'source.licensed': '已获授权', 'source.synthetic': '合成',
      'usage.title': '媒体用量', 'usage.month': '月份', 'usage.empty': '本月还没有媒体用量。',
      'usage.total.char': '朗读字符', 'usage.total.audio_second': '音频秒', 'usage.total.video_second': '视频秒', 'usage.total.image': '图片张',
      'usage.col.kind': '类型', 'usage.col.unit': '单位', 'usage.col.quantity': '数量', 'usage.col.jobs': '任务数',
      'unit.char': '字符', 'unit.audio_second': '音频秒', 'unit.video_second': '视频秒', 'unit.image': '张',
      day: '天', second: '秒',
    }
    const en = {
      title: 'Media studio',
      subtitle: 'Meeting recordings, transcription, voice, images and video. Download artifacts and track non-token usage.',
      member: 'Signed in as {name} ({role})',
      'tab.jobs': 'Jobs', 'tab.licenses': 'Licenses', 'tab.usage': 'Usage',
      refresh: 'Refresh', loading: 'Loading…', empty: 'Nothing here yet.',
      error: 'Request failed: {msg}',
      'kind.tts': 'Voice', 'kind.transcribe': 'Transcription', 'kind.video': 'Video',
      'kind.image': 'Image', 'kind.meeting_audio': 'Meeting audio',
      'new.title': 'New job',
      'new.text': 'Text to speak (≤4000 chars)', 'new.prompt': 'Prompt', 'new.voice': 'Voice',
      'new.size': 'Size', 'new.slides': 'Slides (one per line, first line is the title)', 'new.submit': 'Submit',
      'new.audio': 'Audio file', 'new.image': 'Image file', 'new.license': 'License (optional)',
      'upload.pick': 'Choose file', 'upload.uploading': 'Uploading…',
      'record.start': 'Start recording', 'record.stop': 'Stop & assemble', 'record.hint': 'Recording is chunked in the browser; the gateway joins the chunks and meters duration.',
      'record.denied': 'Microphone unavailable: {msg}',
      'jobs.col.kind': 'Kind', 'jobs.col.status': 'Status', 'jobs.col.duration': 'Duration', 'jobs.col.created': 'Created', 'jobs.col.action': 'Actions',
      'jobs.download': 'Download', 'jobs.cancel': 'Cancel', 'jobs.license': 'License: {title}',
      'status.queued': 'Queued', 'status.running': 'Running', 'status.succeeded': 'Succeeded', 'status.failed': 'Failed', 'status.canceled': 'Canceled',
      'lic.title': 'Media licenses', 'lic.subtitle': 'Declare where source material came from; jobs carry the license id into usage.',
      'lic.col.kind': 'Kind', 'lic.col.title': 'Title', 'lic.col.source': 'Source', 'lic.col.status': 'Status', 'lic.col.valid': 'Valid until',
      'lic.new': 'Add license', 'lic.revoke': 'Revoke', 'lic.empty': 'No licenses yet.',
      'source.self': 'Own', 'source.licensed': 'Licensed', 'source.synthetic': 'Synthetic',
      'usage.title': 'Media usage', 'usage.month': 'Month', 'usage.empty': 'No media usage this month.',
      'usage.total.char': 'Characters', 'usage.total.audio_second': 'Audio seconds', 'usage.total.video_second': 'Video seconds', 'usage.total.image': 'Images',
      'usage.col.kind': 'Kind', 'usage.col.unit': 'Unit', 'usage.col.quantity': 'Quantity', 'usage.col.jobs': 'Jobs',
      'unit.char': 'chars', 'unit.audio_second': 'audio s', 'unit.video_second': 'video s', 'unit.image': 'images',
      day: 'd', second: 's',
    }

    const STYLES = `
      .apd-m { display: flex; flex-direction: column; gap: 14px; color: rgba(255,255,255,.86); font-size: 13px; }
      .apd-m * { box-sizing: border-box; }
      .apd-m-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
      .apd-m-bar p { margin: 0; color: rgba(255,255,255,.55); }
      .apd-m-tabs { display: flex; gap: 6px; }
      .apd-m-btn, .apd-m-tab { border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); color: inherit; border-radius: 8px; padding: 6px 12px; cursor: pointer; font: inherit; }
      .apd-m-tab[data-on="1"] { border-color: rgba(129,140,248,.7); background: rgba(99,102,241,.22); }
      .apd-m-btn[disabled] { opacity: .45; cursor: default; }
      .apd-m-card { border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.04); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
      .apd-m-card h4 { margin: 0; font-weight: 500; }
      .apd-m-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
      .apd-m-row label { color: rgba(255,255,255,.55); }
      .apd-m select, .apd-m input, .apd-m textarea { background: rgba(0,0,0,.35); color: inherit; border: 1px solid rgba(255,255,255,.14); border-radius: 8px; padding: 6px 8px; font: inherit; }
      .apd-m textarea { width: 100%; min-height: 84px; resize: vertical; }
      .apd-m-table { width: 100%; border-collapse: collapse; }
      .apd-m-table th, .apd-m-table td { text-align: left; padding: 7px 8px; border-bottom: 1px solid rgba(255,255,255,.07); vertical-align: top; }
      .apd-m-table th { color: rgba(255,255,255,.5); font-weight: 500; }
      .apd-m-off { color: rgba(255,255,255,.45); }
      .apd-m-err { color: #fca5a5; }
      .apd-m-bad { color: #fca5a5; }
      .apd-m-link { color: #a5b4fc; text-decoration: none; }
      .apd-m-totals { display: flex; gap: 18px; flex-wrap: wrap; }
      .apd-m-totals b { display: block; font-size: 18px; font-weight: 600; }
    `

    function fill(text, vars) {
      return String(text).replace(/\{(\w+)\}/g, (_, k) => (vars[k] === undefined ? `{${k}}` : String(vars[k])))
    }

    async function api(path, init) {
      const opts = { credentials: 'same-origin', cache: 'no-store', ...init }
      if (opts.method && opts.method !== 'GET') opts.headers = { ...(opts.headers || {}), 'x-aipaddle-csrf': '1' }
      const r = await fetch(`${BASE}${path}`, opts)
      const body = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(body.error || `HTTP ${r.status}`)
      return body
    }

    function fmtDuration(ms) {
      if (!ms) return '—'
      const s = Math.round(ms / 1000)
      return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : `${s}s`
    }

    function fmtTime(v) {
      if (!v) return '—'
      const d = new Date(v)
      return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleString()
    }

    function upload(name, file) {
      return fetch(`${BASE}/upload`, {
        method: 'POST', credentials: 'same-origin',
        headers: { 'x-aipaddle-csrf': '1', 'x-file-name': encodeURIComponent(name) },
        body: file,
      }).then(async r => {
        const body = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(body.error || `HTTP ${r.status}`)
        return body.token
      })
    }

    function Jobs({ t, onError }) {
      const [jobs, setJobs] = React.useState(null)
      const [caps, setCaps] = React.useState([])
      const [licenses, setLicenses] = React.useState([])
      const [kind, setKind] = React.useState('tts')
      const [text, setText] = React.useState('')
      const [voice, setVoice] = React.useState('')
      const [size, setSize] = React.useState('1024x1024')
      const [slides, setSlides] = React.useState('')
      const [licenseId, setLicenseId] = React.useState('')
      const [token, setToken] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [recording, setRecording] = React.useState(false)
      const recRef = React.useRef(null)

      const load = React.useCallback(async () => {
        try {
          const [j, c, l] = await Promise.all([api('/jobs?limit=20'), api('/capabilities'), api('/licenses')])
          setJobs(j.jobs || [])
          setCaps(c.capabilities || [])
          setLicenses(l.licenses || [])
        } catch (e) { onError(e) }
      }, [onError])

      React.useEffect(() => { void load() }, [load])

      const available = new Set(caps.filter(c => c.provider).map(c => c.kind))

      function pickFile(setter) {
        return e => {
          const f = e.target.files && e.target.files[0]
          if (!f) return
          setBusy(true)
          upload(f.name, f).then(setter).catch(onError).finally(() => { setBusy(false); e.target.value = '' })
        }
      }

      async function submit() {
        setBusy(true)
        try {
          let input = {}
          if (kind === 'tts') input = { text, voice: voice || undefined }
          if (kind === 'image') input = { prompt: text, size }
          if (kind === 'video') input = { slides: slides.split('\n').map(s => s.trim()).filter(Boolean).map(s => ({ title: s })) }
          if (kind === 'transcribe') input = { audio: token }
          if (kind === 'meeting_audio') input = { chunks: token.split(',') }
          await api('/jobs', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, input, licenseId: licenseId || undefined }) })
          setText(''); setSlides(''); setToken('')
          await load()
        } catch (e) { onError(e) } finally { setBusy(false) }
      }

      async function cancel(id) {
        try { await api(`/jobs/${id}/cancel`, { method: 'POST' }); await load() } catch (e) { onError(e) }
      }

      function toggleRecord() {
        if (recording) { recRef.current && recRef.current.stop(); return }
        navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
          const chunks = []
          const rec = new MediaRecorder(stream, { mimeType: 'audio/webm' })
          rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data) }
          rec.onstop = async () => {
            stream.getTracks().forEach(tr => tr.stop())
            setRecording(false)
            setBusy(true)
            try {
              const tokens = []
              for (let i = 0; i < chunks.length; i++) tokens.push(await upload(`chunk-${i}.webm`, chunks[i]))
              setToken(tokens.join(','))
              setKind('meeting_audio')
            } catch (e) { onError(e) } finally { setBusy(false) }
          }
          rec.onerror = e => { setRecording(false); onError(new Error(e.error && e.error.message || 'recorder')) }
          rec.start(2000)
          recRef.current = rec
          setRecording(true)
        }).catch(e => onError(new Error(fill(t('record.denied'), { msg: e.message }))))
      }

      return h('div', { className: 'apd-m' },
        h('div', { className: 'apd-m-card' },
          h('h4', null, t('new.title')),
          h('div', { className: 'apd-m-row' },
            h('label', null, t('jobs.col.kind')),
            h('select', { value: kind, onChange: e => setKind(e.target.value), 'data-testid': 'media-kind' },
              ['tts', 'transcribe', 'video', 'image', 'meeting_audio'].map(k => h('option', { key: k, value: k, disabled: !available.has(k) }, t(`kind.${k}`)))),
            h('label', null, t('new.license')),
            h('select', { value: licenseId, onChange: e => setLicenseId(e.target.value), 'data-testid': 'media-license' },
              h('option', { value: '' }, '—'),
              licenses.filter(l => l.status === 'active' && l.kind === kind).map(l => h('option', { key: l.id, value: l.id }, l.title)))),
          (kind === 'tts' || kind === 'image')
            ? h('textarea', { value: text, onChange: e => setText(e.target.value), placeholder: kind === 'tts' ? t('new.text') : t('new.prompt'), 'data-testid': 'media-text' })
            : null,
          kind === 'tts' ? h('div', { className: 'apd-m-row' },
            h('label', null, t('new.voice')),
            h('input', { value: voice, onChange: e => setVoice(e.target.value), placeholder: 'alloy', 'data-testid': 'media-voice' })) : null,
          kind === 'image' ? h('div', { className: 'apd-m-row' },
            h('label', null, t('new.size')),
            h('select', { value: size, onChange: e => setSize(e.target.value) }, ['512x512', '768x768', '1024x1024', '1024x768', '768x1024'].map(s => h('option', { key: s, value: s }, s)))) : null,
          kind === 'video' ? h('textarea', { value: slides, onChange: e => setSlides(e.target.value), placeholder: t('new.slides'), 'data-testid': 'media-slides' }) : null,
          kind === 'transcribe' ? h('div', { className: 'apd-m-row' },
            h('label', { className: 'apd-m-btn' }, t('new.audio'),
              h('input', { type: 'file', accept: 'audio/*', style: { display: 'none' }, onChange: pickFile(setToken) })),
            h('span', { className: 'apd-m-off', 'data-testid': 'media-token' }, token || '—')) : null,
          kind === 'meeting_audio' ? h('div', { className: 'apd-m-row' },
            h('button', { type: 'button', className: 'apd-m-btn', onClick: toggleRecord, 'data-testid': recording ? 'media-record-stop' : 'media-record-start' }, recording ? t('record.stop') : t('record.start')),
            h('span', { className: 'apd-m-off' }, token ? `${token.split(',').length}` : '—'),
            h('span', { className: 'apd-m-off' }, t('record.hint'))) : null,
          h('div', { className: 'apd-m-row' },
            h('button', { type: 'button', className: 'apd-m-btn', disabled: busy || !available.has(kind), onClick: submit, 'data-testid': 'media-submit' }, busy ? t('upload.uploading') : t('new.submit')),
            h('span', { className: 'apd-m-off' }, t('subtitle')))),
        h('table', { className: 'apd-m-table' },
          h('thead', null, h('tr', null, ['kind', 'status', 'duration', 'created', 'action'].map(k => h('th', { key: k }, t(`jobs.col.${k}`))))),
          h('tbody', null, (jobs || []).map(j => h('tr', { key: j.id, 'data-testid': `media-job-${j.id}`, 'data-status': j.status },
            h('td', null, t(`kind.${j.kind}`)),
            h('td', null, t(`status.${j.status}`), j.error ? h('div', { className: 'apd-m-bad' }, j.error) : null),
            h('td', null, fmtDuration(j.artifact ? j.artifact.durationMs : null)),
            h('td', { className: 'apd-m-off' }, fmtTime(j.createdAt)),
            h('td', null, h('div', { className: 'apd-m-row' },
              j.status === 'succeeded'
                ? h('a', { className: 'apd-m-link', href: `${BASE}/jobs/${j.id}/download`, 'data-testid': `media-download-${j.id}` }, t('jobs.download'))
                : null,
              j.status === 'queued'
                ? h('button', { type: 'button', className: 'apd-m-btn', onClick: () => cancel(j.id) }, t('jobs.cancel'))
                : null)))))),
        jobs && !jobs.length ? h('p', { className: 'apd-m-off' }, t('empty')) : null)
    }

    function Licenses({ t, onError }) {
      const [rows, setRows] = React.useState(null)
      const [title, setTitle] = React.useState('')
      const [kind, setKind] = React.useState('tts')
      const [source, setSource] = React.useState('self')
      const [evidence, setEvidence] = React.useState('')
      const [validUntil, setValidUntil] = React.useState('')

      const load = React.useCallback(async () => {
        try { setRows((await api('/licenses')).licenses || []) } catch (e) { onError(e) }
      }, [onError])
      React.useEffect(() => { void load() }, [load])

      async function create() {
        try {
          await api('/licenses', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title, kind, source, evidence, validUntil: validUntil || undefined }) })
          setTitle(''); setEvidence(''); setValidUntil('')
          await load()
        } catch (e) { onError(e) }
      }

      async function revoke(id) {
        try { await api(`/licenses/${id}/revoke`, { method: 'POST' }); await load() } catch (e) { onError(e) }
      }

      return h('div', { className: 'apd-m' },
        h('div', { className: 'apd-m-card' },
          h('h4', null, t('lic.title')),
          h('p', { className: 'apd-m-off' }, t('lic.subtitle')),
          h('div', { className: 'apd-m-row' },
            h('input', { value: title, onChange: e => setTitle(e.target.value), placeholder: t('lic.col.title'), 'data-testid': 'media-lic-title' }),
            h('select', { value: kind, onChange: e => setKind(e.target.value) }, ['tts', 'transcribe', 'video', 'image', 'meeting_audio'].map(k => h('option', { key: k, value: k }, t(`kind.${k}`)))),
            h('select', { value: source, onChange: e => setSource(e.target.value) }, ['self', 'licensed', 'synthetic'].map(s => h('option', { key: s, value: s }, t(`source.${s}`)))),
            h('input', { value: validUntil, onChange: e => setValidUntil(e.target.value), placeholder: '2027-12-31', 'data-testid': 'media-lic-valid' }),
            h('button', { type: 'button', className: 'apd-m-btn', onClick: create, disabled: !title.trim(), 'data-testid': 'media-lic-create' }, t('lic.new'))),
          h('textarea', { value: evidence, onChange: e => setEvidence(e.target.value), placeholder: t('lic.col.source'), style: { minHeight: 48 } })),
        rows && rows.length
          ? h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['kind', 'title', 'source', 'status', 'valid'].map(k => h('th', { key: k }, t(`lic.col.${k}`))))),
            h('tbody', null, rows.map(l => h('tr', { key: l.id, 'data-testid': `media-license-row-${l.id}`, 'data-state': l.status },
              h('td', null, t(`kind.${l.kind}`)),
              h('td', null, l.title, l.evidence ? h('div', { className: 'apd-m-off' }, l.evidence.slice(0, 120)) : null),
              h('td', { className: 'apd-m-off' }, t(`source.${l.source}`)),
              h('td', null, l.status),
              h('td', { className: 'apd-m-off' }, l.validUntil ? fmtTime(l.validUntil) : '—', l.status === 'active'
                ? h('button', { type: 'button', className: 'apd-m-btn', style: { marginLeft: 8 }, onClick: () => revoke(l.id) }, t('lic.revoke'))
                : null)))))
          : h('p', { className: 'apd-m-off' }, t('lic.empty')))
    }

    function Usage({ t, onError }) {
      const now = new Date()
      const [month, setMonth] = React.useState(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`)
      const [report, setReport] = React.useState(null)
      React.useEffect(() => {
        api(`/usage?month=${encodeURIComponent(month)}`).then(setReport).catch(onError)
      }, [month, onError])
      const totals = report ? report.totals : null
      return h('div', { className: 'apd-m' },
        h('div', { className: 'apd-m-row' },
          h('label', null, t('usage.month')),
          h('input', { type: 'month', value: month, onChange: e => setMonth(e.target.value), 'data-testid': 'media-usage-month' })),
        totals
          ? h('div', { className: 'apd-m-totals' }, ['char', 'audio_second', 'video_second', 'image'].map(u =>
            h('div', { key: u, 'data-testid': `media-usage-total-${u}` },
              h('b', null, String(totals[u] || 0)), h('span', { className: 'apd-m-off' }, t(`usage.total.${u}`)))))
          : h('p', { className: 'apd-m-off' }, t('loading')),
        report && report.byKind && report.byKind.length
          ? h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['kind', 'unit', 'quantity', 'jobs'].map(k => h('th', { key: k }, t(`usage.col.${k}`))))),
            h('tbody', null, report.byKind.map((r, i) => h('tr', { key: `${r.kind}-${r.unit}-${i}` },
              h('td', null, t(`kind.${r.kind}`)),
              h('td', null, t(`unit.${r.unit}`)),
              h('td', null, String(r.quantity)),
              h('td', { className: 'apd-m-off' }, String(r.jobs))))))
          : h('p', { className: 'apd-m-off' }, t('usage.empty')))
    }

    function Page({ t, org }) {
      const [tab, setTab] = React.useState('jobs')
      const [error, setError] = React.useState('')
      const [me, setMe] = React.useState(null)

      React.useEffect(() => {
        let alive = true
        try {
          const v = org && org.me ? org.me() : null
          if (v && typeof v.then === 'function') v.then(u => { if (alive) setMe(u) }).catch(() => {})
          else if (alive) setMe(v)
        } catch { /* 身份接口不可用时只读列表仍可试 */ }
        return () => { alive = false }
      }, [org])

      const err = React.useCallback(e => setError(e && e.message ? e.message : String(e)), [])
      const body = tab === 'licenses' ? h(Licenses, { t, onError: err })
        : tab === 'usage' ? h(Usage, { t, onError: err })
          : h(Jobs, { t, onError: err })
      return h('div', { className: 'apd-m' },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-bar' },
          h('p', null, t('subtitle')),
          h('div', { className: 'apd-m-tabs' }, ['jobs', 'licenses', 'usage'].map(k =>
            h('button', { key: k, type: 'button', className: 'apd-m-tab', 'data-on': tab === k ? '1' : '0', 'data-testid': `media-tab-${k}`, onClick: () => setTab(k) }, t(`tab.${k}`))))),
        me ? h('p', { className: 'apd-m-off', 'data-testid': 'media-member' }, fill(t('member'), { name: me.name || me.userId, role: me.role || '' })) : null,
        error ? h('p', { role: 'alert', className: 'apd-m-err', 'data-testid': 'media-error' }, fill(t('error'), { msg: error })) : null,
        body)
    }

    return {
      __internals: { fill, fmtDuration, API_BASE: BASE },
      inject: ['locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'aipaddle-media: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.inject(['aipaddleOrg'], scope => {
          scope.effect(() => scope.aipaddleOrg.subpages.register({
            id: 'media',
            label: () => t('title'),
            hint: () => t('subtitle'),
            render: () => h(Page, { t, org: scope.aipaddleOrg }),
          }), 'aipaddle-media: subpage')
        })
      },
    }
  },
})

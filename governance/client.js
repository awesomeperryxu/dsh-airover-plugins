// 权限治理子页：部门树、成员部门归属、项目/知识文档授权、标签。
// 判据只有网关 authz.ts 的 resource_visible；本文件只做展示与提交，不新增第二套权限逻辑。
window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/governance',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'aipaddle-governance'
    // 与网关 CAN_READ 一致：User 看不到治理入口；隐藏只是体验，真正的边界在网关。
    const READ_ROLES = ['Admin', 'AIBP', 'Auditor']
    const TYPES = ['project', 'kb_document']

    const zh = {
      'title': '权限治理',
      'subtitle': '部门树、成员部门归属、对象授权与标签',
      'tab.dept': '部门',
      'tab.members': '成员部门',
      'tab.grants': '对象授权',
      'tab.tags': '标签',
      'tab.shares': '分享审批',
      'loading': '加载中…',
      'load.error': '加载失败',
      'saving': '保存中…',
      'saved': '已保存',
      'refresh': '刷新',
      'empty': '暂无数据',
      'readonly': '当前角色只读；修改需要管理员。',
      'dept.name': '部门名称',
      'dept.parent': '上级部门',
      'dept.root': '（作为顶级部门）',
      'dept.add': '新建部门',
      'dept.members': '人',
      'dept.frozen': '已停用',
      'dept.rename': '改名/移动',
      'dept.save': '保存',
      'dept.cancel': '取消',
      'dept.freeze': '停用',
      'dept.activate': '启用',
      'dept.hint': '停用不删除成员与授权；授权按部门子树生效。',
      'member.hint': '成员归属部门后，才能看到授权给本部门或上级部门的对象。',
      'member.unassigned': '未分配',
      'member.total': '名成员',
      'grant.type': '对象类型',
      'grant.type.project': '项目',
      'grant.type.kb_document': '知识文档',
      'grant.object': '对象',
      'grant.pick': '请选择对象',
      'grant.byId': '或按编号打开',
      'grant.open': '打开',
      'grant.visible': '可见部门',
      'grant.all': '全组织可见',
      'grant.allHint': '不选任何部门表示全组织可见，这是显式动作。',
      'grant.none': '当前没有任何部门授权。',
      'grant.save': '保存授权',
      'grant.self': '创建者/负责人始终可见，不受此处收窄影响。',
      'grant.summary': '当前可见范围',
      'grant.tag': '按标签筛选',
      'grant.allTags': '全部标签',
      'tag.hint': '标签只用于检索与筛选，不影响任何对象的可见性。',
      'tag.name': '标签名称',
      'tag.color': '颜色',
      'tag.add': '新建标签',
      'tag.save': '保存',
      'tag.edit': '改名/改色',
      'tag.delete': '删除',
      'tag.deleteConfirm': '确认删除',
      'tag.deleteHint': '删除后，对象上的该标签会一并移除。',
      'tag.empty': '还没有标签',
      'share.hint': '分享是审批动作：管理员即时生效，其他成员发起后需管理员或指定审批人通过；撤回立即失权。',
      'share.scope': '分享范围',
      'share.scope.org': '全组织',
      'share.scope.department': '指定部门',
      'share.scope.explicit': '指定成员',
      'share.member': '成员',
      'share.approver': '审批人（可选）',
      'share.note': '审批备注（可选）',
      'share.submit': '发起分享',
      'share.approve': '通过',
      'share.reject': '驳回',
      'share.revoke': '撤回',
      'share.status.pending': '待审批',
      'share.status.approved': '已生效',
      'share.status.revoked': '已撤回',
      'share.empty': '这个对象还没有分享记录',
      'share.ownerOnly': '只有属主可以发起分享；你可以查看已有记录。',
      'share.pendingHint': '已提交，等待审批。',
      'error.required': '请填写必填项',
    }

    const en = {
      'title': 'Access control',
      'subtitle': 'Department tree, member departments, object grants and tags',
      'tab.dept': 'Departments',
      'tab.members': 'Members',
      'tab.grants': 'Object grants',
      'tab.tags': 'Tags',
      'tab.shares': 'Share approvals',
      'loading': 'Loading…',
      'load.error': 'Failed to load',
      'saving': 'Saving…',
      'saved': 'Saved',
      'refresh': 'Refresh',
      'empty': 'Nothing here yet',
      'readonly': 'Read-only for your role; changes require an administrator.',
      'dept.name': 'Department name',
      'dept.parent': 'Parent department',
      'dept.root': '(top level)',
      'dept.add': 'New department',
      'dept.members': 'members',
      'dept.frozen': 'Frozen',
      'dept.rename': 'Rename / move',
      'dept.save': 'Save',
      'dept.cancel': 'Cancel',
      'dept.freeze': 'Freeze',
      'dept.activate': 'Activate',
      'dept.hint': 'Freezing keeps members and grants; grants apply to the department subtree.',
      'member.hint': 'A member needs a department to see objects granted to it or its ancestors.',
      'member.unassigned': 'Unassigned',
      'member.total': 'members',
      'grant.type': 'Object type',
      'grant.type.project': 'Project',
      'grant.type.kb_document': 'Knowledge document',
      'grant.object': 'Object',
      'grant.pick': 'Pick an object',
      'grant.byId': 'Or open by id',
      'grant.open': 'Open',
      'grant.visible': 'Visible to departments',
      'grant.all': 'Whole organization',
      'grant.allHint': 'No department selected means the whole organization sees it; this is an explicit action.',
      'grant.none': 'No department currently has a grant.',
      'grant.save': 'Save grants',
      'grant.self': 'Creators and owners always keep access; grants do not narrow them.',
      'grant.summary': 'Current visibility',
      'grant.tag': 'Filter by tag',
      'grant.allTags': 'All tags',
      'tag.hint': 'Tags are for search and filtering only; they never change visibility.',
      'tag.name': 'Tag name',
      'tag.color': 'Color',
      'tag.add': 'New tag',
      'tag.save': 'Save',
      'tag.edit': 'Rename / recolor',
      'tag.delete': 'Delete',
      'tag.deleteConfirm': 'Confirm delete',
      'tag.deleteHint': 'Deleting a tag also removes it from every object.',
      'tag.empty': 'No tags yet',
      'share.hint': 'Sharing is an approval action: administrators apply immediately; other members need an administrator or the named approver. Revoking removes access at once.',
      'share.scope': 'Scope',
      'share.scope.org': 'Whole organization',
      'share.scope.department': 'Department',
      'share.scope.explicit': 'Member',
      'share.member': 'Member',
      'share.approver': 'Approver (optional)',
      'share.note': 'Decision note (optional)',
      'share.submit': 'Request share',
      'share.approve': 'Approve',
      'share.reject': 'Reject',
      'share.revoke': 'Revoke',
      'share.status.pending': 'Pending',
      'share.status.approved': 'Active',
      'share.status.revoked': 'Revoked',
      'share.empty': 'No shares for this object yet',
      'share.ownerOnly': 'Only the owner can request a share; you can review existing records.',
      'share.pendingHint': 'Submitted and waiting for approval.',
      'error.required': 'Please fill the required field',
    }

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

    // 分享四接口的唯一出口；路径与《M2-02-分享授权-设计草案》§3 一致（00 按此挂载，客户端不再拼 /org 前缀）。
    const SHARE_BASE = '/__aipaddle/api/shares'
    function shareReq(kind, a, b, body) {
      if (kind === 'open') return { method: 'GET', path: `${SHARE_BASE}/${a}/${b}` }
      if (kind === 'create') return { method: 'POST', path: `${SHARE_BASE}/${a}/${b}`, body }
      if (kind === 'decide') return { method: 'POST', path: `${SHARE_BASE}/${a}/decide`, body }
      return { method: 'POST', path: `${SHARE_BASE}/${a}/revoke`, body: {} }
    }

    // 部门行来自网关扁平列表，这里只做树形展开；父级缺失的行兜底为根，不丢节点。
    function buildDeptTree(rows) {
      const byId = new Map((rows ?? []).map(r => [r.id, { ...r, children: [] }]))
      const roots = []
      for (const node of byId.values()) {
        const parent = node.parentId ? byId.get(node.parentId) : null
        if (parent) parent.children.push(node)
        else roots.push(node)
      }
      const sort = list => {
        list.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || String(a.name).localeCompare(String(b.name), 'zh'))
        for (const x of list) sort(x.children)
      }
      sort(roots)
      return roots
    }

    function subtreeIds(rootId, rows) {
      const kids = new Map()
      for (const r of rows ?? []) {
        const p = r.parentId ?? null
        if (!kids.has(p)) kids.set(p, [])
        kids.get(p).push(r.id)
      }
      const out = []
      const walk = id => { out.push(id); for (const k of kids.get(id) ?? []) walk(k) }
      walk(rootId)
      return out
    }

    function deptPath(id, byId) {
      const names = []
      let cur = byId.get(id)
      const seen = new Set()
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id)
        names.unshift(cur.name)
        cur = cur.parentId ? byId.get(cur.parentId) : null
      }
      return names.join(' / ')
    }

    const CSS = `
    .gv-bar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 14px; }
    .gv-tabs { display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; }
    .gv-tab { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); background: transparent; color: inherit; font: inherit; font-size: 13px; cursor: pointer; }
    .gv-tab[data-on="1"] { background: var(--dsw-alias-button-primary-fill, #0071df); border-color: transparent; color: #fff; }
    .gv-msg { font-size: 12px; color: var(--dsw-alias-label-secondary); }
    .gv-msg[data-kind="error"] { color: #d33; }
    .gv-hint { font-size: 12px; color: var(--dsw-alias-label-secondary); margin: 6px 0 12px; }
    .gv-in { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.3)); background: transparent; color: inherit; font: inherit; font-size: 13px; }
    .gv-btn { padding: 5px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.3)); background: transparent; color: inherit; font: inherit; font-size: 12.5px; cursor: pointer; }
    .gv-btn[data-primary="1"] { background: var(--dsw-alias-button-primary-fill, #0071df); border-color: transparent; color: #fff; }
    .gv-btn:disabled { opacity: .5; cursor: not-allowed; }
    .gv-row { display: flex; gap: 8px; align-items: center; padding: 6px 0; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); }
    .gv-row:last-child { border-bottom: 0; }
    .gv-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .gv-sub { font-size: 12px; color: var(--dsw-alias-label-secondary); }
    .gv-edit { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; padding: 8px 0 12px; }
    .gv-checks { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 6px 12px; margin: 10px 0; }
    .gv-checks label { display: flex; gap: 6px; align-items: center; font-size: 13px; }
    .gv-sum { font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
    `

    function Msg(props) {
      const m = props.msg
      if (!m) return null
      return h('span', { className: 'gv-msg', 'data-kind': m.kind, role: m.kind === 'error' ? 'alert' : 'status' }, m.text)
    }

    function DeptPanel(props) {
      const { t, data, reload } = props
      const byId = React.useMemo(() => new Map(data.departments.map(d => [d.id, d])), [data])
      const tree = React.useMemo(() => buildDeptTree(data.departments), [data])
      const [form, setForm] = React.useState({ name: '', parentId: '' })
      const [edit, setEdit] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const run = (fn, okText) => {
        setMsg({ kind: 'info', text: t('saving') })
        return fn()
          .then(() => { setMsg({ kind: 'ok', text: okText ?? t('saved') }); reload() })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const canManage = data.canManage
      const add = () => {
        if (!form.name.trim()) { setMsg({ kind: 'error', text: t('error.required') }); return }
        run(() => api('POST', '/__aipaddle/api/org/departments', { name: form.name.trim(), parentId: form.parentId || null }))
          .then(() => setForm({ name: '', parentId: '' }))
      }
      const saveEdit = () => {
        if (!edit.name.trim()) { setMsg({ kind: 'error', text: t('error.required') }); return }
        run(() => api('PATCH', `/__aipaddle/api/org/departments/${edit.id}`, { name: edit.name.trim(), parentId: edit.parentId || null }))
          .then(() => setEdit(null))
      }
      const toggle = (d) => run(() => api('PATCH', `/__aipaddle/api/org/departments/${d.id}`, { status: d.status === 'active' ? 'frozen' : 'active' }))
      const options = data.departments.filter(d => !edit || !subtreeIds(edit.id, data.departments).includes(d.id))
      const render = (node, depth) => h(React.Fragment, { key: node.id },
        h('div', { className: 'gv-row', 'data-testid': `dept-row-${node.id}` },
          h('span', { className: 'gv-name', style: { paddingLeft: depth * 18 } }, node.name,
            node.status !== 'active' ? h('span', { className: 'gv-sub' }, ` · ${t('dept.frozen')}`) : null),
          h('span', { className: 'gv-sub' }, `${node.members} ${t('dept.members')}`),
          canManage ? h(React.Fragment, null,
            h('button', { type: 'button', className: 'gv-btn', onClick: () => setEdit({ id: node.id, name: node.name, parentId: node.parentId ?? '' }) }, t('dept.rename')),
            h('button', { type: 'button', className: 'gv-btn', onClick: () => toggle(node) }, node.status === 'active' ? t('dept.freeze') : t('dept.activate'))) : null),
        edit && edit.id === node.id ? h('div', { className: 'gv-edit' },
          h('input', { className: 'gv-in', value: edit.name, 'aria-label': t('dept.name'), onChange: e => setEdit({ ...edit, name: e.target.value }) }),
          h('select', { className: 'gv-in', value: edit.parentId, 'aria-label': t('dept.parent'), onChange: e => setEdit({ ...edit, parentId: e.target.value }) },
            h('option', { value: '' }, t('dept.root')),
            options.map(d => h('option', { key: d.id, value: d.id }, deptPath(d.id, byId)))),
          h('button', { type: 'button', className: 'gv-btn', 'data-primary': '1', onClick: saveEdit }, t('dept.save')),
          h('button', { type: 'button', className: 'gv-btn', onClick: () => setEdit(null) }, t('dept.cancel'))) : null,
        node.children.map(c => render(c, depth + 1)))

      return h('div', null,
        !canManage ? h('p', { className: 'gv-hint' }, t('readonly')) : null,
        h('p', { className: 'gv-hint' }, t('dept.hint')),
        tree.length === 0 ? h('p', { className: 'gv-hint' }, t('empty')) : tree.map(n => render(n, 0)),
        canManage ? h('div', { className: 'gv-edit' },
          h('input', { className: 'gv-in', placeholder: t('dept.name'), 'aria-label': t('dept.name'), value: form.name, onChange: e => setForm({ ...form, name: e.target.value }) }),
          h('select', { className: 'gv-in', 'aria-label': t('dept.parent'), value: form.parentId, onChange: e => setForm({ ...form, parentId: e.target.value }) },
            h('option', { value: '' }, t('dept.root')),
            data.departments.map(d => h('option', { key: d.id, value: d.id }, deptPath(d.id, byId)))),
          h('button', { type: 'button', className: 'gv-btn', 'data-primary': '1', onClick: add }, t('dept.add'))) : null,
        h('div', null, h(Msg, { msg })))
    }

    function MembersPanel(props) {
      const { t, data, reload } = props
      const byId = React.useMemo(() => new Map(data.departments.map(d => [d.id, d])), [data])
      const [msg, setMsg] = React.useState(null)
      const canManage = data.canManage
      const set = (m, departmentId) => {
        setMsg({ kind: 'info', text: t('saving') })
        api('PUT', `/__aipaddle/api/org/members/${m.id}/department`, { departmentId: departmentId || null })
          .then(() => { setMsg({ kind: 'ok', text: t('saved') }); reload() })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      return h('div', null,
        !canManage ? h('p', { className: 'gv-hint' }, t('readonly')) : null,
        h('p', { className: 'gv-hint' }, t('member.hint')),
        h('p', { className: 'gv-sub' }, `${data.members.length} ${t('member.total')}`),
        data.members.length === 0 ? h('p', { className: 'gv-hint' }, t('empty')) : data.members.map(m => h('div', { className: 'gv-row', key: m.id, 'data-testid': `member-row-${m.id}` },
          h('span', { className: 'gv-name' }, m.name),
          canManage
            ? h('select', { className: 'gv-in', 'aria-label': m.name, value: m.departmentId ?? '', onChange: e => set(m, e.target.value) },
              h('option', { value: '' }, t('member.unassigned')),
              data.departments.map(d => h('option', { key: d.id, value: d.id }, deptPath(d.id, byId))))
            : h('span', { className: 'gv-sub' }, m.departmentId ? deptPath(m.departmentId, byId) : t('member.unassigned')))),
        h('div', null, h(Msg, { msg })))
    }

    function GrantsPanel(props) {
      const { t, data, reload } = props
      const byId = React.useMemo(() => new Map(data.departments.map(d => [d.id, d])), [data])
      const [type, setType] = React.useState('project')
      const [objects, setObjects] = React.useState(null)
      const [objectId, setObjectId] = React.useState('')
      const [tag, setTag] = React.useState('')
      const [tags, setTags] = React.useState([])
      const [byIdInput, setByIdInput] = React.useState('')
      const [grant, setGrant] = React.useState(null)
      const [picked, setPicked] = React.useState([])
      const [msg, setMsg] = React.useState(null)
      const canManage = data.canManage

      // 标签字典只用于筛选下拉与选项后缀，读不到不影响对象列表。
      React.useEffect(() => {
        let live = true
        api('GET', '/__aipaddle/api/tags')
          .then(d => { if (live) setTags(d.tags ?? []) })
          .catch(() => {})
        return () => { live = false }
      }, [])

      React.useEffect(() => {
        let live = true
        setObjects(null)
        const path = `/__aipaddle/api/org/resources?type=${type}${tag ? `&tag=${tag}` : ''}`
        api('GET', path)
          .then(d => { if (live) setObjects((d.resources ?? []).map(x => ({ id: x.id, label: x.label, tagIds: x.tagIds ?? [] }))) })
          .catch(e => { if (live) { setObjects([]); setMsg({ kind: 'error', text: e.message }) } })
        return () => { live = false }
      }, [type, tag])
      const tagName = React.useMemo(() => new Map(tags.map(x => [x.id, x.name])), [tags])
      const optionText = (o) => {
        const names = (o.tagIds ?? []).map(id => tagName.get(id)).filter(Boolean)
        return names.length ? `${o.label} · ${names.join('、')}` : o.label
      }

      const open = (id) => {
        if (!id) { setMsg({ kind: 'error', text: t('error.required') }); return }
        setMsg({ kind: 'info', text: t('loading') })
        api('GET', `/__aipaddle/api/org/grants/${type}/${id}`)
          .then(g => { setGrant(g); setPicked(g.departmentIds ?? []); setObjectId(id); setMsg(null) })
          .catch(e => { setGrant(null); setMsg({ kind: 'error', text: e.message }) })
      }

      const toggle = (id) => setPicked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])

      const save = () => {
        if (!grant) return
        setMsg({ kind: 'info', text: t('saving') })
        api('PUT', `/__aipaddle/api/org/grants/${type}/${grant.resourceId}`, { departmentIds: picked })
          .then(g => { setGrant({ ...grant, departmentIds: g.departmentIds }); setPicked(g.departmentIds); setMsg({ kind: 'ok', text: t('saved') }); reload() })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }

      const summary = picked.length === 0 ? t('grant.all') : picked.map(id => deptPath(id, byId) || id).join('、')

      return h('div', null,
        !canManage ? h('p', { className: 'gv-hint' }, t('readonly')) : null,
        h('div', { className: 'gv-edit' },
          h('select', { className: 'gv-in', 'aria-label': t('grant.type'), value: type, onChange: e => { setType(e.target.value); setGrant(null); setObjectId('') } },
            TYPES.map(x => h('option', { key: x, value: x }, t(`grant.type.${x}`)))),
          h('select', { className: 'gv-in', 'aria-label': t('grant.tag'), value: tag, onChange: e => { setTag(e.target.value); setGrant(null); setObjectId('') } },
            h('option', { value: '' }, t('grant.allTags')),
            tags.map(x => h('option', { key: x.id, value: x.id }, x.name))),
          h('select', { className: 'gv-in', 'aria-label': t('grant.object'), value: objectId, onChange: e => open(e.target.value) },
            h('option', { value: '' }, objects === null ? t('loading') : t('grant.pick')),
            (objects ?? []).map(o => h('option', { key: o.id, value: o.id }, optionText(o))))),
        h('div', { className: 'gv-edit' },
          h('input', { className: 'gv-in', placeholder: t('grant.byId'), 'aria-label': t('grant.byId'), value: byIdInput, onChange: e => setByIdInput(e.target.value) }),
          h('button', { type: 'button', className: 'gv-btn', onClick: () => open(byIdInput.trim()) }, t('grant.open'))),
        grant ? h('div', null,
          h('p', { className: 'gv-hint' }, t('grant.allHint')),
          h('p', { className: 'gv-sum' }, `${t('grant.summary')}：${summary}`),
          h('div', { className: 'gv-checks' },
            data.departments.map(d => h('label', { key: d.id, 'data-testid': `grant-dept-${d.id}` },
              h('input', { type: 'checkbox', checked: picked.includes(d.id), disabled: !canManage, onChange: () => toggle(d.id) }),
              deptPath(d.id, byId)))),
          h('p', { className: 'gv-hint' }, t('grant.self')),
          canManage ? h('button', { type: 'button', className: 'gv-btn', 'data-primary': '1', onClick: save }, t('grant.save')) : null)
          : h('p', { className: 'gv-hint' }, t('grant.none')),
        h('div', null, h(Msg, { msg })))
    }

    // 标签字典：与对象授权不同，这里只维护标签本身；打标入口在对象各自页面（本通道只交 API）。
    function TagsPanel(props) {
      const { t } = props
      const [state, setState] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState({ name: '', color: '' })
      const [editing, setEditing] = React.useState(null)
      const [pendingDelete, setPendingDelete] = React.useState('')

      const load = React.useCallback(() => {
        api('GET', '/__aipaddle/api/tags')
          .then(d => { setState(d); setMsg(null) })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }, [])
      React.useEffect(() => { load() }, [load])

      const canManage = !!(state && state.canManage)
      const canDelete = !!(state && state.canDelete)
      const payload = x => {
        const body = { name: x.name }
        if (x.color) body.color = x.color
        return body
      }
      const done = text => { setMsg({ kind: 'ok', text: text || t('saved') }); setPendingDelete(''); load() }
      const failed = e => setMsg({ kind: 'error', text: e.message })

      const add = () => {
        if (!form.name.trim()) { setMsg({ kind: 'error', text: t('error.required') }); return }
        setMsg({ kind: 'info', text: t('saving') })
        api('POST', '/__aipaddle/api/tags', payload(form))
          .then(() => { setForm({ name: '', color: '' }); done() })
          .catch(failed)
      }
      const save = () => {
        if (!editing) return
        if (!editing.name.trim()) { setMsg({ kind: 'error', text: t('error.required') }); return }
        setMsg({ kind: 'info', text: t('saving') })
        api('PATCH', `/__aipaddle/api/tags/${editing.id}`, payload(editing))
          .then(() => { setEditing(null); done() })
          .catch(failed)
      }
      const remove = (id) => {
        if (pendingDelete !== id) { setPendingDelete(id); return }
        setMsg({ kind: 'info', text: t('saving') })
        api('DELETE', `/__aipaddle/api/tags/${id}`)
          .then(() => done())
          .catch(failed)
      }

      const rows = (state && state.tags) || []
      return h('div', null,
        h('p', { className: 'gv-hint' }, t('tag.hint')),
        canManage ? h('div', { className: 'gv-edit' },
          h('input', { className: 'gv-in', placeholder: t('tag.name'), 'aria-label': t('tag.name'), value: form.name, onChange: e => setForm({ ...form, name: e.target.value }) }),
          h('input', { className: 'gv-in', placeholder: '#RRGGBB', 'aria-label': t('tag.color'), value: form.color, onChange: e => setForm({ ...form, color: e.target.value }) }),
          h('button', { type: 'button', className: 'gv-btn', 'data-primary': '1', 'data-testid': 'tag-create', onClick: add }, t('tag.add'))) : null,
        !state ? h('p', { className: 'gv-hint' }, t('loading'))
          : rows.length === 0 ? h('p', { className: 'gv-hint' }, t('tag.empty'))
            : rows.map(tag => editing && editing.id === tag.id
              ? h('div', { className: 'gv-row', key: tag.id, 'data-testid': `tag-row-${tag.id}` },
                h('input', { className: 'gv-in', 'aria-label': t('tag.name'), value: editing.name, onChange: e => setEditing({ ...editing, name: e.target.value }) }),
                h('input', { className: 'gv-in', placeholder: '#RRGGBB', 'aria-label': t('tag.color'), value: editing.color, onChange: e => setEditing({ ...editing, color: e.target.value }) }),
                h('button', { type: 'button', className: 'gv-btn', 'data-primary': '1', onClick: save }, t('tag.save')),
                h('button', { type: 'button', className: 'gv-btn', onClick: () => setEditing(null) }, t('dept.cancel')))
              : h('div', { className: 'gv-row', key: tag.id, 'data-testid': `tag-row-${tag.id}` },
                h('span', { className: 'gv-name' },
                  h('span', { 'aria-hidden': 'true', style: { display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', marginRight: '8px', background: tag.color || 'transparent', border: tag.color ? 'none' : '1px solid currentColor' } }),
                  tag.name),
                canManage ? h('button', { type: 'button', className: 'gv-btn', onClick: () => { setEditing({ id: tag.id, name: tag.name, color: tag.color || '' }); setPendingDelete('') } }, t('tag.edit')) : null,
                canDelete ? h('button', { type: 'button', className: 'gv-btn', 'data-testid': `tag-delete-${tag.id}`, 'data-armed': pendingDelete === tag.id ? '1' : '0', onClick: () => remove(tag.id) }, pendingDelete === tag.id ? t('tag.deleteConfirm') : t('tag.delete')) : null)),
        canDelete ? h('p', { className: 'gv-hint' }, t('tag.deleteHint')) : null,
        h('div', null, h(Msg, { msg })))
    }

    // 分享页签：属主发起、管理员/指定审批人处理、属主或管理员撤回；可见性判据在网关 shares.ts。
    function SharesPanel(props) {
      const { t, data } = props
      const byId = React.useMemo(() => new Map(data.departments.map(d => [d.id, d])), [data])
      const members = data.members ?? []
      const byMember = React.useMemo(() => new Map(members.map(m => [m.id, m])), [members])
      const [type, setType] = React.useState('project')
      const [objects, setObjects] = React.useState(null)
      const [objectId, setObjectId] = React.useState('')
      const [byIdInput, setByIdInput] = React.useState('')
      const [state, setState] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState({ scope: 'explicit', departmentId: '', granteeUserId: '', approverUserId: '' })
      const [note, setNote] = React.useState('')

      React.useEffect(() => {
        let live = true
        setObjects(null); setState(null); setObjectId('')
        const path = type === 'project' ? '/__aipaddle/api/projects' : '/__aipaddle/api/kb/documents'
        api('GET', path)
          .then(d => {
            if (!live) return
            const rows = type === 'project' ? d.projects ?? [] : d.documents ?? []
            setObjects(rows.map(x => ({ id: x.id, label: type === 'project' ? x.name : x.title })))
          })
          .catch(e => { if (live) { setObjects([]); setMsg({ kind: 'error', text: e.message }) } })
        return () => { live = false }
      }, [type])

      const open = (id) => {
        if (!id) { setMsg({ kind: 'error', text: t('error.required') }); return }
        setMsg({ kind: 'info', text: t('loading') })
        const req = shareReq('open', type, id)
        api(req.method, req.path)
          .then(d => { setState(d); setObjectId(id); setMsg(null) })
          .catch(e => { setState(null); setMsg({ kind: 'error', text: e.message }) })
      }
      const refresh = () => { if (objectId) open(objectId) }

      const submit = () => {
        if (!state) return
        if (form.scope === 'department' && !form.departmentId) { setMsg({ kind: 'error', text: t('error.required') }); return }
        if (form.scope === 'explicit' && !form.granteeUserId) { setMsg({ kind: 'error', text: t('error.required') }); return }
        const body = { scope: form.scope }
        if (form.scope === 'department') body.departmentId = form.departmentId
        if (form.scope === 'explicit') body.granteeUserId = form.granteeUserId
        if (form.approverUserId) body.approverUserId = form.approverUserId
        setMsg({ kind: 'info', text: t('saving') })
        const req = shareReq('create', type, state.resourceId, body)
        api(req.method, req.path, req.body)
          .then(d => {
            setMsg({ kind: 'ok', text: d.status === 'approved' ? t('saved') : t('share.pendingHint') })
            setForm({ scope: 'explicit', departmentId: '', granteeUserId: '', approverUserId: '' })
            refresh()
          })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const decide = (id, decision) => {
        setMsg({ kind: 'info', text: t('saving') })
        const req = shareReq('decide', id, null, { decision, note: note.trim() || undefined })
        api(req.method, req.path, req.body)
          .then(() => { setNote(''); setMsg({ kind: 'ok', text: t('saved') }); refresh() })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const revoke = (id) => {
        setMsg({ kind: 'info', text: t('saving') })
        const req = shareReq('revoke', id)
        api(req.method, req.path, req.body)
          .then(() => { setMsg({ kind: 'ok', text: t('saved') }); refresh() })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }

      const who = (id) => (byMember.get(id) || {}).name || id
      const scopeLabel = (s) => s.scope === 'org' ? t('share.scope.org')
        : s.scope === 'department' ? `${t('share.scope.department')}：${deptPath(s.departmentId, byId) || s.departmentId}`
          : `${t('share.scope.explicit')}：${who(s.granteeUserId)}`
      const statusLabel = (s) => s.status === 'pending' ? t('share.status.pending')
        : s.status === 'approved' ? t('share.status.approved') : t('share.status.revoked')
      const canRevoke = (s) => !!state && (state.owned || data.canManage) && (s.status === 'pending' || s.status === 'approved')

      const rows = (state && state.shares) || []
      return h('div', null,
        h('p', { className: 'gv-hint' }, t('share.hint')),
        h('div', { className: 'gv-edit' },
          h('select', { className: 'gv-in', 'aria-label': t('grant.type'), value: type, onChange: e => { setType(e.target.value); setMsg(null) } },
            TYPES.map(x => h('option', { key: x, value: x }, t(`grant.type.${x}`)))),
          h('select', { className: 'gv-in', 'aria-label': t('grant.object'), value: objectId, onChange: e => open(e.target.value) },
            h('option', { value: '' }, objects === null ? t('loading') : t('grant.pick')),
            (objects ?? []).map(o => h('option', { key: o.id, value: o.id }, o.label)))),
        h('div', { className: 'gv-edit' },
          h('input', { className: 'gv-in', placeholder: t('grant.byId'), 'aria-label': t('grant.byId'), value: byIdInput, onChange: e => setByIdInput(e.target.value) }),
          h('button', { type: 'button', className: 'gv-btn', onClick: () => open(byIdInput.trim()) }, t('grant.open'))),
        state ? h('div', null,
          state.canRequest ? h('div', null,
            h('p', { className: 'gv-hint' }, t('share.hint')),
            h('div', { className: 'gv-edit' },
              h('select', { className: 'gv-in', 'data-testid': 'share-scope', 'aria-label': t('share.scope'), value: form.scope, onChange: e => setForm({ ...form, scope: e.target.value }) },
                h('option', { value: 'org' }, t('share.scope.org')),
                h('option', { value: 'department' }, t('share.scope.department')),
                h('option', { value: 'explicit' }, t('share.scope.explicit'))),
              form.scope === 'department' ? h('select', { className: 'gv-in', 'data-testid': 'share-department', 'aria-label': t('share.scope.department'), value: form.departmentId, onChange: e => setForm({ ...form, departmentId: e.target.value }) },
                h('option', { value: '' }, t('grant.pick')),
                data.departments.map(d => h('option', { key: d.id, value: d.id }, deptPath(d.id, byId)))) : null,
              form.scope === 'explicit' ? h('select', { className: 'gv-in', 'data-testid': 'share-member', 'aria-label': t('share.member'), value: form.granteeUserId, onChange: e => setForm({ ...form, granteeUserId: e.target.value }) },
                h('option', { value: '' }, t('grant.pick')),
                members.filter(m => m.id !== (data.me && data.me.id)).map(m => h('option', { key: m.id, value: m.id }, m.name))) : null,
              h('select', { className: 'gv-in', 'data-testid': 'share-approver', 'aria-label': t('share.approver'), value: form.approverUserId, onChange: e => setForm({ ...form, approverUserId: e.target.value }) },
                h('option', { value: '' }, t('share.approver')),
                members.filter(m => m.id !== (data.me && data.me.id)).map(m => h('option', { key: m.id, value: m.id }, m.name))),
              h('button', { type: 'button', className: 'gv-btn', 'data-primary': '1', 'data-testid': 'share-submit', onClick: submit }, t('share.submit'))))
            : h('p', { className: 'gv-hint' }, t('share.ownerOnly')),
          state.canApprove ? h('div', { className: 'gv-edit' },
            h('input', { className: 'gv-in', 'data-testid': 'share-note', placeholder: t('share.note'), 'aria-label': t('share.note'), value: note, onChange: e => setNote(e.target.value) })) : null,
          rows.length === 0 ? h('p', { className: 'gv-hint' }, t('share.empty'))
            : rows.map(s => h('div', { className: 'gv-row', key: s.id, 'data-testid': `share-row-${s.id}` },
              h('span', { className: 'gv-name' }, scopeLabel(s)),
              h('span', { className: 'gv-sub' }, statusLabel(s)),
              s.status === 'pending' && state.canApprove ? h('button', { type: 'button', className: 'gv-btn', 'data-primary': '1', 'data-testid': `share-approve-${s.id}`, onClick: () => decide(s.id, 'approve') }, t('share.approve')) : null,
              s.status === 'pending' && state.canApprove ? h('button', { type: 'button', className: 'gv-btn', 'data-testid': `share-reject-${s.id}`, onClick: () => decide(s.id, 'reject') }, t('share.reject')) : null,
              canRevoke(s) ? h('button', { type: 'button', className: 'gv-btn', 'data-testid': `share-revoke-${s.id}`, onClick: () => revoke(s.id) }, t('share.revoke')) : null)))
          : h('p', { className: 'gv-hint' }, t('grant.none')),
        h('div', null, h(Msg, { msg })))
    }

    function Page(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [err, setErr] = React.useState(null)
      const [tab, setTab] = React.useState('dept')
      const load = React.useCallback(() => {
        api('GET', '/__aipaddle/api/org/departments')
          .then(d => { setData(d); setErr(null) })
          .catch(e => setErr(e.message))
      }, [])
      React.useEffect(() => { load() }, [load])

      const tabs = [
        { key: 'dept', label: t('tab.dept') },
        { key: 'members', label: t('tab.members') },
        { key: 'grants', label: t('tab.grants') },
        { key: 'tags', label: t('tab.tags') },
        { key: 'shares', label: t('tab.shares') },
      ]

      return h('div', { 'data-testid': 'governance-page' },
        h('style', null, CSS),
        h('div', { className: 'gv-tabs' }, tabs.map(x => h('button', {
          key: x.key, type: 'button', className: 'gv-tab', 'data-on': tab === x.key ? '1' : '0',
          'data-testid': `governance-tab-${x.key}`, onClick: () => setTab(x.key),
        }, x.label))),
        h('div', { className: 'gv-bar' },
          h('button', { type: 'button', className: 'gv-btn', onClick: load }, t('refresh'))),
        err ? h('p', { role: 'alert', 'data-testid': 'governance-error' }, `${t('load.error')}：${err}`)
          : !data ? h('p', { className: 'gv-hint' }, t('loading'))
            : tab === 'dept' ? h(DeptPanel, { t, data, reload: load })
              : tab === 'members' ? h(MembersPanel, { t, data, reload: load })
                : tab === 'grants' ? h(GrantsPanel, { t, data, reload: load })
                  : tab === 'tags' ? h(TagsPanel, { t })
                    : h(SharesPanel, { t, data }))
    }

    return {
      inject: ['locale'],
      // 纯逻辑导出给 node --test；浏览器侧只用 apply。
      __internals: { buildDeptTree, subtreeIds, deptPath, shareReq },
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'aipaddle-governance: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.inject(['aipaddleOrg'], (scope) => {
          scope.effect(() => scope.aipaddleOrg.subpages.register({
            id: 'governance',
            label: () => t('title'),
            hint: () => t('subtitle'),
            roles: READ_ROLES,
            render: () => h(Page, { t }),
          }), 'aipaddle-governance: subpage')
        })
      },
    }
  },
})

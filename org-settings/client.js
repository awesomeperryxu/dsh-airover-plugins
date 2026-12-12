window.__ModuleLoader__.load({
  id: 'dsh-airover-org-settings',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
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
      manage: '成员管理',
      'members.title': '成员管理', 'members.subtitle': '本组织的成员、角色与状态。变更立即生效并记入审计。',
      'members.readonly': '审计员只读，修改需管理员操作。',
      'col.name': '姓名', 'col.email': '邮箱', 'col.role': '角色', 'col.status': '状态', 'col.lastActive': '最近活跃', 'col.action': '操作',
      'status.active': '在用', 'status.inactive': '已停用', disable: '停用', enable: '启用', you: '（我）', never: '未登录过',
      'add.title': '添加成员', 'add.name': '姓名', 'add.email': '邮箱', 'add.password': '初始密码（至少 8 位）', 'add.submit': '添加',
      close: '关闭', saving: '正在保存…', saved: '已保存', 'load.error': '成员列表加载失败',
      audit: '审计日志', 'audit.title': '审计日志', 'audit.subtitle': '登录、成员变更与账单导出记录，只增不改。',
      'audit.at': '时间', 'audit.actor': '操作人', 'audit.action': '动作', 'audit.target': '对象', 'audit.detail': '详情',
      'audit.more': '加载更多', 'audit.empty': '暂无记录', 'audit.error': '审计日志加载失败',
      'act.auth.login': '登录', 'act.auth.login_failed': '登录失败', 'act.auth.locked': '登录被锁定', 'act.auth.logout': '退出登录',
      'act.member.create': '添加成员', 'act.member.update': '修改成员', 'act.usage.export': '导出账单',
      'act.price.update': '修改模型单价', 'act.price.sync': '刷新价目',
      'act.kb.upload': '上传知识库文档', 'act.kb.delete': '删除知识库文档',
      'act.skill.create': '发布技能', 'act.skill.update': '修改技能', 'act.skill.delete': '删除技能',
      // 通用动作（数字员工等对话框共用；技能三页已迁至 knowledge）
      'sk.on': '已启用', 'sk.off': '已停用', 'sk.edit': '编辑', 'sk.enable': '启用', 'sk.disable': '停用', 'sk.delete': '删除', 'sk.cancel': '取消',
      agents: '数字员工', 'ag.title': '数字员工与团队', 'ag.subtitle': '管理员预置的岗位，每位成员都能在「智能体」里选到，新会话按岗位提示词与工具集运行。改动约 1 分钟内生效；已在跑的会话不受影响。',
      'ag.readonly': '以下数字员工由管理员预置，成员可直接选用。', 'ag.new': '新建数字员工',
      'ag.col.name': '名称', 'ag.col.team': '团队', 'ag.col.summary': '职责', 'ag.col.status': '状态', 'ag.col.version': '版本',
      'ag.name': '岗位名称（如：销售助理）', 'ag.team': '团队（可选，如：销售部）', 'ag.summary': '职责说明（显示在预设卡片上）',
      'ag.prompt': '角色提示词（选填；不填则按名称与职责自动生成）', 'ag.confirmDelete': '确定删除这个数字员工？已开的会话不受影响，之后新会话将选不到它。',
      'ag.empty': '组织还没有预置数字员工', 'ag.error': '数字员工加载失败', 'ag.save': '保存',
      'act.agent.create': '新建数字员工', 'act.agent.update': '修改数字员工', 'act.agent.delete': '删除数字员工',
      'act.task.create': '新建任务', 'act.task.update': '修改任务', 'act.task.delete': '删除任务',
      'act.project.create': '新建项目', 'act.project.update': '修改项目', 'act.project.delete': '删除项目',
      'act.milestone.create': '添加里程碑', 'act.milestone.update': '修改里程碑', 'act.milestone.delete': '删除里程碑',
      pm: '项目',
      wf: '工作流',
      'act.notify.delivery.retry': '重试通知投递',
      'act.notify.channel.create': '新建通知渠道', 'act.notify.channel.update': '修改通知渠道',
      'act.notify.channel.delete': '删除通知渠道', 'act.notify.channel.test': '试发通知渠道',
      'act.copilot.token.create': '签发 Copilot 令牌', 'act.copilot.token.update': '修改 Copilot 令牌',
      'act.copilot.token.rotate': '重置 Copilot 令牌', 'act.copilot.token.delete': '删除 Copilot 令牌', 'act.copilot.answer': 'Copilot 对外回答',
      'act.workflow.create': '新建工作流', 'act.workflow.update': '修改工作流', 'act.workflow.delete': '删除工作流', 'act.workflow.run': '运行工作流',
      'col.wecom': '企微账号', 'col.wecomNone': '未绑定',
      'act.wecom.settings.update': '修改企微登录配置', 'act.member.wecom_bind': '绑定成员企微账号', 'act.auth.wecom_unbound': '企微扫码未绑定',
      'act.wecom.sync': '同步企微通讯录', 'act.member.wecom_deactivate': '通讯录同步自动停用成员',
      'act.member.wecom_create': '通讯录同步建号', 'act.wecom.sync.create': '通讯录批量建号', 'act.wecom.sync.ignore': '通讯录忽略成员',
      'version': '上游版本', 'version.title': '上游版本中心',
      'version.subtitle': '把分叉补丁重放到上游新版本：先构建候选镜像，再手动切换。只有平台管理员可见。',
      'version.loadFailed': '版本状态加载失败',
      'version.current': '当前基线', 'version.ref': '分叉提交',
      'version.check': '检查上游', 'version.checked': '已拉取上游标签', 'version.neverChecked': '还没检查过上游版本', 'version.checkedAt': '检查于',
      'version.recommended': '推荐', 'version.behind': '落后 {n} 个提交', 'version.noNewCommits': '无新提交',
      'version.conflictOk': '补丁预检通过', 'version.conflictRisk': '补丁与上游冲突',
      'version.build': '构建候选', 'version.rebuild': '重新构建', 'version.buildStarted': '已开始构建，可以关掉窗口，构建在后台跑',
      'version.state.idle': '没有候选', 'version.state.running': '正在构建…', 'version.state.ready': '候选就绪', 'version.state.failed': '构建失败',
      'version.switch': '切换到此版本', 'version.switchConfirm': '确认切换（中断 {n} 个会话）', 'version.switched': '已切换，重建了 {n} 个会话容器',
      'version.log': '看构建日志', 'version.logHide': '收起日志', 'version.logEmpty': '还没有构建日志',
      'version.note': '构建要重打包运行时并重建镜像，约十几分钟；切换会重建正在运行的成员容器，进行中的对话会中断。',
      'version.confirmHint': '切换后成员下次发消息会自动用新镜像起容器。',
      'version.cancel': '取消',
      'act.platform_version.check': '检查上游版本', 'act.platform_version.build': '构建上游版本候选', 'act.platform_version.switch': '切换上游版本',
      center: '管理中心',
      'center.crumb': '组织 / 管理中心',
      'subpage.error': '这个子页加载失败，请关闭后重试；其他管理功能不受影响。',
      'center.tab.members': '成员', 'center.tab.more': '其他管理',
      'center.close': '关闭', 'center.manageMembers': '成员管理',
      'center.moreHint': '沿用原有管理弹窗，改动即时生效。',
      'center.agents': '数字员工', 'center.agentsHint': '本组织的数字员工与任务',
      'center.audit': '审计日志', 'center.auditHint': '登录、成员与账单记录',
    }
    const en = {
      panel: 'Organization', title: 'My organization',
      subtitle: 'Identity issued by the AIPaddle-DSH gateway. Sessions, files and model calls in this workspace belong to it.',
      member: 'Member', org: 'Organization', role: 'Role',
      loading: 'Loading identity…', error: 'Could not load identity. Refresh or sign in again.',
      'role.Admin': 'Admin', 'role.AIBP': 'AI business partner', 'role.User': 'Member', 'role.Auditor': 'Auditor',
      logout: 'Sign out',
      manage: 'Members',
      'members.title': 'Members', 'members.subtitle': 'Members, roles and status in this organization. Changes apply at once and are audited.',
      'members.readonly': 'Auditors have read-only access.',
      'col.name': 'Name', 'col.email': 'Email', 'col.role': 'Role', 'col.status': 'Status', 'col.lastActive': 'Last active', 'col.action': 'Action',
      'status.active': 'Active', 'status.inactive': 'Disabled', disable: 'Disable', enable: 'Enable', you: ' (you)', never: 'Never',
      'add.title': 'Add member', 'add.name': 'Name', 'add.email': 'Email', 'add.password': 'Initial password (8+ chars)', 'add.submit': 'Add',
      close: 'Close', saving: 'Saving…', saved: 'Saved', 'load.error': 'Could not load members',
      audit: 'Audit log', 'audit.title': 'Audit log', 'audit.subtitle': 'Sign-ins, member changes and bill exports. Append-only.',
      'audit.at': 'Time', 'audit.actor': 'Actor', 'audit.action': 'Action', 'audit.target': 'Target', 'audit.detail': 'Detail',
      'audit.more': 'Load more', 'audit.empty': 'No records', 'audit.error': 'Could not load audit log',
      'act.auth.login': 'Signed in', 'act.auth.login_failed': 'Sign-in failed', 'act.auth.locked': 'Sign-in locked', 'act.auth.logout': 'Signed out',
      'act.member.create': 'Added member', 'act.member.update': 'Changed member', 'act.usage.export': 'Exported bill',
      'act.price.update': 'Changed model price', 'act.price.sync': 'Refreshed prices',
      'act.kb.upload': 'Uploaded document', 'act.kb.delete': 'Deleted document',
      'act.skill.create': 'Published skill', 'act.skill.update': 'Changed skill', 'act.skill.delete': 'Deleted skill',
      'sk.on': 'Enabled', 'sk.off': 'Disabled', 'sk.edit': 'Edit', 'sk.enable': 'Enable', 'sk.disable': 'Disable', 'sk.delete': 'Delete', 'sk.cancel': 'Cancel',
      agents: 'Digital employees', 'ag.title': 'Digital employees & teams', 'ag.subtitle': 'Roles preset by the admin. Every member can pick them in the agent picker; new sessions run with the role prompt and toolset. Changes reach all members within about a minute; running conversations are unaffected.',
      'ag.readonly': 'These digital employees are preset by admins and are ready to use.', 'ag.new': 'New digital employee',
      'ag.col.name': 'Name', 'ag.col.team': 'Team', 'ag.col.summary': 'Responsibilities', 'ag.col.status': 'Status', 'ag.col.version': 'Version',
      'ag.name': 'Role name (e.g. Sales assistant)', 'ag.team': 'Team (optional, e.g. Sales)', 'ag.summary': 'Responsibilities (shown on the preset card)',
      'ag.prompt': 'Role prompt (optional; generated from name and responsibilities if empty)', 'ag.confirmDelete': 'Delete this digital employee? Open conversations are unaffected, but new ones will no longer offer it.',
      'ag.empty': 'No digital employees preset yet', 'ag.error': 'Could not load digital employees', 'ag.save': 'Save',
      'act.agent.create': 'Created digital employee', 'act.agent.update': 'Changed digital employee', 'act.agent.delete': 'Deleted digital employee',
      'act.task.create': 'Created task', 'act.task.update': 'Changed task', 'act.task.delete': 'Deleted task',
      'act.project.create': 'Created project', 'act.project.update': 'Changed project', 'act.project.delete': 'Deleted project',
      'act.milestone.create': 'Added milestone', 'act.milestone.update': 'Changed milestone', 'act.milestone.delete': 'Deleted milestone',
      pm: 'Projects',
      wf: 'Workflows',
      'act.notify.delivery.retry': 'Retried notification delivery',
      'act.notify.channel.create': 'Created notification channel', 'act.notify.channel.update': 'Changed notification channel',
      'act.notify.channel.delete': 'Deleted notification channel', 'act.notify.channel.test': 'Sent test notification',
      'act.copilot.token.create': 'Issued Copilot token', 'act.copilot.token.update': 'Changed Copilot token',
      'act.copilot.token.rotate': 'Rotated Copilot token', 'act.copilot.token.delete': 'Deleted Copilot token', 'act.copilot.answer': 'Copilot external answer',
      'act.workflow.create': 'Created workflow', 'act.workflow.update': 'Changed workflow', 'act.workflow.delete': 'Deleted workflow', 'act.workflow.run': 'Ran workflow',
      'col.wecom': 'WeCom', 'col.wecomNone': 'Not bound',
      'act.wecom.settings.update': 'Changed WeCom login settings', 'act.member.wecom_bind': 'Bound member WeCom account', 'act.auth.wecom_unbound': 'WeCom scan not bound',
      'act.wecom.sync': 'Synced WeCom directory', 'act.member.wecom_deactivate': 'Deactivated member on directory sync',
      'act.member.wecom_create': 'Created member on directory sync', 'act.wecom.sync.create': 'Batch-created members from directory', 'act.wecom.sync.ignore': 'Ignored directory member',
      'version': 'Upstream', 'version.title': 'Upstream versions',
      'version.subtitle': 'Replay the fork patches onto a new upstream tag: build a candidate image first, then switch manually. Platform admins only.',
      'version.loadFailed': 'Failed to load version status',
      'version.current': 'Current base', 'version.ref': 'Fork commit',
      'version.check': 'Check upstream', 'version.checked': 'Upstream tags fetched', 'version.neverChecked': 'Upstream not checked yet', 'version.checkedAt': 'Checked',
      'version.recommended': 'Recommended', 'version.behind': '{n} commits behind', 'version.noNewCommits': 'No new commits',
      'version.conflictOk': 'Patch preflight passed', 'version.conflictRisk': 'Patches conflict with upstream',
      'version.build': 'Build candidate', 'version.rebuild': 'Rebuild', 'version.buildStarted': 'Build started; you can close this window, it runs in the background',
      'version.state.idle': 'No candidate', 'version.state.running': 'Building…', 'version.state.ready': 'Candidate ready', 'version.state.failed': 'Build failed',
      'version.switch': 'Switch to this build', 'version.switchConfirm': 'Confirm switch ({n} sessions interrupted)', 'version.switched': 'Switched; recreated {n} session containers',
      'version.log': 'Show build log', 'version.logHide': 'Hide log', 'version.logEmpty': 'No build log yet',
      'version.note': 'A build repacks the runtime and rebuilds the image, about ten minutes; switching recreates running member containers, interrupting live conversations.',
      'version.confirmHint': 'After switching, members get the new image the next time a container starts.',
      'version.cancel': 'Cancel',
      'act.platform_version.check': 'Checked upstream versions', 'act.platform_version.build': 'Built upstream candidate', 'act.platform_version.switch': 'Switched upstream version',
      center: 'Admin center',
      'center.crumb': 'Organization / Admin center',
      'subpage.error': 'This subpage failed to load. Close it and try again; other admin features are unaffected.',
      'center.tab.members': 'Members', 'center.tab.more': 'More',
      'center.close': 'Close', 'center.manageMembers': 'Manage members',
      'center.moreHint': 'These open the existing management dialogs; changes take effect immediately.',
      'center.agents': 'Digital employees', 'center.agentsHint': 'Digital employees and tasks',
      'center.audit': 'Audit log', 'center.auditHint': 'Sign-ins, members and exports',
    }

    const STYLES = `
.apd-org-wrap { position: relative; }
.apd-ver-btn { color: var(--dsw-alias-label-secondary, inherit); }
.apd-ver-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; background: transparent; margin-left: 6px; margin-right: 2px; }
.apd-ver-dot[data-on="1"] { background: var(--apd-accent, #0091ff); box-shadow: 0 0 0 3px rgba(0,145,255,.18); }
.apd-org-btn { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; cursor: pointer; text-align: left; }
.apd-org-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-org-btn-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.apd-org-pop { position: absolute; left: 0; bottom: calc(100% + 8px); z-index: 50; width: 248px; padding: 16px; border-radius: 12px; background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base)); border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); box-shadow: 0 8px 32px rgba(0,0,0,.18); font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-primary); }
.apd-org-title { margin: 0 0 4px; font-size: 15px; font-weight: 500; }
.apd-org-subtitle { margin: 0 0 12px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-org-card { display: grid; grid-template-columns: 64px 1fr; gap: 6px 12px; }
.apd-org-k { color: var(--dsw-alias-label-secondary); }
.apd-org-v { font-weight: 500; overflow-wrap: anywhere; }
.apd-org-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.apd-org-actions form { margin: 0; }
.apd-org-primary { padding: 5px 12px; border-radius: 8px; border: 0; background: var(--dsw-alias-button-primary-fill, #0071df); color: #fff; font: inherit; cursor: pointer; }
.apd-m-mask { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 16px; background: rgba(0,0,0,.45); }
.apd-m-dialog { width: min(920px, 100%); max-height: calc(100vh - 32px); overflow: auto; padding: 28px; border-radius: 16px; background: var(--dsw-alias-bg-base, #fff); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); box-shadow: 0 24px 64px rgba(0,0,0,.3); font-size: 13px; }
.apd-s-dialog { display: flex; flex-direction: column; overflow: hidden; max-height: 86vh; }
.apd-s-body { overflow: auto; min-height: 120px; overflow-wrap: anywhere; }
.apd-m-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
.apd-m-head h2 { margin: 0; font-size: 18px; font-weight: 500; }
.apd-m-head p { margin: 4px 0 0; color: var(--dsw-alias-label-secondary); }
.apd-m-table { width: 100%; border-collapse: collapse; }
.apd-m-table th { text-align: left; font-weight: 400; color: var(--dsw-alias-label-secondary); padding: 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-m-table td { padding: 10px 8px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); vertical-align: middle; }
.apd-m-table select, .apd-m-add input, .apd-m-add select { padding: 5px 8px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-m-off { color: var(--dsw-alias-label-secondary); }
.apd-m-add { display: grid; grid-template-columns: 1fr 1.4fr 1.2fr auto auto; gap: 8px; align-items: center; margin-top: 24px; }
.apd-m-add h3 { grid-column: 1 / -1; margin: 0 0 4px; font-size: 14px; font-weight: 500; }
@media (max-width: 720px) { .apd-m-add { grid-template-columns: 1fr; } }
.apd-m-msg { margin-top: 12px; font-size: 12px; }
.apd-m-msg[data-kind=error] { color: #ef4444; }
.apd-u-num { text-align: right; font-variant-numeric: tabular-nums; }
.apd-u-bar { display: flex; gap: 8px; align-items: center; }
.apd-u-bar select, .apd-u-bar a { padding: 5px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; text-decoration: none; }
.apd-u-h3 { margin: 24px 0 8px; font-size: 14px; font-weight: 500; }
.apd-kb-hits { display: grid; gap: 10px; margin-top: 12px; }
.apd-kb-hit { padding: 10px 12px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); white-space: pre-wrap; line-height: 1.6; }
.apd-kb-hit b { font-weight: 500; }
.apd-kb-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.apd-kb-row input[type=text] { flex: 1; min-width: 200px; padding: 6px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-sk-form { display: grid; gap: 10px; margin-top: 20px; padding: 16px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-sk-form input, .apd-sk-form textarea { padding: 7px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-sk-form textarea { min-height: 220px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.6; }
.apd-sk-files { display: grid; gap: 8px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-sk-file { display: grid; gap: 8px; padding: 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-sk-file textarea { min-height: 110px; }
.apd-org-logout { margin-top: 14px; padding: 5px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; }
.apd-wf-bar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 12px; }
.apd-wf-bar input { padding: 6px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-wf-canvas { position: relative; overflow: auto; height: 440px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25)); background-color: var(--dsw-alias-bg-base, #fff); background-image: radial-gradient(var(--dsw-alias-border-primary, rgba(127,127,127,.28)) 1px, transparent 1px); background-size: 16px 16px; }
.apd-wf-inner { position: relative; }
.apd-wf-node { position: absolute; width: 168px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: var(--dsw-alias-bg-base, #fff); font-size: 12px; cursor: grab; user-select: none; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
.apd-wf-node[data-sel=true] { border-color: var(--apd-accent, #0091ff); box-shadow: 0 0 0 2px rgba(0,145,255,.35); }
.apd-wf-node b { display: block; font-weight: 500; margin-bottom: 2px; }
.apd-wf-node span { color: var(--dsw-alias-label-secondary); display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.apd-wf-port { position: absolute; right: -10px; top: 10px; width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.45)); background: var(--dsw-alias-bg-base, #fff); color: inherit; font-size: 10px; line-height: 1; cursor: pointer; display: grid; place-items: center; padding: 0; }
.apd-wf-port[data-when=false] { top: 36px; }
.apd-wf-port[data-on=true] { background: var(--dsw-alias-button-primary-fill, #0071df); color: #fff; border-color: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-wf-edges { margin: 10px 0 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.apd-wf-edges li { display: flex; justify-content: space-between; gap: 8px; align-items: center; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-wf-grid { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(220px, 1fr); gap: 16px; }
@media (max-width: 820px) { .apd-wf-grid { grid-template-columns: 1fr; } }
.apd-wf-panel { padding: 12px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); display: grid; gap: 8px; align-content: start; }
.apd-wf-panel h3 { margin: 0; font-size: 13px; font-weight: 500; }
.apd-wf-panel label { display: grid; gap: 4px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-wf-panel input, .apd-wf-panel select, .apd-wf-panel textarea { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-wf-panel textarea { min-height: 90px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; }
.apd-wf-out { white-space: pre-wrap; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); max-height: 260px; overflow: auto; }
.apd-pm-badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 12px; border: 1px solid color-mix(in srgb, currentColor 30%, transparent); background: color-mix(in srgb, currentColor 8%, transparent); }
.apd-pm-badge[data-state=on_track] { color: var(--dsw-alias-state-success-primary, #15803d); }
.apd-pm-badge[data-state=at_risk] { color: var(--dsw-alias-state-warn-primary, #b45309); }
.apd-pm-badge[data-state=overdue] { color: var(--dsw-alias-state-error-primary, #b91c1c); }
.apd-pm-badge[data-state=archived] { color: var(--dsw-alias-label-secondary); border-color: var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; }
.apd-pm-report { white-space: pre-wrap; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.7; padding: 12px 14px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); margin: 0; }
.apd-pm-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 16px; margin-top: 16px; }
@media (max-width: 820px) { .apd-pm-grid { grid-template-columns: 1fr; } }
.apd-pm-block { padding: 12px 14px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-c { position: fixed; inset: 0; z-index: 900; overflow: auto; background: var(--dsw-alias-bg-base, #fff); color: var(--dsw-alias-label-primary); font-size: 13px; }
.apd-c-inner { max-width: 1080px; margin: 0 auto; padding: 28px 32px 64px; }
.apd-c-crumb { margin: 0 0 10px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-c-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }
.apd-c-head h1 { margin: 0; font-size: 22px; font-weight: 500; letter-spacing: 0.01em; }
.apd-c-acts { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.apd-c-btn { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
.apd-c-btn:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-c-primary { background: var(--dsw-alias-button-primary-fill, #0071df); border-color: transparent; color: #fff; }
.apd-c-primary:hover { background: var(--dsw-alias-button-primary-hover, #005fb8); }
.apd-c-seg { display: flex; gap: 4px; border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); margin-bottom: 20px; overflow-x: auto; }
.apd-c-seg button { padding: 8px 14px; border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; cursor: pointer; border-bottom: 2px solid transparent; white-space: nowrap; }
.apd-c-seg button[data-on="1"] { color: var(--dsw-alias-label-primary); border-bottom-color: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-c-sub { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
.apd-c-sub h2 { margin: 0; font-size: 15px; font-weight: 500; }
.apd-c-sub span { font-size: 12px; }
.apd-c-bar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 16px; }
.apd-c-bar input[type=search] { flex: 1 1 240px; padding: 7px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; }
.apd-c-bar select, .apd-c-bar a { padding: 5px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; text-decoration: none; }
.apd-c-chip { padding: 5px 12px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; font-size: 12px; cursor: pointer; }
.apd-c-chip[data-on="1"] { border-color: var(--dsw-alias-button-primary-fill, #0071df); color: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-sc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; }
.apd-sc-card { display: grid; gap: 10px; padding: 16px; border-radius: 14px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); background: var(--dsw-alias-bg-elevated, transparent); }
.apd-sc-card[data-enabled="0"] { opacity: .62; }
.apd-sc-top { display: flex; gap: 10px; align-items: center; }
.apd-sc-icon { width: 32px; height: 32px; border-radius: 9px; display: grid; place-items: center; flex: none; font-weight: 600; font-size: 13px; color: #fff; background: linear-gradient(135deg, var(--dsw-alias-button-primary-fill, #0071df), #0091ff); }
.apd-sc-name { display: block; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; font-weight: 500; }
.apd-sc-meta { display: block; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.apd-sc-desc { margin: 0; font-size: 12.5px; line-height: 1.6; color: var(--dsw-alias-label-secondary); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; min-height: 3.2em; }
.apd-sc-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.12)); }
.apd-c-switch { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px 3px 6px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35)); background: transparent; color: inherit; font: inherit; font-size: 12px; cursor: pointer; }
.apd-c-switch i { width: 22px; height: 12px; border-radius: 999px; background: var(--dsw-alias-border-primary, rgba(127,127,127,.45)); position: relative; }
.apd-c-switch i::after { content: ''; position: absolute; top: 1px; left: 1px; width: 10px; height: 10px; border-radius: 50%; background: #fff; transition: transform .15s; }
.apd-c-switch[data-on="1"] { border-color: var(--dsw-alias-button-primary-fill, #0071df); color: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-c-switch[data-on="1"] i { background: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-c-switch[data-on="1"] i::after { transform: translateX(10px); }
.apd-c-av { width: 24px; height: 24px; border-radius: 50%; display: inline-grid; place-items: center; flex: none; font-size: 11px; font-weight: 600; color: #fff; background: var(--apd-accent, #0091ff); }
.apd-c-pill { display: inline-block; padding: 1px 8px; border-radius: 999px; font-size: 12px; border: 1px solid color-mix(in srgb, currentColor 30%, transparent); background: color-mix(in srgb, currentColor 8%, transparent); }
.apd-c-pill[data-role=Admin] { color: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-c-pill[data-role=AIBP] { color: #b45309; }
.apd-c-pill[data-role=Auditor] { color: var(--dsw-alias-label-secondary); }
.apd-c-track { position: relative; height: 6px; border-radius: 999px; background: var(--dsw-alias-border-primary, rgba(127,127,127,.2)); overflow: hidden; }
.apd-c-fill { position: absolute; inset: 0 auto 0 0; border-radius: 999px; background: var(--dsw-alias-button-primary-fill, #0071df); }
.apd-c-name { display: flex; align-items: center; gap: 8px; }
.apd-c-more { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
.apd-c-more button { display: grid; gap: 4px; padding: 14px 16px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.apd-c-more button:hover { background: var(--dsw-alias-bg-hover, rgba(127,127,127,.12)); }
.apd-c-more b { font-weight: 500; font-size: 13.5px; }
.apd-c-more span { font-size: 12px; color: var(--dsw-alias-label-secondary); }
@media (max-width: 720px) { .apd-c-inner { padding: 18px 16px 48px; } }
@media (max-width: 720px) {
  .apd-s-dialog { max-height: 92vh; }
  .apd-s-body table { display: block; overflow-x: auto; white-space: nowrap; }
}
`


    // 组织子页注册表：其他客户端插件经 ctx.inject(['aipaddleOrg']) 取用，
    // 不必改本文件就能把自己的页面挂进管理中心。
    function createSubpageRegistry() {
      const items = new Map()
      const listeners = new Set()
      const emit = () => { for (const fn of listeners) fn() }
      return {
        register(entry) {
          if (!entry || typeof entry.id !== 'string' || entry.id === '') throw new Error('subpage.id 必填')
          if (typeof entry.render !== 'function') throw new Error('subpage.render 必填')
          if (typeof entry.label !== 'function') throw new Error('subpage.label 必填')
          if (entry.tab !== undefined && typeof entry.tab !== 'boolean') throw new Error('subpage.tab 必须是布尔值')
          if (items.has(entry.id)) throw new Error(`子页 id 重复：${entry.id}`)
          items.set(entry.id, entry)
          emit()
          return () => { if (items.get(entry.id) === entry) { items.delete(entry.id); emit() } }
        },
        list() { return [...items.values()] },
        subscribe(fn) { listeners.add(fn); return () => { listeners.delete(fn) } },
      }
    }

    function useSubpages(registry) {
      const [items, setItems] = React.useState(() => registry.list())
      React.useEffect(() => registry.subscribe(() => setItems(registry.list())), [registry])
      return items
    }

    let mePromise
    const readMe = () => mePromise ??= fetch('/aipaddle/org/me', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .catch(() => { mePromise = undefined; return null })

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

    const ROLE_KEYS = ['Admin', 'AIBP', 'User', 'Auditor']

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

    function MembersDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState({ name: '', email: '', password: '', role: 'User' })
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/org/members').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('load.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = (fn) => { setMsg({ kind: 'info', text: t('saving') }); fn().then(() => { setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const update = (id, patch) => act(() => api('PATCH', `/__aipaddle/api/org/members/${id}`, patch))
      const bindWecom = (id, userid) => act(() => api('PUT', `/__aipaddle/api/org/members/${id}/wecom`, { userid: userid || null }))
      const add = e => { e.preventDefault(); act(() => api('POST', '/__aipaddle/api/org/members', form).then(() => setForm({ name: '', email: '', password: '', role: 'User' }))) }
      const fmt = iso => iso ? new Date(iso).toLocaleString() : t('never')
      const rows = (data?.members ?? []).map(m => {
        const self = m.id === data.me
        const locked = self || !data.canWrite
        return h('tr', { key: m.id, 'data-testid': `member-row-${m.email}` },
          h('td', null, m.name, self ? t('you') : ''),
          h('td', null, m.email),
          h('td', null, data.canWrite
            ? h('input', { defaultValue: m.wecomUserid ?? '', placeholder: t('col.wecomNone'), maxLength: 64,
                'aria-label': `${m.name} ${t('col.wecom')}`, 'data-testid': `member-wecom-${m.email}`,
                onBlur: e => { const v = e.target.value.trim(); if (v !== (m.wecomUserid ?? '')) bindWecom(m.id, v) },
                onKeyDown: e => { if (e.key === 'Enter') e.target.blur() } })
            : h('span', { className: m.wecomUserid ? '' : 'apd-m-off' }, m.wecomUserid ?? t('col.wecomNone'))),
          h('td', null, h('select', { value: m.role, disabled: locked, 'aria-label': `${m.name} ${t('col.role')}`, onChange: e => update(m.id, { role: e.target.value }) },
            ROLE_KEYS.map(r => h('option', { key: r, value: r }, t(`role.${r}`))))),
          h('td', { className: m.status === 'active' ? '' : 'apd-m-off' }, t(`status.${m.status}`)),
          h('td', { className: 'apd-m-off' }, fmt(m.lastActiveAt)),
          h('td', null, locked ? null : h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => update(m.id, { status: m.status === 'active' ? 'inactive' : 'active' }) },
            m.status === 'active' ? t('disable') : t('enable'))))
      })
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('members.title'), 'data-testid': 'aipaddle-members-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('members.title')), h('p', null, data && !data.canWrite ? t('members.readonly') : t('members.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['name', 'email', 'wecom', 'role', 'status', 'lastActive', 'action'].map(k => h('th', { key: k }, t(`col.${k}`))))),
            h('tbody', null, rows)),
          data?.canWrite ? h('form', { className: 'apd-m-add', onSubmit: add, 'data-testid': 'aipaddle-add-member' },
            h('h3', null, t('add.title')),
            h('input', { required: true, placeholder: t('add.name'), 'aria-label': t('add.name'), value: form.name, onChange: e => setForm({ ...form, name: e.target.value }) }),
            h('input', { required: true, type: 'email', placeholder: t('add.email'), 'aria-label': t('add.email'), value: form.email, onChange: e => setForm({ ...form, email: e.target.value }) }),
            h('input', { required: true, type: 'password', minLength: 8, placeholder: t('add.password'), 'aria-label': t('add.password'), value: form.password, onChange: e => setForm({ ...form, password: e.target.value }) }),
            h('select', { value: form.role, 'aria-label': t('col.role'), onChange: e => setForm({ ...form, role: e.target.value }) }, ROLE_KEYS.map(r => h('option', { key: r, value: r }, t(`role.${r}`)))),
            h('button', { type: 'submit', className: 'apd-org-primary' }, t('add.submit'))) : null,
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null)),
        document.body)
    }

    const fmtAt = iso => iso ? new Date(iso).toLocaleString() : '—'

    function AuditDialog(props) {
      const t = props.t
      const [items, setItems] = React.useState([])
      const [next, setNext] = React.useState(undefined)
      const [err, setErr] = React.useState(null)
      const load = before => api('GET', `/__aipaddle/api/org/audit?limit=50${before ? `&before=${before}` : ''}`)
        .then(d => { setItems(prev => before ? prev.concat(d.items) : d.items); setNext(d.next) })
        .catch(e => setErr(`${t('audit.error')}：${e.message}`))
      React.useEffect(() => { load(null) }, [])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const label = a => { const k = `act.${a}`; const v = t(k); return v === k ? a : v }
      const detail = it => {
        const d = it.detail || {}
        const parts = []
        if (d.role) parts.push(`${t('col.role')}：${t(`role.${d.role}`)}`)
        if (d.status) parts.push(`${t('col.status')}：${t(`status.${d.status}`)}`)
        if (d.email && !it.target) parts.push(d.email)
        if (d.month) parts.push(d.month)
        if (d.ip) parts.push(`IP ${d.ip}`)
        return parts.join(' · ')
      }
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('audit.title'), 'data-testid': 'aipaddle-audit-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('audit.title')), h('p', null, t('audit.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          err ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, err) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['at', 'actor', 'action', 'target', 'detail'].map(k => h('th', { key: k }, t(`audit.${k}`))))),
            h('tbody', null, items.map(it => h('tr', { key: it.id, 'data-testid': `audit-row-${it.action}` },
              h('td', { className: 'apd-m-off', style: { whiteSpace: 'nowrap' } }, new Date(it.at).toLocaleString()),
              h('td', null, it.actor ? it.actor.name : '—'),
              h('td', null, label(it.action)),
              h('td', null, it.target ? `${it.target.name}（${it.target.email}）` : '—'),
              h('td', { className: 'apd-m-off' }, detail(it)))))),
          next === null && items.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('audit.empty')) : null,
          next ? h('button', { type: 'button', className: 'apd-org-logout', 'data-testid': 'aipaddle-audit-more', onClick: () => load(next) }, t('audit.more')) : null)),
        document.body)
    }

    function AgentsDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/agents').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('ag.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = p => { setMsg({ kind: 'info', text: t('saving') }); p.then(() => { setMsg({ kind: 'info', text: t('saved') }); setForm(null); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const save = e => {
        e.preventDefault()
        act(form.id
          ? api('PATCH', `/__aipaddle/api/agents/${form.id}`, { name: form.name, team: form.team, summary: form.summary, prompt: form.prompt })
          : api('POST', '/__aipaddle/api/agents', { name: form.name, team: form.team, summary: form.summary, prompt: form.prompt }))
      }
      const manage = data?.canManage
      const cols = manage ? ['name', 'team', 'summary', 'status', 'version'] : ['name', 'team', 'summary']
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('ag.title'), 'data-testid': 'aipaddle-agents-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('ag.title')), h('p', null, data && !manage ? t('ag.readonly') : t('ag.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              manage ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-agents-new', onClick: () => setForm({ name: '', team: '', summary: '', prompt: '' }) }, t('ag.new')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, cols.map(k => h('th', { key: k }, t(`ag.col.${k}`))), manage ? h('th', null, t('col.action')) : null)),
            h('tbody', null, (data?.agents ?? []).map(a => h('tr', { key: a.id, 'data-testid': `agent-row-${a.name}` },
              h('td', null, a.name),
              h('td', { className: 'apd-m-off' }, a.team || '—'),
              h('td', null, a.summary),
              manage ? h('td', { className: a.enabled ? '' : 'apd-m-off' }, t(a.enabled ? 'sk.on' : 'sk.off')) : null,
              manage ? h('td', { className: 'apd-m-off' }, `v${a.version}`) : null,
              manage ? h('td', null, h('div', { className: 'apd-u-bar' },
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm({ id: a.id, name: a.name, team: a.team ?? '', summary: a.summary, prompt: a.prompt }) }, t('sk.edit')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => act(api('PATCH', `/__aipaddle/api/agents/${a.id}`, { enabled: !a.enabled })) }, t(a.enabled ? 'sk.disable' : 'sk.enable')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => { if (window.confirm(t('ag.confirmDelete'))) act(api('DELETE', `/__aipaddle/api/agents/${a.id}`)) } }, t('sk.delete')))) : null)))),
          data && data.agents.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('ag.empty')) : null,
          form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-agents-form' },
            h('input', { required: true, placeholder: t('ag.name'), 'aria-label': t('ag.name'), value: form.name, maxLength: 20, onChange: e => setForm({ ...form, name: e.target.value }) }),
            h('input', { placeholder: t('ag.team'), 'aria-label': t('ag.team'), value: form.team, maxLength: 20, onChange: e => setForm({ ...form, team: e.target.value }) }),
            h('input', { required: true, placeholder: t('ag.summary'), 'aria-label': t('ag.summary'), value: form.summary, maxLength: 200, onChange: e => setForm({ ...form, summary: e.target.value }) }),
            h('textarea', { placeholder: t('ag.prompt'), 'aria-label': t('ag.prompt'), value: form.prompt, maxLength: 4000, style: { minHeight: 120 }, onChange: e => setForm({ ...form, prompt: e.target.value }) }),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'submit', className: 'apd-org-primary' }, t('ag.save')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('sk.cancel')))) : null)),
        document.body)
    }

    function VersionDialog(props) {
      const t = props.t
      const tf = (key, vars) => String(t(key)).replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] != null ? String(vars[k]) : ''))
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [busy, setBusy] = React.useState('')
      const [confirming, setConfirming] = React.useState(false)
      const [logs, setLogs] = React.useState(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/version').then(d => { setData(d); return d })
        .catch(e => { setMsg({ kind: 'error', text: `${t('version.loadFailed')}：${e.message}` }); return null }), [])
      React.useEffect(() => { load() }, [load])
      const running = data?.build?.state === 'running'
      // 构建在后台跑，面板开着时每 5 秒看一次状态
      React.useEffect(() => {
        if (!running) return
        const id = setInterval(() => { load() }, 5000)
        return () => clearInterval(id)
      }, [running, load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const run = (name, p, okText) => {
        setBusy(name); setMsg(null)
        p.then(d => { setMsg({ kind: 'info', text: typeof okText === 'function' ? okText(d) : okText }); return load() })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
          .finally(() => { setBusy(''); setConfirming(false); if (props.onChanged) props.onChanged() })
      }
      const b = data?.build
      const recommended = (data?.upstream?.tags ?? []).find(x => x.recommended)
      const check = () => run('check', api('POST', '/__aipaddle/api/version/check'), t('version.checked'))
      const buildIt = () => recommended && run('build', api('POST', '/__aipaddle/api/version/build', { tag: recommended.tag }), t('version.buildStarted'))
      const switchIt = () => run('switch', api('POST', '/__aipaddle/api/version/switch'), d => tf('version.switched', { n: d.containers }))
      const toggleLog = () => {
        if (logs) { setLogs(null); return }
        api('GET', '/__aipaddle/api/version/log').then(d => setLogs(d.lines)).catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('version.title'), 'data-testid': 'aipaddle-version-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('version.title')), h('p', null, t('version.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status', 'data-testid': 'aipaddle-version-msg' }, msg.text) : null,
          !data ? h('p', null, t('loading')) : h(React.Fragment, null,
            h('div', { className: 'apd-org-card' },
              h('span', { className: 'apd-org-k' }, t('version.current')),
              h('span', { className: 'apd-org-v', 'data-testid': 'aipaddle-version-base' }, data.current.base || '—'),
              h('span', { className: 'apd-org-k' }, t('version.ref')),
              h('span', { className: 'apd-org-v' }, (data.current.ref || '—').slice(0, 10))),
            h('p', { className: 'apd-m-off', style: { margin: '12px 0 0', fontSize: 12 } },
              data.upstream ? `${t('version.checkedAt')} ${new Date(data.upstream.checkedAt).toLocaleString()}` : t('version.neverChecked')),
            data.upstream?.tags?.length ? h('div', { style: { marginTop: 8 } }, data.upstream.tags.slice(0, 8).map(x => h('div', { key: x.tag, style: { display: 'flex', gap: 8, alignItems: 'center', padding: '4px 0', fontSize: 13 } },
              h('span', { style: { flex: 1 } }, x.tag),
              x.behind === 0 ? h('span', { className: 'apd-m-off' }, t('version.noNewCommits')) : h('span', { className: 'apd-m-off' }, tf('version.behind', { n: x.behind })),
              x.recommended ? h('span', { style: { color: 'var(--apd-accent-text, #56c2ff)', fontSize: 12 } }, t('version.recommended')) : null))) : null,
            data.upstream ? h('p', { style: { margin: '8px 0 0', fontSize: 12, color: data.upstream.conflictRisk ? '#c0392b' : 'inherit' }, 'data-testid': 'aipaddle-version-conflict' },
              data.upstream.conflictRisk ? `${t('version.conflictRisk')}：${data.upstream.conflictDetail}` : t('version.conflictOk')) : null,
            h('div', { className: 'apd-u-bar', style: { marginTop: 12 } },
              h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-version-check', disabled: Boolean(busy), onClick: check }, t('version.check')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-version-build', disabled: Boolean(busy) || running || !recommended, onClick: buildIt }, b?.state === 'failed' ? t('version.rebuild') : t('version.build'))),
            h('section', { style: { marginTop: 16, borderTop: '1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25))', paddingTop: 12 } },
              h('p', { style: { margin: 0 }, 'data-testid': 'aipaddle-version-build-state' },
                `${b ? t(`version.state.${b.state}`) : ''}${b?.tag ? ` · ${b.tag}` : ''}${b?.ref ? ` · ${b.ref.slice(0, 10)}` : ''}`),
              b?.state === 'failed' && b.error ? h('p', { style: { color: '#c0392b', fontSize: 12, margin: '6px 0 0', overflowWrap: 'anywhere' } }, b.error) : null,
              b?.state === 'ready' ? h('div', { className: 'apd-u-bar', style: { marginTop: 8 } },
                confirming
                  ? h(React.Fragment, null,
                    h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-version-switch-confirm', disabled: Boolean(busy), onClick: switchIt }, tf('version.switchConfirm', { n: data.runningContainers ?? 0 })),
                    h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setConfirming(false) }, t('version.cancel')))
                  : h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-version-switch', disabled: Boolean(busy), onClick: () => setConfirming(true) }, t('version.switch')),
                confirming ? h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: '6px 0 0' } }, t('version.confirmHint')) : null) : null,
              h('div', { className: 'apd-u-bar', style: { marginTop: 8 } },
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-version-log', onClick: toggleLog }, logs ? t('version.logHide') : t('version.log'))),
              logs ? h('pre', { style: { maxHeight: 220, overflow: 'auto', fontSize: 11, margin: '8px 0 0', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }, 'data-testid': 'aipaddle-version-log-body' }, logs.length ? logs.join('\n') : t('version.logEmpty')) : null),
            h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: '12px 0 0' } }, t('version.note'))))),
        document.body)
    }

    // ── 管理中心：shell.overlay 里的全屏组织页，结构与 2026-11-24 原型对齐 ──
    // 开关状态放模块级，侧栏入口和被动的浮层共用同一份。
    // 深链接：?aipaddle-center=<tab>&aipaddle-dialog=<dlg>，刷新或粘贴链接后回到原位置。
    const LINK_CENTER = 'aipaddle-center'
    const LINK_DIALOG = 'aipaddle-dialog'

    function parseCenterLink(search) {
      let q
      try { q = new URLSearchParams(search ?? '') } catch { return null }
      if (!q.has(LINK_CENTER)) return null
      return { open: true, tab: q.get(LINK_CENTER) || 'skills', dlg: q.get(LINK_DIALOG) || null }
    }

    function centerLink(pathname, search, hash, state) {
      const q = new URLSearchParams(search ?? '')
      if (state.open) q.set(LINK_CENTER, state.tab || 'skills')
      else q.delete(LINK_CENTER)
      if (state.open && state.dlg) q.set(LINK_DIALOG, state.dlg)
      else q.delete(LINK_DIALOG)
      const s = q.toString()
      return `${pathname || '/'}${s ? `?${s}` : ''}${hash ?? ''}`
    }

    // 子页与旧入口同 id 时以子页替换，避免「更多」里出现两份同名菜单。
    function mergeMoreItems(legacy, subs) {
      const out = legacy.slice()
      for (const x of subs) {
        const item = { key: `sub:${x.id}`, label: x.label, hint: x.hint }
        const at = out.findIndex(it => it.key === item.key || it.key === x.id)
        if (at >= 0) out[at] = item
        else out.push(item)
      }
      return out
    }

    // 子页入口先按角色过滤，再按可选 available() 判定服务是否可用，避免死链接。
    function visibleSubpages(subs, role) {
      return (subs ?? []).filter(x => x && typeof x.id === 'string'
        && (!x.roles || (role != null && x.roles.includes(role)))
        && (typeof x.available !== 'function' || x.available() !== false))
    }

    const initialCenterLink = (() => {
      try { return typeof window !== 'undefined' && window.location ? parseCenterLink(window.location.search) : null } catch { return null }
    })()

    let centerState = { open: false, tab: 'skills', dlg: null, ...(initialCenterLink ?? {}) }
    const centerListeners = new Set()
    const syncCenterLink = () => {
      try {
        if (typeof window === 'undefined' || !window.location || !window.history) return
        const url = centerLink(window.location.pathname, window.location.search, window.location.hash, centerState)
        window.history.replaceState(window.history.state, '', url)
      } catch { /* 嵌入/沙箱环境不允许改 URL 时只保留页面内状态 */ }
    }
    const patchCenter = (patch) => {
      centerState = { ...centerState, ...patch }
      syncCenterLink()
      for (const l of centerListeners) l()
    }
    const closeCenter = () => patchCenter({ open: false, dlg: null })
    function useCenterState() {
      return React.useSyncExternalStore(
        cb => { centerListeners.add(cb); return () => centerListeners.delete(cb) },
        () => centerState,
      )
    }

    function CenterRolePill(props) {
      return h('span', { className: 'apd-c-pill', 'data-role': props.role }, props.t(`role.${props.role}`))
    }

    function CenterMembers(props) {
      const t = props.t
      const d = props.data
      const fmt = iso => iso ? new Date(iso).toLocaleString() : t('never')
      return h('div', null,
        h('div', { className: 'apd-c-sub' },
          h('h2', null, t('members.title')),
          h('span', { className: 'apd-m-off' }, d.canWrite ? t('members.subtitle') : t('members.readonly'))),
        d.canWrite
          ? h('div', { className: 'apd-c-bar' },
            h('button', { type: 'button', className: 'apd-c-btn apd-c-primary', 'data-testid': 'center-members-manage', onClick: props.onManage }, t('center.manageMembers')))
          : null,
        h('table', { className: 'apd-m-table', 'data-testid': 'center-members-table' },
          h('thead', null, h('tr', null, ['name', 'email', 'role', 'status', 'lastActive'].map(k => h('th', { key: k }, t(`col.${k}`))))),
          h('tbody', null, (d.members ?? []).map(m => h('tr', { key: m.id, 'data-testid': `member-row-${m.email}` },
            h('td', null, h('span', { className: 'apd-c-name' },
              h('span', { className: 'apd-c-av', 'aria-hidden': true }, (m.name || '?').slice(0, 1)),
              m.name, m.id === d.me ? t('you') : '')),
            h('td', { className: 'apd-m-off' }, m.email),
            h('td', null, h(CenterRolePill, { t, role: m.role })),
            h('td', { className: m.status === 'active' ? '' : 'apd-m-off' }, t(`status.${m.status}`)),
            h('td', { className: 'apd-m-off' }, fmt(m.lastActiveAt)))))))
    }

    function CenterMore(props) {
      const t = props.t
      return h('div', null,
        h('div', { className: 'apd-c-sub' },
          h('h2', null, t('center.tab.more')),
          h('span', { className: 'apd-m-off' }, t('center.moreHint'))),
        h('div', { className: 'apd-c-more' },
          props.items.map(it => h('button', {
            key: it.key, type: 'button', 'data-testid': `center-more-${it.key}`, onClick: () => props.go(it.key),
          }, h('b', null, it.label), h('span', null, it.hint)))))
    }


    // 子页渲染兜底：插件抛错时只坏这一页，不把整个管理中心白屏（也不留死链接）。
    class SubpageBoundary extends React.Component {
      constructor(props) { super(props); this.state = { error: null } }
      static getDerivedStateFromError(error) { return { error } }
      componentDidCatch(error) { console.error('[aipaddle] 子页渲染失败', error) }
      render() {
        if (this.state.error) return h('p', { role: 'alert', 'data-testid': 'aipaddle-subpage-error' }, this.props.fallback)
        return this.props.children
      }
    }

    function SubpageDialog(props) {
      const { entry, t, onClose } = props
      const boxRef = React.useRef(null)
      React.useEffect(() => {
        const prev = document.activeElement
        const focusables = () => Array.from(boxRef.current?.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') ?? []).filter(el => !el.disabled)
        const first = focusables()[0]
        if (first) first.focus()
        const onKey = e => {
          // 捕获阶段拦截：Escape 只关子页，TAB 在弹窗内循环
          if (e.key === 'Escape') { e.stopPropagation(); onClose(); return }
          if (e.key !== 'Tab') return
          const list = focusables()
          if (list.length === 0) return
          const head = list[0], tail = list[list.length - 1]
          if (e.shiftKey && document.activeElement === head) { e.preventDefault(); tail.focus() }
          else if (!e.shiftKey && document.activeElement === tail) { e.preventDefault(); head.focus() }
        }
        window.addEventListener('keydown', onKey, true)
        return () => {
          window.removeEventListener('keydown', onKey, true)
          try { if (prev && typeof prev.focus === 'function') prev.focus() } catch { /* 原焦点已移除 */ }
        }
      }, [onClose])
      const label = typeof entry.label === 'function' ? entry.label() : entry.label
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) onClose() } },
        h('style', null, STYLES),
        h('div', { ref: boxRef, className: 'apd-m-dialog apd-s-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': label, 'data-testid': `aipaddle-subpage-${entry.id}` },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, label)),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: onClose }, t('close'))),
          h('div', { className: 'apd-s-body' }, h(SubpageBoundary, { fallback: t('subpage.error') }, entry.render({ onClose }))))),
        document.body)
    }

    function OrgCenter(props) {
      const t = props.t
      const st = useCenterState()
      const subpages = useSubpages(props.org.subpages)
      const [members, setMembers] = React.useState(undefined) // undefined=加载中；null=不可见
      const [me, setMe] = React.useState(null)
      const dlg = st.dlg ?? null
      const setDlg = v => patchCenter({ dlg: v })
      React.useEffect(() => {
        if (!st.open) return
        let live = true
        // 角色改由身份接口提供（技能页已迁至 knowledge，管理中心不再依赖技能接口）
        props.org.me().then(x => { if (live) setMe(x) })
        // 成员列表只对管理员/审计员开放；拿不到就隐藏该分段，不影响其余部分
        api('GET', '/__aipaddle/api/org/members')
          .then(d => { if (live) setMembers(d) })
          .catch(() => { if (live) setMembers(null) })
        return () => { live = false }
      }, [st.open])
      React.useEffect(() => {
        if (!st.open) return
        // 弹窗与 tab 子页各自在捕获阶段拦截 Escape，这里只处理无弹窗的情况
        const onKey = e => { if (e.key === 'Escape' && dlg === null) closeCenter() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [st.open, dlg])
      if (!st.open) return null
      const role = me?.role
      const subs = visibleSubpages(subpages, role)
      const tabSubs = subs.filter(x => x.tab)
      const dialogSubs = subs.filter(x => !x.tab)
      const subEntry = typeof dlg === 'string' && dlg.startsWith('sub:') ? dialogSubs.find(x => x.id === dlg.slice(4)) : null
      const labelOf = x => (typeof x.label === 'function' ? x.label() : x.label)
      const hintOf = x => (typeof x.hint === 'function' ? x.hint() : (x.hint ?? ''))
      const tabs = [
        ...tabSubs.map(x => ({ key: x.id, label: labelOf(x) })),
        members ? { key: 'members', label: t('center.tab.members') } : null,
        { key: 'more', label: t('center.tab.more') },
      ].filter(Boolean)
      // 请求的 tab 不存在（如未装 knowledge）时回退到第一个，避免深链接死页
      const tab = tabs.some(x => x.key === st.tab) ? st.tab : tabs[0].key
      const tabSub = tabSubs.find(x => x.id === tab)
      const more = mergeMoreItems([
        { key: 'agents', label: t('center.agents'), hint: t('center.agentsHint') },
        role === 'Admin' || role === 'Auditor' ? { key: 'audit', label: t('center.audit'), hint: t('center.auditHint') } : null,
      ].filter(Boolean), dialogSubs.map(x => ({ id: x.id, label: labelOf(x), hint: hintOf(x) })))
      return h('div', {
        className: 'apd-c', role: 'dialog', 'aria-modal': true, 'aria-label': t('center'), 'data-testid': 'aipaddle-center',
      },
        h('style', null, STYLES),
        h('div', { className: 'apd-c-inner' },
          h('p', { className: 'apd-c-crumb' }, t('center.crumb')),
          h('div', { className: 'apd-c-head' },
            h('h1', null, t('center')),
            h('div', { className: 'apd-c-acts' },
              members?.canWrite
                ? h('button', { type: 'button', className: 'apd-c-btn', 'data-testid': 'center-manage-members', onClick: () => setDlg('members') }, `${t('center.manageMembers')} · ${members.members.length}`)
                : null,
              h('button', { type: 'button', className: 'apd-c-btn', 'aria-label': t('center.close'), 'data-testid': 'center-close', onClick: closeCenter }, '✕'))),
          h('nav', { className: 'apd-c-seg', role: 'tablist' },
            tabs.map(x => h('button', {
              key: x.key, type: 'button', role: 'tab', 'aria-selected': tab === x.key, 'data-on': tab === x.key ? '1' : '0',
              'data-testid': `center-tab-${x.key}`, onClick: () => patchCenter({ tab: x.key }),
            }, x.label))),
          h('div', { className: 'apd-c-body', 'data-testid': 'center-body' },
            tabSub
              // tab 子页内联渲染；onClose 对 tab 子页等于关闭管理中心
              ? h(SubpageBoundary, { fallback: t('subpage.error') }, tabSub.render({ onClose: closeCenter }))
              : tab === 'members' && members
                ? h(CenterMembers, { t, data: members, onManage: () => setDlg('members') })
                : tab === 'more' ? h(CenterMore, { t, items: more, go: setDlg }) : null)),
        dlg === 'members' ? h(MembersDialog, { t, onClose: () => { setDlg(null) } }) : null,
        dlg === 'agents' ? h(AgentsDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'audit' ? h(AuditDialog, { t, onClose: () => setDlg(null) }) : null,
        subEntry ? h(SubpageDialog, { entry: subEntry, t, onClose: () => setDlg(null) }) : null)
    }
    function OrgAction(props) {
      const t = props.t
      const state = useIdentity()
      const [open, setOpen] = React.useState(false)
      const [managing, setManaging] = React.useState(false)
      const [auditing, setAuditing] = React.useState(false)
      const [agOpen, setAgOpen] = React.useState(false)
      const [verOpen, setVerOpen] = React.useState(false)
      const [ver, setVer] = React.useState(null)
      // 非平台管理员拿 403，就不显示入口（服务端也拒）
      const probeVersion = React.useCallback(() => {
        fetch('/__aipaddle/api/version', { cache: 'no-store' }).then(r => (r.ok ? r.json() : null)).then(setVer).catch(() => {})
      }, [])
      React.useEffect(() => { probeVersion() }, [probeVersion])
      const verRec = (ver?.upstream?.tags ?? []).find(x => x.recommended)
      const verHint = Boolean((verRec && verRec.behind > 0) || ver?.build?.state === 'ready')
      const label = state.kind === 'ok' ? `${state.me.tenantName ?? t('org')} · ${state.me.name}` : t('panel')
      const card = state.kind === 'loading' ? h('p', null, t('loading'))
        : state.kind === 'error' ? h('p', { role: 'alert' }, t('error'))
        : h(React.Fragment, null,
          h('div', { className: 'apd-org-card', 'data-testid': 'aipaddle-org-card' },
            h('span', { className: 'apd-org-k' }, t('member')), h('span', { className: 'apd-org-v' }, state.me.name),
            h('span', { className: 'apd-org-k' }, t('org')), h('span', { className: 'apd-org-v' }, state.me.tenantName ?? state.me.tenantId),
            h('span', { className: 'apd-org-k' }, t('role')), h('span', { className: 'apd-org-v' }, t(`role.${state.me.role}`))),
          h('div', { className: 'apd-org-actions' },
            h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-center-open', onClick: () => { patchCenter({ open: true }); setOpen(false) } }, t('center')),
            state.me.role === 'Admin' || state.me.role === 'Auditor'
              ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-manage-members', onClick: () => { setManaging(true); setOpen(false) } }, t('manage'))
              : null,
            state.me.role === 'Admin' || state.me.role === 'Auditor'
              ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-audit-button', onClick: () => { setAuditing(true); setOpen(false) } }, t('audit'))
              : null,
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-agents-button', onClick: () => { setAgOpen(true); setOpen(false) } }, t('agents')),
            h('form', { method: 'post', action: '/__aipaddle/logout' }, h('button', { type: 'submit', className: 'apd-org-logout', style: { marginTop: 0 } }, t('logout')))))
      return h('div', { className: 'apd-org-wrap' },
        managing ? h(MembersDialog, { t, onClose: () => setManaging(false) }) : null,
        auditing ? h(AuditDialog, { t, onClose: () => setAuditing(false) }) : null,
        agOpen ? h(AgentsDialog, { t, onClose: () => setAgOpen(false) }) : null,
        verOpen ? h(VersionDialog, { t, onClose: () => { setVerOpen(false); probeVersion() }, onChanged: probeVersion }) : null,
        h('style', null, STYLES),
        ver ? h('button', { type: 'button', className: 'apd-org-btn apd-ver-btn', 'data-testid': 'aipaddle-version-button', title: t('version.title'), onClick: () => { setVerOpen(true); setOpen(false) } },
          h('span', { className: 'apd-ver-dot', 'data-on': verHint ? '1' : '0' }),
          props.wide === false ? null : h('span', { className: 'apd-org-btn-name' }, t('version'))) : null,
        h('button', { type: 'button', className: 'apd-org-btn', 'data-testid': 'aipaddle-org-button', 'aria-expanded': open, onClick: () => setOpen(!open), title: label },
          h(OrgIcon), props.wide === false ? null : h('span', { className: 'apd-org-btn-name' }, label)),
        open ? h('div', { className: 'apd-org-pop', role: 'dialog', 'aria-label': t('title') },
          h('p', { className: 'apd-org-title' }, t('title')),
          h('p', { className: 'apd-org-subtitle' }, t('subtitle')),
          card) : null)
    }

    return {
      inject: ['slots', 'locale'],
      // 纯导航逻辑导出给 node --test；浏览器侧只用 apply。
      __internals: { parseCenterLink, centerLink, mergeMoreItems, visibleSubpages, createSubpageRegistry },
      apply(ctx) {
        const subpages = createSubpageRegistry()
        const org = { me: readMe, subpages }
        ctx.provide('aipaddleOrg', org)
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'aipaddle-org: dictionaries')
        const t = ctx.locale.bind(NS)
        // 成员用不了插件市场与自动化任务：等 ui-sidebar 挂载后从侧栏和 More 菜单隐藏这两个入口。
        ctx.inject(['sidebarPanels'], (scope) => {
          scope.effect(() => {
            scope.sidebarPanels.hide(['plugins', 'schedules'])
          }, 'aipaddle-org: hidden panels')
        })
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: PANEL_ID, locale: NS, inject: () => ({ t, org }),
        }, OrgAction))
        // 全屏页放 shell.overlay（list 槽，可叠加、默认不吃点击），关闭时渲染 null
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'aipaddle-org-center', order: 50, locale: NS, inject: () => ({ t, org }),
        }, OrgCenter))
      },
    }
  },
})

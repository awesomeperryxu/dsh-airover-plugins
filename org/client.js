window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/org',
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
      myUsage: '本月用量', usage: '用量账单',
      'usage.title': '用量账单', 'usage.subtitle': '按北京时间自然月统计本组织每位成员的模型调用。', 'usage.self': '你本人的模型调用统计。',
      'usage.month': '月份', 'usage.calls': '调用次数', 'usage.prompt': '输入', 'usage.completion': '输出', 'usage.cached': '缓存命中', 'usage.total': '合计',
      'usage.byModel': '按模型', 'usage.model': '模型', 'usage.csv': '导出 CSV', 'usage.empty': '本月还没有模型调用', 'usage.error': '账单加载失败',
      'usage.amount': '金额（元）', 'usage.money': '本月金额', 'usage.prices': '模型单价',
      'usage.note': '金额按每次调用当时的单价与汇率快照计算，历史月份不随价目变动（单价最近抓取于 {at}）。',
      'usage.noteStale': '价目上次抓取失败；金额仍按各次调用冻结的单价计算（最近一次成功抓取 {at}）。',
      'usage.unpriced': '未定价：{models}（调用当时还没有价目，只计 tokens）',
      'usage.nonToken': '非 Token 用量', 'usage.nonToken.note': '演练回执与媒体用量按各自单位单独计量，不折算成 Token 或金额。',
      'usage.training': '演练/教师运行', 'usage.training.sub': '回执 Token {n}',
      'usage.unit.char': '字符', 'usage.unit.audio_second': '音频秒', 'usage.unit.video_second': '视频秒', 'usage.unit.image': '图片张数',
      'price.title': '模型单价', 'price.subtitle': '单价从公开价目表自动抓取（美元 / 百万 token，按汇率折成人民币）。手工改过的模型不再被自动覆盖。',
      'price.model': '模型', 'price.in': '输入（元 / 百万 token）', 'price.out': '输出（元 / 百万 token）', 'price.source': '来源', 'price.updated': '更新时间',
      'price.manual': '手动', 'price.auto': '自动', 'price.refresh': '刷新价目', 'price.refreshing': '正在抓取…',
      'price.save': '保存', 'price.reset': '恢复自动', 'price.notPriced': '未定价', 'price.none': '还没有用到的模型', 'price.error': '单价加载失败',
      'price.note': '共 {n} 个模型有价；未匹配的只计 tokens。',
      'price.stale': '价目上次抓取失败，当前仍是上次成功的价目（{at}）。',
      audit: '审计日志', 'audit.title': '审计日志', 'audit.subtitle': '登录、成员变更与账单导出记录，只增不改。',
      'audit.at': '时间', 'audit.actor': '操作人', 'audit.action': '动作', 'audit.target': '对象', 'audit.detail': '详情',
      'audit.more': '加载更多', 'audit.empty': '暂无记录', 'audit.error': '审计日志加载失败',
      'act.auth.login': '登录', 'act.auth.login_failed': '登录失败', 'act.auth.locked': '登录被锁定', 'act.auth.logout': '退出登录',
      'act.member.create': '添加成员', 'act.member.update': '修改成员', 'act.usage.export': '导出账单',
      'act.price.update': '修改模型单价', 'act.price.sync': '刷新价目',
      'act.kb.upload': '上传知识库文档', 'act.kb.delete': '删除知识库文档',
      kb: '知识库', 'kb.title': '组织知识库', 'kb.subtitle': '本组织共享的文档。对话中智能体会自动检索并标注来源。',
      'kb.readonly': '上传与删除由管理员或 AI 业务伙伴操作。', 'kb.upload': '上传文档', 'kb.hint': '支持 .txt .md .csv .pdf .docx，单个 ≤ 20MB',
      'kb.col.title': '文档', 'kb.col.size': '大小', 'kb.col.status': '状态', 'kb.col.chunks': '段落', 'kb.col.uploader': '上传人', 'kb.col.at': '时间',
      'kb.status.processing': '处理中…', 'kb.status.ready': '可检索', 'kb.status.failed': '失败', 'kb.delete': '删除', 'kb.confirmDelete': '确定删除这份文档？',
      'kb.empty': '还没有文档', 'kb.search': '试检索', 'kb.searchPh': '输入问题，看看能检索到哪些段落', 'kb.searchBtn': '检索', 'kb.noHit': '没有检索到相关内容',
      'kb.uploading': '正在上传…', 'kb.error': '知识库加载失败',
      'act.skill.create': '发布技能', 'act.skill.update': '修改技能', 'act.skill.delete': '删除技能',
      skills: '技能', 'sk.title': '组织技能', 'sk.subtitle': '组织统一发布的技能，对话中智能体会按需调用。改动约 1 分钟内对所有成员生效。',
      'sk.readonly': '技能由管理员或 AI 业务伙伴发布。', 'sk.new': '新建技能', 'sk.import': '导入 SKILL.md',
      'sk.col.name': '技能名', 'sk.col.desc': '说明', 'sk.col.status': '状态', 'sk.col.version': '版本', 'sk.col.by': '更新人',
      'sk.on': '已启用', 'sk.off': '已停用', 'sk.edit': '编辑', 'sk.enable': '启用', 'sk.disable': '停用', 'sk.delete': '删除', 'sk.confirmDelete': '确定删除这个技能？',
      'sk.name': '技能名（小写字母、数字、连字符，如 weekly-report）', 'sk.desc': '说明：做什么、什么时候用（智能体据此判断）', 'sk.body': '技能内容（Markdown：步骤、格式要求、示例）',
      'sk.files': '附加文件', 'sk.fileHint': '可选：随技能一起下发的文本文件，如 scripts/run.py、references/format.md。SKILL.md 由上面三项自动生成。',
      'sk.filePath': '相对路径（如 scripts/run.py）', 'sk.fileBody': '文件内容', 'sk.addFile': '添加文件', 'sk.removeFile': '删除',
      'sk.fileCount': '个附加文件',
      'sk.save': '保存并发布', 'sk.cancel': '取消', 'sk.empty': '组织还没有发布技能', 'sk.error': '技能加载失败',
      'sk.appr': '待审批', 'sk.apprApprove': '批准', 'sk.apprReject': '驳回', 'sk.apprWithdraw': '撤回', 'sk.apprDone': '已处理',
      'sk.submitted': '已提交审批，等待管理员批准', 'sk.confirmReject': '驳回这条审批？', 'sk.stale': '已失效',
      'sk.kind.create': '新建', 'sk.kind.update': '修改', 'sk.kind.delete': '删除',
      'sk.subtitleAibp': '你提交的改动要管理员批准后才会对所有成员生效。',
      model: '模型设置', 'mdl.title': '组织模型', 'mdl.subtitle': '组织使用自己的模型服务（OpenAI 兼容接口）。API Key 加密保存，成员和智能体都拿不到。改动立即对所有成员生效。',
      'mdl.readonly': '组织模型由管理员统一配置。', 'mdl.source.org': '组织自配', 'mdl.source.platform': '平台默认模型', 'mdl.source.none': '未配置',
      'mdl.none': '组织还没有配置模型，智能体暂时无法对话。请管理员填写下面的信息。', 'mdl.noneMember': '组织还没有配置模型，请联系管理员。',
      'mdl.current': '当前模型', 'mdl.baseUrl': 'API 地址（如 https://api.deepseek.com/v1）', 'mdl.modelId': '模型名（如 deepseek-chat）',
      'mdl.apiKey': 'API Key', 'mdl.apiKeyKeep': '已设置，留空则不修改', 'mdl.context': '上下文长度（token）', 'mdl.maxTokens': '最大输出（token）',
      'mdl.test': '测试连接', 'mdl.testing': '正在测试…', 'mdl.save': '保存', 'mdl.clear': '删除组织模型', 'mdl.confirmClear': '确定删除组织模型？删除后智能体将无法对话，直到重新配置。',
      'mdl.updated': '最近修改', 'mdl.error': '模型设置加载失败',
      mcp: 'MCP 服务', 'mcp.title': '组织 MCP 服务', 'mcp.subtitle': '登记远程 MCP 服务后，所有成员的智能体自动获得其工具（mcp__名称__工具）。鉴权头加密保存，成员拿不到。',
      'mcp.readonly': '以下 MCP 服务由管理员或 AI 业务伙伴登记，智能体可直接调用。', 'mcp.new': '登记服务',
      'mcp.col.name': '名称', 'mcp.col.desc': '说明', 'mcp.col.url': '地址', 'mcp.col.headers': '鉴权头', 'mcp.col.status': '状态',
      'mcp.name': '名称（小写字母、数字、- 或 _，如 crm）', 'mcp.desc': '说明（可选）', 'mcp.url': 'MCP 地址（https://…，streamable-http）',
      'mcp.headers': '鉴权头，每行一个，如 Authorization: Bearer xxx', 'mcp.headersKeep': '留空则保留现有鉴权头', 'mcp.confirmDelete': '确定删除这个 MCP 服务？',
      'mcp.empty': '组织还没有登记 MCP 服务', 'mcp.error': 'MCP 服务加载失败', 'mcp.save': '保存', 'mcp.badHeader': '鉴权头格式应为「名称: 值」',
      agents: '数字员工', 'ag.title': '数字员工与团队', 'ag.subtitle': '管理员预置的岗位，每位成员都能在「智能体」里选到，新会话按岗位提示词与工具集运行。改动约 1 分钟内生效；已在跑的会话不受影响。',
      'ag.readonly': '以下数字员工由管理员预置，成员可直接选用。', 'ag.new': '新建数字员工',
      'ag.col.name': '名称', 'ag.col.team': '团队', 'ag.col.summary': '职责', 'ag.col.status': '状态', 'ag.col.version': '版本',
      'ag.name': '岗位名称（如：销售助理）', 'ag.team': '团队（可选，如：销售部）', 'ag.summary': '职责说明（显示在预设卡片上）',
      'ag.prompt': '角色提示词（选填；不填则按名称与职责自动生成）', 'ag.confirmDelete': '确定删除这个数字员工？已开的会话不受影响，之后新会话将选不到它。',
      'ag.empty': '组织还没有预置数字员工', 'ag.error': '数字员工加载失败', 'ag.save': '保存',
      'act.agent.create': '新建数字员工', 'act.agent.update': '修改数字员工', 'act.agent.delete': '删除数字员工',
      'act.task.create': '新建任务', 'act.task.update': '修改任务', 'act.task.delete': '删除任务',
      tasks: '任务板', 'tk.heading': '团队任务板',
      'tk.subtitle': '组织共享的任务。成员与数字员工都能接活；数字员工在自己的会话里也能取任务、建单、改状态。',
      'tk.scope.all': '全部', 'tk.scope.mine': '我的', 'tk.scope.open': '待认领',
      'tk.new': '新建任务', 'tk.empty': '任务板还是空的', 'tk.error': '任务加载失败',
      'tk.col.title': '任务', 'tk.col.assignee': '负责人', 'tk.col.priority': '优先级', 'tk.col.due': '截止', 'tk.col.status': '状态', 'tk.col.action': '操作',
      'tk.pri.low': '低', 'tk.pri.normal': '普通', 'tk.pri.high': '高',
      'tk.st.todo': '待办', 'tk.st.doing': '进行中', 'tk.st.done': '已完成',
      'tk.unassigned': '未认领', 'tk.agentTag': '数字员工',
      'tk.self': '我', 'tk.leaveOpen': '留空等认领', 'tk.groupMembers': '成员', 'tk.groupAgents': '数字员工',
      'tk.ph.title': '任务标题：一句话说清要做什么', 'tk.ph.detail': '说明（可选）：步骤、验收标准',
      'tk.save': '创建任务', 'tk.saveEdit': '保存', 'tk.edit': '编辑', 'tk.delete': '删除',
      'tk.confirmDelete': '确定删除这个任务？',
      'tk.run': '让数字员工执行', 'tk.run.again': '重新执行', 'tk.run.queued': '已提交执行，跑完这里会显示结果',
      'tk.run.last': '最近执行', 'tk.run.wait': '结果（跑完自动刷新）', 'tk.run.output': '结果与说明',
      'tk.run.st.queued': '排队中', 'tk.run.st.running': '执行中', 'tk.run.st.succeeded': '成功', 'tk.run.st.failed': '失败', 'tk.run.st.skipped': '已跳过',
      'act.project.create': '新建项目', 'act.project.update': '修改项目', 'act.project.delete': '删除项目',
      'act.milestone.create': '添加里程碑', 'act.milestone.update': '修改里程碑', 'act.milestone.delete': '删除里程碑',
      pm: '项目',
      'pm.heading': '项目视图', 'pm.subtitle': '把任务组织成项目：负责人、起止日期、里程碑；健康度与周报按确定规则自动算。',
      'pm.readonly': '本组织共享项目视图；修改项目需要是创建者、负责人或管理员。',
      'pm.new': '新建项目', 'pm.empty': '还没有项目', 'pm.error': '项目加载失败',
      'pm.col.name': '项目', 'pm.col.owner': '负责人', 'pm.col.health': '健康度', 'pm.col.tasks': '任务', 'pm.col.ms': '里程碑', 'pm.col.due': '截止', 'pm.col.action': '操作',
      'pm.state.on_track': '正常', 'pm.state.at_risk': '有风险', 'pm.state.overdue': '已延期', 'pm.state.archived': '已归档',
      'pm.daysLeft': '距截止 {n} 天', 'pm.overdueDays': '已超期 {n} 天', 'pm.noDue': '未设截止', 'pm.noOwner': '未指派',
      'pm.progress': '{done}/{total} 完成',
      'pm.open': '打开', 'pm.back': '返回列表', 'pm.edit': '编辑', 'pm.archive': '归档', 'pm.unarchive': '取消归档', 'pm.delete': '删除',
      'pm.confirmDelete': '确定删除这个项目？项目下的任务不会被删除，只会解除关联。',
      'pm.name': '项目名称', 'pm.desc': '项目说明（可选）', 'pm.owner': '负责人', 'pm.start': '开始日期', 'pm.due': '截止日期', 'pm.status': '项目状态',
      'pm.leaveOwner': '暂不指派', 'pm.save': '保存', 'pm.saveNew': '创建项目', 'pm.cancel': '取消',
      'pm.ms.add': '添加里程碑', 'pm.ms.title': '里程碑名称（如：需求评审完成）', 'pm.ms.due': '目标日期', 'pm.ms.empty': '还没有里程碑',
      'pm.ms.toggle': '切换完成状态', 'pm.ms.delete': '删除里程碑', 'pm.ms.confirmDelete': '删除这个里程碑？',
      'pm.ms.st.open': '未完成', 'pm.ms.st.done': '已完成',
      'pm.tasks': '项目任务', 'pm.tasks.empty': '这个项目还没有任务', 'pm.tasks.hint': '在任务板新建任务时选「所属项目」即可归入。',
      'pm.report': '项目周报', 'pm.copy': '复制周报', 'pm.copied': '已复制',
      'pm.project': '所属项目', 'pm.noProject': '不归入项目',
      wf: '工作流',
      'wf.title': '组织工作流', 'wf.subtitle': '用画布把开始、模型、条件与结束串起来；由网关执行，运行轨迹与模型用量都会入库。',
      'wf.readonly': '你可以运行已启用的工作流；新建、修改与删除由管理员或 AI 业务伙伴操作。',
      'wf.new': '新建工作流', 'wf.empty': '还没有工作流', 'wf.error': '工作流加载失败',
      'wf.col.name': '名称', 'wf.col.nodes': '节点', 'wf.col.status': '状态', 'wf.col.version': '版本', 'wf.col.by': '更新人', 'wf.col.last': '最近运行',
      'wf.on': '已启用', 'wf.off': '已停用', 'wf.run': '运行', 'wf.edit': '编辑', 'wf.delete': '删除',
      'wf.confirmDelete': '确定删除这个工作流？运行历史会一并删除。',
      'wf.name': '名称（1–64 字）', 'wf.desc': '说明（可选）', 'wf.save': '保存', 'wf.back': '返回列表', 'wf.enabled': '启用',
      'wf.add': '添加节点', 'wf.start': '开始', 'wf.model': '模型', 'wf.condition': '条件', 'wf.end': '结束',
      'wf.true': '真', 'wf.false': '假', 'wf.link': '从这里连出', 'wf.linking': '点目标节点完成连线', 'wf.unlink': '取消连线',
      'wf.delNode': '删除节点', 'wf.edges': '连线', 'wf.noEdges': '还没有连线',
      'wf.hint': '点节点查看配置，拖动可改位置；条件节点有「真 / 假」两个出口。',
      'wf.startHint': '运行输入会作为 {{input}} 与 {{text}} 进入后续节点。',
      'wf.system': '系统提示（可选）', 'wf.prompt': '提示词（可用 {{input}} 最初输入、{{text}} 当前文本）',
      'wf.op': '判断方式', 'wf.value': '比较内容', 'wf.template': '输出模板（默认 {{text}}）',
      'wf.op.contains': '包含', 'wf.op.notContains': '不包含', 'wf.op.equals': '等于', 'wf.op.notEquals': '不等于',
      'wf.runTitle': '运行「{name}」', 'wf.input': '运行输入', 'wf.runNow': '开始运行', 'wf.running': '运行中…（最长约 3 分钟）',
      'wf.output': '输出', 'wf.steps': '步骤', 'wf.step.node': '节点', 'wf.step.type': '类型', 'wf.step.result': '结果', 'wf.step.tokens': 'tokens',
      'wf.ok': '成功', 'wf.failed': '失败', 'wf.ms': '耗时 {ms} ms', 'wf.history': '最近运行', 'wf.noHistory': '还没有运行记录',
      'wf.badInput': '请输入运行内容',
      'wf.triggers': '触发器', 'wf.triggersTitle': '「{name}」的触发器',
      'wf.trgHint': '定时与 Webhook 都由网关执行，成员不在线、容器被回收也照常触发。',
      'wf.trg.kind': '类型', 'wf.trg.cond': '条件', 'wf.trg.state': '状态', 'wf.trg.next': '下次运行', 'wf.trg.last': '最近触发', 'wf.trg.action': '操作',
      'wf.trg.schedule': '定时', 'wf.trg.webhook': 'Webhook',
      'wf.trg.on': '已启用', 'wf.trg.off': '已停用', 'wf.trg.enable': '启用', 'wf.trg.disable': '停用',
      'wf.trg.cron': 'cron（分 时 日 月 周，东八区）', 'wf.trg.input': '定时输入（可选，默认「定时触发」）',
      'wf.trg.create': '新建触发器', 'wf.trg.rotate': '重置令牌', 'wf.trg.delete': '删除',
      'wf.trg.confirmDelete': '确定删除这个触发器？', 'wf.trg.empty': '还没有触发器',
      'wf.trg.tokenOnce': '地址里的令牌只显示这一次，请立刻复制；丢了只能重置。Webhook 请求体可为纯文本或 {"input":"…"}。',
      'wf.trg.copy': '复制', 'wf.trg.copied': '已复制',
      'wf.trg.status.skipped': '工作流停用，已跳过', 'wf.trg.status.busy': '上一次还在运行',
      'wf.trg.status.no_actor': '没有可用的执行人', 'wf.trg.status.cron_invalid': 'cron 无效，已停用',
      'wf.trg.webhookHint': '建好之后会给出一个一次性地址，外部系统 POST 它就能触发这个工作流。',
      'cp': 'Copilot 接口', 'cp.title': 'Copilot 对外接口', 'cp.subtitle': '给外部系统（官网客服、企微机器人、ERP）签发调用令牌。外部凭令牌调用本组织 Copilot：用组织模型，自动检索组织知识库，用量计入账单、调用写审计。',
      'cp.endpoint': '接口地址', 'cp.hint': 'POST，请求头 Authorization: Bearer <令牌>；请求体 {"question":"…","history":[…],"useKb":true}。面向服务端调用，未开跨域。',
      'cp.name': '令牌名称（如：官网客服）', 'cp.create': '签发令牌',
      'cp.freshTitle': '新令牌「{name}」', 'cp.tokenOnce': '令牌只显示这一次，请立刻复制；丢了只能重置。',
      'cp.curlHint': '调用示例：',
      'cp.col.name': '名称', 'cp.col.prefix': '令牌前缀', 'cp.col.state': '状态', 'cp.col.last': '最近使用',
      'cp.never': '从未使用', 'cp.empty': '还没有令牌', 'cp.confirmDelete': '确定删除这个令牌？删除后调用方会立刻失效。',
      'cp.error': 'Copilot 令牌加载失败',
      'cp.tryTitle': '试一句', 'cp.tryHint': '用你当前的账号试问一次，验证模型与知识库配置；不签发令牌也能用。',
      'cp.tryQ': '输入一个问题', 'cp.tryRun': '试问', 'cp.needQ': '请先输入问题', 'cp.cites': '引用 {n} 篇资料',
      'nd': '通知', 'nd.title': '通知渠道', 'nd.subtitle': '审批待办、任务派发、触发器失败自动推送：邮件发到成员邮箱，企微发到群机器人。',
      'nd.error': '通知渠道加载失败',
      'nd.new': '新建渠道', 'nd.col.name': '名称', 'nd.col.kind': '类型', 'nd.col.events': '事件', 'nd.col.to': '收件人 / 主机', 'nd.col.state': '状态', 'nd.col.last': '最近发送',
      'nd.kind.email': '邮件', 'nd.kind.wecom': '企微群机器人',
      'nd.ev.approval.pending': '技能待审批', 'nd.ev.task.assigned': '任务派发', 'nd.ev.trigger.failed': '触发器失败',
      'nd.name': '渠道名称（如：运维告警群）', 'nd.events': '通知事件', 'nd.members': '收件成员', 'nd.url': '群机器人 Webhook 地址',
      'nd.urlHint': '群设置 → 群机器人 → 添加机器人 → 复制 Webhook 地址。地址加密存库，列表只显示主机名。',
      'nd.save': '保存', 'nd.cancel': '取消', 'nd.edit': '编辑', 'nd.test': '试发', 'nd.testOk': '已发送，请到收件处确认',
      'nd.empty': '还没有通知渠道。加一个后，相关事件会自动推送。',
      'nd.needName': '请填写渠道名称', 'nd.needEvents': '至少选一个通知事件', 'nd.needMembers': '至少选一位收件成员', 'nd.needUrl': '请填写 Webhook 地址',
      'nd.confirmDelete': '确定删除这个通知渠道？', 'nd.never': '从未发送', 'nd.host': '主机 {host}', 'nd.loadingMembers': '正在加载成员…',
      'nd.hist.title': '发送记录', 'nd.hist.hint': '失败会自动重试，最多 3 回（1 / 5 / 15 分钟）；也可以点「重试」立刻再排一次。',
      'nd.hist.refresh': '刷新', 'nd.hist.empty': '还没有发送记录', 'nd.hist.loadFailed': '发送记录加载失败',
      'nd.hist.col.time': '时间', 'nd.hist.col.channel': '渠道', 'nd.hist.col.event': '事件', 'nd.hist.col.status': '状态', 'nd.hist.col.attempts': '次数', 'nd.hist.col.error': '错误',
      'nd.hist.st.ok': '已发送', 'nd.hist.st.pending': '排队重试', 'nd.hist.st.error': '失败',
      'nd.hist.retry': '重试', 'nd.hist.retryQueued': '已重新排队，约半分钟内发出',
      'act.notify.delivery.retry': '重试通知投递',
      'act.notify.channel.create': '新建通知渠道', 'act.notify.channel.update': '修改通知渠道',
      'act.notify.channel.delete': '删除通知渠道', 'act.notify.channel.test': '试发通知渠道',
      'act.copilot.token.create': '签发 Copilot 令牌', 'act.copilot.token.update': '修改 Copilot 令牌',
      'act.copilot.token.rotate': '重置 Copilot 令牌', 'act.copilot.token.delete': '删除 Copilot 令牌', 'act.copilot.answer': 'Copilot 对外回答',
      'act.workflow.create': '新建工作流', 'act.workflow.update': '修改工作流', 'act.workflow.delete': '删除工作流', 'act.workflow.run': '运行工作流',
      'wecom': '企微登录', 'wecom.title': '企业微信扫码登录', 'wecom.subtitle': '配置企微自建应用后，成员可在登录页扫码进入。应用 Secret 加密保存，接口不回显。',
      'wecom.error': '企微登录配置加载失败',
      'wecom.enabled': '开启扫码登录',
      'wecom.corpid': 'CorpID（企业 ID，ww 开头）', 'wecom.agentid': 'AgentID（应用编号）', 'wecom.secret': '应用 Secret', 'wecom.secretKeep': '已保存，留空不修改',
      'wecom.fileName': '可信域名验证文件名（如 WW_verify_xxx.txt，可留空）', 'wecom.fileContent': '验证文件内容',
      'wecom.callback': '回调地址（填到应用登录授权的回调域名）', 'wecom.save': '保存',
      'wecom.hint': '开启后登录页出现「企业微信扫码登录」。成员首次扫码若未绑定，页面会显示其企微账号，管理员在「成员管理」里给对应成员填上即可。',
      'wecom.contactSecret': '通讯录同步 Secret（企微后台「通讯录同步」，与应用 Secret 不同）',
      'wecom.syncTitle': '通讯录同步', 'wecom.syncNow': '立即同步', 'wecom.syncNever': '还没有同步过', 'wecom.syncRunning': '正在同步…',
      'wecom.lastSync': '上次同步',
      'wecom.syncOk': '最近同步成功', 'wecom.syncError': '最近同步失败',
      'wecom.syncStats': '扫描 {scanned} 人 · 自动绑定 {bound} 人 · 停用 {deactivated} 人 · 待建号 {pending} 人',
      'wecom.syncPending': '待建号成员', 'wecom.syncPendingNone': '没有待建号的成员',
      'wecom.createAll': '全部建号', 'wecom.ignore': '忽略', 'wecom.createDone': '已建 {created} 人，跳过 {skipped} 人',
      'wecom.departed': '已离开通讯录 {n} 人（已自动停用）',
      'wecom.syncHint': '同步用通讯录同步 Secret 拉全员：邮箱能对上的自动绑定，离开通讯录的成员自动停用。批量建号用占位邮箱，成员只能扫码登录。',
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
      'center.tab.skills': '技能', 'center.tab.members': '成员', 'center.tab.usage': '用量账单', 'center.tab.more': '其他管理',
      'center.close': '关闭', 'center.newSkill': '新建技能', 'center.manageMembers': '成员管理',
      'center.searchSkill': '搜索技能名称或说明', 'center.all': '全部', 'center.on': '已发布', 'center.off': '已停用',
      'center.skillHint': '组织统一发布的技能，启用后对所有成员生效。',
      'center.kpi.cache': '缓存命中 {n}%', 'center.kpi.perReq': '平均 {n} / 请求',
      'center.memberReq': '请求', 'center.memberTokens': 'tokens', 'center.memberShare': '占比',
      'center.moreHint': '沿用原有管理弹窗，改动即时生效。',
      'center.agents': '数字员工', 'center.agentsHint': '本组织的数字员工与任务',
      'center.workflows': '工作流', 'center.workflowsHint': '编排与运行记录',
      'center.mcp': 'MCP · API', 'center.mcpHint': '外部工具与服务接入',
      'center.kb': '知识库', 'center.kbHint': '共享文档与检索',
      'center.model': '模型服务', 'center.modelHint': '自有模型端点与参数',
      'center.audit': '审计日志', 'center.auditHint': '登录、成员与账单记录',
      'center.notify': '通知', 'center.notifyHint': '告警与邮件投递',
      'center.wecom': '企微接入', 'center.wecomHint': '扫码登录与通讯录同步',
      'center.empty': '暂无数据', 'center.loadFail': '加载失败：{msg}',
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
      myUsage: 'This month', usage: 'Usage',
      'usage.title': 'Usage', 'usage.subtitle': 'Model calls per member, by calendar month (China time).', 'usage.self': 'Your own model calls.',
      'usage.month': 'Month', 'usage.calls': 'Calls', 'usage.prompt': 'Input', 'usage.completion': 'Output', 'usage.cached': 'Cached', 'usage.total': 'Total',
      'usage.byModel': 'By model', 'usage.model': 'Model', 'usage.csv': 'Export CSV', 'usage.empty': 'No model calls this month', 'usage.error': 'Could not load usage',
      'usage.amount': 'Amount (CNY)', 'usage.money': 'Month total', 'usage.prices': 'Model prices',
      'usage.note': 'Amounts use the price and FX snapshot taken when each call was made, so past months do not change when the catalog updates (catalog last fetched {at}).',
      'usage.noteStale': 'The last price fetch failed; amounts still use each call\'s frozen snapshot (last successful fetch {at}).',
      'usage.unpriced': 'Unpriced: {models} (no catalog price when called; tokens only)',
      'usage.nonToken': 'Non-token usage', 'usage.nonToken.note': 'Training receipts and media usage are metered in their own units and are not converted to tokens or money.',
      'usage.training': 'Drills / teacher runs', 'usage.training.sub': 'Receipt tokens {n}',
      'usage.unit.char': 'Characters', 'usage.unit.audio_second': 'Audio seconds', 'usage.unit.video_second': 'Video seconds', 'usage.unit.image': 'Images',
      'price.title': 'Model prices', 'price.subtitle': 'Prices are fetched from a public catalog (USD per million tokens) and converted to CNY. Models you edit by hand are no longer overwritten automatically.',
      'price.model': 'Model', 'price.in': 'Input (CNY / M tokens)', 'price.out': 'Output (CNY / M tokens)', 'price.source': 'Source', 'price.updated': 'Updated',
      'price.manual': 'Manual', 'price.auto': 'Auto', 'price.refresh': 'Refresh prices', 'price.refreshing': 'Fetching…',
      'price.save': 'Save', 'price.reset': 'Back to auto', 'price.notPriced': 'Unpriced', 'price.none': 'No models in use yet', 'price.error': 'Could not load prices',
      'price.note': 'Priced models: {n}. Unmatched models count tokens only.',
      'price.stale': 'The last price fetch failed; the catalog from the last successful fetch ({at}) is still in use.',
      audit: 'Audit log', 'audit.title': 'Audit log', 'audit.subtitle': 'Sign-ins, member changes and bill exports. Append-only.',
      'audit.at': 'Time', 'audit.actor': 'Actor', 'audit.action': 'Action', 'audit.target': 'Target', 'audit.detail': 'Detail',
      'audit.more': 'Load more', 'audit.empty': 'No records', 'audit.error': 'Could not load audit log',
      'act.auth.login': 'Signed in', 'act.auth.login_failed': 'Sign-in failed', 'act.auth.locked': 'Sign-in locked', 'act.auth.logout': 'Signed out',
      'act.member.create': 'Added member', 'act.member.update': 'Changed member', 'act.usage.export': 'Exported bill',
      'act.price.update': 'Changed model price', 'act.price.sync': 'Refreshed prices',
      'act.kb.upload': 'Uploaded document', 'act.kb.delete': 'Deleted document',
      kb: 'Knowledge', 'kb.title': 'Knowledge base', 'kb.subtitle': 'Documents shared in this organization. The agent searches them and cites sources.',
      'kb.readonly': 'Admins and AI business partners manage documents.', 'kb.upload': 'Upload', 'kb.hint': '.txt .md .csv .pdf .docx, up to 20MB each',
      'kb.col.title': 'Document', 'kb.col.size': 'Size', 'kb.col.status': 'Status', 'kb.col.chunks': 'Chunks', 'kb.col.uploader': 'Uploaded by', 'kb.col.at': 'Time',
      'kb.status.processing': 'Processing…', 'kb.status.ready': 'Ready', 'kb.status.failed': 'Failed', 'kb.delete': 'Delete', 'kb.confirmDelete': 'Delete this document?',
      'kb.empty': 'No documents yet', 'kb.search': 'Try a search', 'kb.searchPh': 'Ask a question to see which passages match', 'kb.searchBtn': 'Search', 'kb.noHit': 'No matching passages',
      'kb.uploading': 'Uploading…', 'kb.error': 'Could not load knowledge base',
      'act.skill.create': 'Published skill', 'act.skill.update': 'Changed skill', 'act.skill.delete': 'Deleted skill',
      skills: 'Skills', 'sk.title': 'Organization skills', 'sk.subtitle': 'Skills published for everyone. The agent uses them when relevant. Changes reach all members within about a minute.',
      'sk.readonly': 'Admins and AI business partners publish skills.', 'sk.new': 'New skill', 'sk.import': 'Import SKILL.md',
      'sk.col.name': 'Name', 'sk.col.desc': 'Description', 'sk.col.status': 'Status', 'sk.col.version': 'Version', 'sk.col.by': 'Updated by',
      'sk.on': 'Enabled', 'sk.off': 'Disabled', 'sk.edit': 'Edit', 'sk.enable': 'Enable', 'sk.disable': 'Disable', 'sk.delete': 'Delete', 'sk.confirmDelete': 'Delete this skill?',
      'sk.name': 'Name (lowercase letters, digits, hyphens, e.g. weekly-report)', 'sk.desc': 'Description: what it does and when to use it', 'sk.body': 'Instructions (Markdown: steps, format, examples)',
      'sk.files': 'Attached files', 'sk.fileHint': 'Optional: text files shipped with the skill, e.g. scripts/run.py, references/format.md. SKILL.md is generated from the fields above.',
      'sk.filePath': 'Relative path (e.g. scripts/run.py)', 'sk.fileBody': 'File content', 'sk.addFile': 'Add file', 'sk.removeFile': 'Remove',
      'sk.fileCount': 'attached files',
      'sk.save': 'Save and publish', 'sk.cancel': 'Cancel', 'sk.empty': 'No skills published yet', 'sk.error': 'Could not load skills',
      'sk.appr': 'Pending approval', 'sk.apprApprove': 'Approve', 'sk.apprReject': 'Reject', 'sk.apprWithdraw': 'Withdraw', 'sk.apprDone': 'Done',
      'sk.submitted': 'Submitted for approval. An admin still needs to approve it.', 'sk.confirmReject': 'Reject this request?', 'sk.stale': 'No longer applies',
      'sk.kind.create': 'New', 'sk.kind.update': 'Edit', 'sk.kind.delete': 'Delete',
      'sk.subtitleAibp': 'Your changes take effect for everyone after an admin approves them.',
      model: 'Model', 'mdl.title': 'Organization model', 'mdl.subtitle': 'Your organization uses its own model service (OpenAI-compatible API). The API key is stored encrypted and never reaches members or the agent. Changes apply to everyone immediately.',
      'mdl.readonly': 'Admins configure the organization model.', 'mdl.source.org': 'Organization', 'mdl.source.platform': 'Platform default', 'mdl.source.none': 'Not configured',
      'mdl.none': 'No model is configured yet, so the agent cannot chat. Fill in the details below.', 'mdl.noneMember': 'No model is configured yet. Ask an admin to set one up.',
      'mdl.current': 'Current model', 'mdl.baseUrl': 'API URL (e.g. https://api.deepseek.com/v1)', 'mdl.modelId': 'Model name (e.g. deepseek-chat)',
      'mdl.apiKey': 'API key', 'mdl.apiKeyKeep': 'Set. Leave empty to keep it', 'mdl.context': 'Context window (tokens)', 'mdl.maxTokens': 'Max output (tokens)',
      'mdl.test': 'Test connection', 'mdl.testing': 'Testing…', 'mdl.save': 'Save', 'mdl.clear': 'Remove organization model', 'mdl.confirmClear': 'Remove the organization model? The agent cannot chat until a model is configured again.',
      'mdl.updated': 'Last changed', 'mdl.error': 'Could not load model settings',
      mcp: 'MCP servers', 'mcp.title': 'Organization MCP servers', 'mcp.subtitle': "Register a remote MCP server and every member's agent gets its tools (mcp__name__tool). Auth headers are stored encrypted and never reach members.",
      'mcp.readonly': 'Admins and AI business partners register these MCP servers; the agent can call them directly.', 'mcp.new': 'Register server',
      'mcp.col.name': 'Name', 'mcp.col.desc': 'Description', 'mcp.col.url': 'URL', 'mcp.col.headers': 'Auth headers', 'mcp.col.status': 'Status',
      'mcp.name': 'Name (lowercase letters, digits, - or _, e.g. crm)', 'mcp.desc': 'Description (optional)', 'mcp.url': 'MCP URL (https://…, streamable-http)',
      'mcp.headers': 'Auth headers, one per line, e.g. Authorization: Bearer xxx', 'mcp.headersKeep': 'Leave empty to keep the current headers', 'mcp.confirmDelete': 'Delete this MCP server?',
      'mcp.empty': 'No MCP servers registered yet', 'mcp.error': 'Could not load MCP servers', 'mcp.save': 'Save', 'mcp.badHeader': 'Use "Name: value" for each header',
      agents: 'Digital employees', 'ag.title': 'Digital employees & teams', 'ag.subtitle': 'Roles preset by the admin. Every member can pick them in the agent picker; new sessions run with the role prompt and toolset. Changes reach all members within about a minute; running conversations are unaffected.',
      'ag.readonly': 'These digital employees are preset by admins and are ready to use.', 'ag.new': 'New digital employee',
      'ag.col.name': 'Name', 'ag.col.team': 'Team', 'ag.col.summary': 'Responsibilities', 'ag.col.status': 'Status', 'ag.col.version': 'Version',
      'ag.name': 'Role name (e.g. Sales assistant)', 'ag.team': 'Team (optional, e.g. Sales)', 'ag.summary': 'Responsibilities (shown on the preset card)',
      'ag.prompt': 'Role prompt (optional; generated from name and responsibilities if empty)', 'ag.confirmDelete': 'Delete this digital employee? Open conversations are unaffected, but new ones will no longer offer it.',
      'ag.empty': 'No digital employees preset yet', 'ag.error': 'Could not load digital employees', 'ag.save': 'Save',
      'act.agent.create': 'Created digital employee', 'act.agent.update': 'Changed digital employee', 'act.agent.delete': 'Deleted digital employee',
      'act.task.create': 'Created task', 'act.task.update': 'Changed task', 'act.task.delete': 'Deleted task',
      tasks: 'Tasks', 'tk.heading': 'Team task board',
      'tk.subtitle': 'Tasks shared across the organization. Members and digital employees can take them; digital employees can also list, create and update tasks from their own sessions.',
      'tk.scope.all': 'All', 'tk.scope.mine': 'Mine', 'tk.scope.open': 'Unclaimed',
      'tk.new': 'New task', 'tk.empty': 'No tasks yet', 'tk.error': 'Could not load tasks',
      'tk.col.title': 'Task', 'tk.col.assignee': 'Assignee', 'tk.col.priority': 'Priority', 'tk.col.due': 'Due', 'tk.col.status': 'Status', 'tk.col.action': 'Action',
      'tk.pri.low': 'Low', 'tk.pri.normal': 'Normal', 'tk.pri.high': 'High',
      'tk.st.todo': 'To do', 'tk.st.doing': 'In progress', 'tk.st.done': 'Done',
      'tk.unassigned': 'Unclaimed', 'tk.agentTag': 'digital employee',
      'tk.self': 'Me', 'tk.leaveOpen': 'Leave unclaimed', 'tk.groupMembers': 'Members', 'tk.groupAgents': 'Digital employees',
      'tk.ph.title': 'Task title: one line on what needs doing', 'tk.ph.detail': 'Details (optional): steps, acceptance criteria',
      'tk.save': 'Create task', 'tk.saveEdit': 'Save', 'tk.edit': 'Edit', 'tk.delete': 'Delete',
      'tk.confirmDelete': 'Delete this task?',
      'tk.run': 'Run as digital employee', 'tk.run.again': 'Run again', 'tk.run.queued': 'Run submitted; the result shows up here when it finishes',
      'tk.run.last': 'Last run', 'tk.run.wait': 'Result (refreshes automatically)', 'tk.run.output': 'Result and notes',
      'tk.run.st.queued': 'Queued', 'tk.run.st.running': 'Running', 'tk.run.st.succeeded': 'Succeeded', 'tk.run.st.failed': 'Failed', 'tk.run.st.skipped': 'Skipped',
      'act.project.create': 'Created project', 'act.project.update': 'Changed project', 'act.project.delete': 'Deleted project',
      'act.milestone.create': 'Added milestone', 'act.milestone.update': 'Changed milestone', 'act.milestone.delete': 'Deleted milestone',
      pm: 'Projects',
      'pm.heading': 'Project view', 'pm.subtitle': 'Group tasks into projects with an owner, dates and milestones; health and the weekly report are computed deterministically.',
      'pm.readonly': 'Projects are shared across the organization; only the creator, owner or an admin can edit one.',
      'pm.new': 'New project', 'pm.empty': 'No projects yet', 'pm.error': 'Could not load projects',
      'pm.col.name': 'Project', 'pm.col.owner': 'Owner', 'pm.col.health': 'Health', 'pm.col.tasks': 'Tasks', 'pm.col.ms': 'Milestones', 'pm.col.due': 'Due', 'pm.col.action': 'Action',
      'pm.state.on_track': 'On track', 'pm.state.at_risk': 'At risk', 'pm.state.overdue': 'Overdue', 'pm.state.archived': 'Archived',
      'pm.daysLeft': '{n} days left', 'pm.overdueDays': '{n} days overdue', 'pm.noDue': 'No due date', 'pm.noOwner': 'Unassigned',
      'pm.progress': '{done}/{total} done',
      'pm.open': 'Open', 'pm.back': 'Back to list', 'pm.edit': 'Edit', 'pm.archive': 'Archive', 'pm.unarchive': 'Unarchive', 'pm.delete': 'Delete',
      'pm.confirmDelete': 'Delete this project? Its tasks are kept and only unlinked.',
      'pm.name': 'Project name', 'pm.desc': 'Description (optional)', 'pm.owner': 'Owner', 'pm.start': 'Start date', 'pm.due': 'Due date', 'pm.status': 'Status',
      'pm.leaveOwner': 'Leave unassigned', 'pm.save': 'Save', 'pm.saveNew': 'Create project', 'pm.cancel': 'Cancel',
      'pm.ms.add': 'Add milestone', 'pm.ms.title': 'Milestone name (e.g. design review passed)', 'pm.ms.due': 'Target date', 'pm.ms.empty': 'No milestones yet',
      'pm.ms.toggle': 'Toggle done', 'pm.ms.delete': 'Delete milestone', 'pm.ms.confirmDelete': 'Delete this milestone?',
      'pm.ms.st.open': 'Open', 'pm.ms.st.done': 'Done',
      'pm.tasks': 'Project tasks', 'pm.tasks.empty': 'No tasks in this project yet', 'pm.tasks.hint': 'Pick the project when creating a task on the task board.',
      'pm.report': 'Weekly report', 'pm.copy': 'Copy report', 'pm.copied': 'Copied',
      'pm.project': 'Project', 'pm.noProject': 'No project',
      wf: 'Workflows',
      'wf.title': 'Organization workflows', 'wf.subtitle': 'Chain start, model, condition and end nodes on a canvas. The gateway runs them; every run and model call is recorded.',
      'wf.readonly': 'You can run enabled workflows. Admins and AI business partners create and edit them.',
      'wf.new': 'New workflow', 'wf.empty': 'No workflows yet', 'wf.error': 'Could not load workflows',
      'wf.col.name': 'Name', 'wf.col.nodes': 'Nodes', 'wf.col.status': 'Status', 'wf.col.version': 'Version', 'wf.col.by': 'Updated by', 'wf.col.last': 'Last run',
      'wf.on': 'Enabled', 'wf.off': 'Disabled', 'wf.run': 'Run', 'wf.edit': 'Edit', 'wf.delete': 'Delete',
      'wf.confirmDelete': 'Delete this workflow? Its run history is deleted too.',
      'wf.name': 'Name (1–64 chars)', 'wf.desc': 'Description (optional)', 'wf.save': 'Save', 'wf.back': 'Back to list', 'wf.enabled': 'Enabled',
      'wf.add': 'Add node', 'wf.start': 'Start', 'wf.model': 'Model', 'wf.condition': 'Condition', 'wf.end': 'End',
      'wf.true': 'true', 'wf.false': 'false', 'wf.link': 'Connect from here', 'wf.linking': 'Click the target node to connect', 'wf.unlink': 'Cancel',
      'wf.delNode': 'Delete node', 'wf.edges': 'Connections', 'wf.noEdges': 'No connections yet',
      'wf.hint': 'Click a node to edit it; drag to move. Condition nodes have true / false exits.',
      'wf.startHint': 'The run input becomes {{input}} and {{text}} for downstream nodes.',
      'wf.system': 'System prompt (optional)', 'wf.prompt': 'Prompt (use {{input}} for the original input, {{text}} for the current text)',
      'wf.op': 'Compare', 'wf.value': 'Value', 'wf.template': 'Output template (default {{text}})',
      'wf.op.contains': 'contains', 'wf.op.notContains': 'does not contain', 'wf.op.equals': 'equals', 'wf.op.notEquals': 'does not equal',
      'wf.runTitle': 'Run “{name}”', 'wf.input': 'Input', 'wf.runNow': 'Run', 'wf.running': 'Running… (up to ~3 minutes)',
      'wf.output': 'Output', 'wf.steps': 'Steps', 'wf.step.node': 'Node', 'wf.step.type': 'Type', 'wf.step.result': 'Result', 'wf.step.tokens': 'tokens',
      'wf.ok': 'Succeeded', 'wf.failed': 'Failed', 'wf.ms': 'Took {ms} ms', 'wf.history': 'Recent runs', 'wf.noHistory': 'No runs yet',
      'wf.badInput': 'Enter some input',
      'wf.triggers': 'Triggers', 'wf.triggersTitle': 'Triggers for “{name}”',
      'wf.trgHint': 'Schedules and webhooks run in the gateway, so they still fire while members are offline or containers are reclaimed.',
      'wf.trg.kind': 'Type', 'wf.trg.cond': 'Rule', 'wf.trg.state': 'State', 'wf.trg.next': 'Next run', 'wf.trg.last': 'Last fired', 'wf.trg.action': 'Actions',
      'wf.trg.schedule': 'Schedule', 'wf.trg.webhook': 'Webhook',
      'wf.trg.on': 'Enabled', 'wf.trg.off': 'Disabled', 'wf.trg.enable': 'Enable', 'wf.trg.disable': 'Disable',
      'wf.trg.cron': 'cron (min hour day month weekday, UTC+8)', 'wf.trg.input': 'Scheduled input (optional, defaults to “定时触发”)',
      'wf.trg.create': 'New trigger', 'wf.trg.rotate': 'Rotate token', 'wf.trg.delete': 'Delete',
      'wf.trg.confirmDelete': 'Delete this trigger?', 'wf.trg.empty': 'No triggers yet',
      'wf.trg.tokenOnce': 'The token in this URL is shown only once — copy it now; if lost, rotate. Webhook body can be plain text or {"input":"…"}.',
      'wf.trg.copy': 'Copy', 'wf.trg.copied': 'Copied',
      'wf.trg.status.skipped': 'Workflow disabled, skipped', 'wf.trg.status.busy': 'Previous run still going',
      'wf.trg.status.no_actor': 'No eligible runner', 'wf.trg.status.cron_invalid': 'Invalid cron, disabled',
      'wf.trg.webhookHint': 'Creating one returns a one-time URL; POST to it from any external system to run this workflow.',
      'cp': 'Copilot API', 'cp.title': 'External Copilot API', 'cp.subtitle': 'Issue tokens for external systems (website chat, WeCom bots, ERP). They call this org’s Copilot with the org model and knowledge base; usage is billed and every call is audited.',
      'cp.endpoint': 'Endpoint', 'cp.hint': 'POST with Authorization: Bearer <token>; body {"question":"…","history":[…],"useKb":true}. Server-to-server; CORS is not enabled.',
      'cp.name': 'Token name (e.g. website chat)', 'cp.create': 'Issue token',
      'cp.freshTitle': 'New token “{name}”', 'cp.tokenOnce': 'This token is shown only once — copy it now; if lost, rotate.',
      'cp.curlHint': 'Example:',
      'cp.col.name': 'Name', 'cp.col.prefix': 'Prefix', 'cp.col.state': 'State', 'cp.col.last': 'Last used',
      'cp.never': 'Never', 'cp.empty': 'No tokens yet', 'cp.confirmDelete': 'Delete this token? Callers with it will stop working immediately.',
      'cp.error': 'Could not load Copilot tokens',
      'cp.tryTitle': 'Try it', 'cp.tryHint': 'Ask one question as yourself to verify model and knowledge-base settings; no token needed.',
      'cp.tryQ': 'Ask a question', 'cp.tryRun': 'Ask', 'cp.needQ': 'Enter a question first', 'cp.cites': '{n} source(s) cited',
      'nd': 'Notifications', 'nd.title': 'Notification channels', 'nd.subtitle': 'Push approval requests, task assignments and trigger failures to member email or a WeCom group bot.',
      'nd.error': 'Could not load notification channels',
      'nd.new': 'New channel', 'nd.col.name': 'Name', 'nd.col.kind': 'Type', 'nd.col.events': 'Events', 'nd.col.to': 'Recipients / host', 'nd.col.state': 'State', 'nd.col.last': 'Last sent',
      'nd.kind.email': 'Email', 'nd.kind.wecom': 'WeCom group bot',
      'nd.ev.approval.pending': 'Approval pending', 'nd.ev.task.assigned': 'Task assigned', 'nd.ev.trigger.failed': 'Trigger failed',
      'nd.name': 'Channel name (e.g. ops alerts)', 'nd.events': 'Events', 'nd.members': 'Recipients', 'nd.url': 'Group bot webhook URL',
      'nd.urlHint': 'Group settings → Group bots → Add → copy the webhook URL. Stored encrypted; the list shows only the host.',
      'nd.save': 'Save', 'nd.cancel': 'Cancel', 'nd.edit': 'Edit', 'nd.test': 'Send test', 'nd.testOk': 'Sent — check the receiving side',
      'nd.empty': 'No channels yet. Add one and matching events will be pushed automatically.',
      'nd.needName': 'Name the channel', 'nd.needEvents': 'Pick at least one event', 'nd.needMembers': 'Pick at least one recipient', 'nd.needUrl': 'Enter the webhook URL',
      'nd.confirmDelete': 'Delete this channel?', 'nd.never': 'Never', 'nd.host': 'Host {host}', 'nd.loadingMembers': 'Loading members…',
      'nd.hist.title': 'Delivery history', 'nd.hist.hint': 'Failed sends retry automatically up to 3 times (1 / 5 / 15 min); use “Retry” to queue one immediately.',
      'nd.hist.refresh': 'Refresh', 'nd.hist.empty': 'No deliveries yet', 'nd.hist.loadFailed': 'Could not load delivery history',
      'nd.hist.col.time': 'Time', 'nd.hist.col.channel': 'Channel', 'nd.hist.col.event': 'Event', 'nd.hist.col.status': 'Status', 'nd.hist.col.attempts': 'Tries', 'nd.hist.col.error': 'Error',
      'nd.hist.st.ok': 'Sent', 'nd.hist.st.pending': 'Queued', 'nd.hist.st.error': 'Failed',
      'nd.hist.retry': 'Retry', 'nd.hist.retryQueued': 'Queued again — sends within half a minute',
      'act.notify.delivery.retry': 'Retried notification delivery',
      'act.notify.channel.create': 'Created notification channel', 'act.notify.channel.update': 'Changed notification channel',
      'act.notify.channel.delete': 'Deleted notification channel', 'act.notify.channel.test': 'Sent test notification',
      'act.copilot.token.create': 'Issued Copilot token', 'act.copilot.token.update': 'Changed Copilot token',
      'act.copilot.token.rotate': 'Rotated Copilot token', 'act.copilot.token.delete': 'Deleted Copilot token', 'act.copilot.answer': 'Copilot external answer',
      'act.workflow.create': 'Created workflow', 'act.workflow.update': 'Changed workflow', 'act.workflow.delete': 'Deleted workflow', 'act.workflow.run': 'Ran workflow',
      'wecom': 'WeCom login', 'wecom.title': 'WeCom QR sign-in', 'wecom.subtitle': 'After you configure the WeCom app, members can sign in by scanning on the login page. The app secret is encrypted and never echoed back.',
      'wecom.error': 'Could not load WeCom settings',
      'wecom.enabled': 'Enable QR sign-in',
      'wecom.corpid': 'CorpID (starts with ww)', 'wecom.agentid': 'AgentID', 'wecom.secret': 'App secret', 'wecom.secretKeep': 'Saved — leave blank to keep',
      'wecom.fileName': 'Domain verification file name (e.g. WW_verify_xxx.txt, optional)', 'wecom.fileContent': 'Verification file content',
      'wecom.callback': 'Callback URL (set as the trusted domain for app login)', 'wecom.save': 'Save',
      'wecom.hint': 'Once enabled, the login page shows a WeCom sign-in button. If a member scans before being bound, the page shows their WeCom account for an admin to fill in under Members.',
      'wecom.contactSecret': 'Contact sync secret (WeCom console → Contacts sync; different from the app secret)',
      'wecom.syncTitle': 'Contact sync', 'wecom.syncNow': 'Sync now', 'wecom.syncNever': 'Never synced', 'wecom.syncRunning': 'Syncing…',
      'wecom.lastSync': 'Last sync',
      'wecom.syncOk': 'Last sync succeeded', 'wecom.syncError': 'Last sync failed',
      'wecom.syncStats': 'Scanned {scanned} · auto-bound {bound} · deactivated {deactivated} · pending {pending}',
      'wecom.syncPending': 'Members to create', 'wecom.syncPendingNone': 'Nothing to create',
      'wecom.createAll': 'Create all', 'wecom.ignore': 'Ignore', 'wecom.createDone': 'Created {created}, skipped {skipped}',
      'wecom.departed': '{n} left the directory (deactivated automatically)',
      'wecom.syncHint': 'Sync pulls everyone with the contact sync secret: matching emails are bound automatically and members who left are deactivated. Created members use placeholder emails and can only sign in by scanning.',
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
      'center.tab.skills': 'Skills', 'center.tab.members': 'Members', 'center.tab.usage': 'Usage', 'center.tab.more': 'More',
      'center.close': 'Close', 'center.newSkill': 'New skill', 'center.manageMembers': 'Manage members',
      'center.searchSkill': 'Search name or description', 'center.all': 'All', 'center.on': 'Published', 'center.off': 'Disabled',
      'center.skillHint': 'Skills published by the organization; enabled ones apply to every member.',
      'center.kpi.cache': '{n}% cached', 'center.kpi.perReq': '{n} avg / request',
      'center.memberReq': 'Requests', 'center.memberTokens': 'Tokens', 'center.memberShare': 'Share',
      'center.moreHint': 'These open the existing management dialogs; changes take effect immediately.',
      'center.agents': 'Digital employees', 'center.agentsHint': 'Digital employees and tasks',
      'center.workflows': 'Workflows', 'center.workflowsHint': 'Definitions and runs',
      'center.mcp': 'MCP · API', 'center.mcpHint': 'External tools and services',
      'center.kb': 'Knowledge base', 'center.kbHint': 'Shared documents and retrieval',
      'center.model': 'Model service', 'center.modelHint': 'Custom model endpoint and limits',
      'center.audit': 'Audit log', 'center.auditHint': 'Sign-ins, members and exports',
      'center.notify': 'Notifications', 'center.notifyHint': 'Alerts and email delivery',
      'center.wecom': 'WeCom', 'center.wecomHint': 'QR sign-in and directory sync',
      'center.empty': 'Nothing here yet', 'center.loadFail': 'Failed to load: {msg}',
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
.apd-u-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-bottom: 20px; }
@media (max-width: 720px) { .apd-u-tiles { grid-template-columns: repeat(2, 1fr); } }
.apd-u-tile { padding: 12px 14px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2)); }
.apd-u-tile b { display: block; font-size: 20px; font-weight: 500; margin-top: 2px; font-variant-numeric: tabular-nums; }
.apd-u-tile span { color: var(--dsw-alias-label-secondary); font-size: 12px; }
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

    const fmtTokens = n => n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : String(n)

    /** 最近 6 个月（北京时间） */
    function recentMonths() {
      const now = new Date(Date.now() + 8 * 3600e3)
      return Array.from({ length: 6 }, (_, i) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1)).toISOString().slice(0, 7))
    }

    function MyUsage(props) {
      const [total, setTotal] = React.useState(null)
      React.useEffect(() => {
        let live = true
        api('GET', '/__aipaddle/api/org/usage').then(d => {
          const mine = d.members.find(m => m.id === d.me)
          if (live && mine) setTotal(mine.prompt + mine.completion)
        }).catch(() => {})
        return () => { live = false }
      }, [])
      return h(React.Fragment, null,
        h('span', { className: 'apd-org-k' }, props.t('myUsage')),
        h('span', { className: 'apd-org-v', 'data-testid': 'aipaddle-my-usage' }, total === null ? '—' : `${fmtTokens(total)} tokens`))
    }

    /** 金额小到看不见时多给两位小数，免得一屏都是 ¥0.00 */
    const fmtMoney = n => n === null || n === undefined ? '—' : `¥${n > 0 && n < 0.01 ? n.toFixed(4) : n.toFixed(2)}`
    const fmtAt = iso => iso ? new Date(iso).toLocaleString() : '—'

    function PricesDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [draft, setDraft] = React.useState({})
      const [msg, setMsg] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const canEdit = props.role === 'Admin'
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/org/prices').then(d => {
        setData(d)
        setDraft(Object.fromEntries(d.prices.map(p => [p.model, { input: p.input === null ? '' : String(p.input), output: p.output === null ? '' : String(p.output) }])))
      }).catch(e => setMsg({ kind: 'error', text: `${t('price.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const run = fn => { setBusy(true); setMsg(null); fn().then(() => load()).catch(e => setMsg({ kind: 'error', text: e.message })).finally(() => setBusy(false)) }
      const save = model => run(() => api('POST', '/__aipaddle/api/org/prices', {
        model,
        input: draft[model]?.input === '' ? null : Number(draft[model]?.input),
        output: draft[model]?.output === '' ? null : Number(draft[model]?.output),
      }))
      const reset = model => run(() => api('DELETE', `/__aipaddle/api/org/prices/${encodeURIComponent(model)}`))
      const refresh = () => run(() => api('POST', '/__aipaddle/api/org/prices/refresh'))
      const set = (model, k, v) => setDraft({ ...draft, [model]: { ...(draft[model] ?? {}), [k]: v } })
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('price.title'), 'data-testid': 'aipaddle-prices-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('price.title')), h('p', null, t('price.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              canEdit ? h('button', { type: 'button', className: 'apd-org-primary', disabled: busy, 'data-testid': 'aipaddle-prices-refresh', onClick: refresh }, busy ? t('price.refreshing') : t('price.refresh')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          data ? h('p', { className: 'apd-m-off' },
            t('price.note').replace('{n}', data.prices.filter(p => p.input !== null || p.output !== null).length),
            ' ',
            data.ok ? `${t('price.updated')} ${fmtAt(data.fetchedAt)}（1 USD ≈ ${data.usdCny} CNY）` : `${t('price.stale').replace('{at}', fmtAt(data.fetchedAt))}${data.detail ? `：${data.detail}` : ''}`) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null,
              h('th', null, t('price.model')), h('th', { className: 'apd-u-num' }, t('price.in')), h('th', { className: 'apd-u-num' }, t('price.out')),
              h('th', null, t('price.source')), h('th', null, t('price.updated')), canEdit ? h('th', null, t('col.action')) : null)),
            h('tbody', null, (data?.prices ?? []).map(p => h('tr', { key: p.model, 'data-testid': `price-row-${p.model}` },
              h('td', { style: { fontFamily: 'ui-monospace, monospace' } }, p.model),
              h('td', { className: 'apd-u-num' }, canEdit
                ? h('input', { className: 'apd-u-num', style: { width: 96, textAlign: 'right' }, inputMode: 'decimal', 'aria-label': `${p.model} ${t('price.in')}`, value: draft[p.model]?.input ?? '', onChange: e => set(p.model, 'input', e.target.value) })
                : (p.input === null ? '—' : p.input)),
              h('td', { className: 'apd-u-num' }, canEdit
                ? h('input', { className: 'apd-u-num', style: { width: 96, textAlign: 'right' }, inputMode: 'decimal', 'aria-label': `${p.model} ${t('price.out')}`, value: draft[p.model]?.output ?? '', onChange: e => set(p.model, 'output', e.target.value) })
                : (p.output === null ? '—' : p.output)),
              h('td', { className: 'apd-m-off' }, p.manual ? t('price.manual') : p.catalogKey ? `${t('price.auto')} · ${p.catalogKey}` : t('price.notPriced')),
              h('td', { className: 'apd-m-off' }, fmtAt(p.updatedAt)),
              canEdit ? h('td', null, h('div', { className: 'apd-u-bar' },
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, disabled: busy, onClick: () => save(p.model) }, t('price.save')),
                p.manual ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, disabled: busy, onClick: () => reset(p.model) }, t('price.reset')) : null)) : null)))),
          data && data.prices.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('price.none')) : null)),
        document.body)
    }

    function UsageDialog(props) {
      const t = props.t
      const months = recentMonths()
      const [month, setMonth] = React.useState(months[0])
      const [data, setData] = React.useState(null)
      const [err, setErr] = React.useState(null)
      const [prices, setPrices] = React.useState(false)
      React.useEffect(() => {
        setData(null); setErr(null)
        api('GET', `/__aipaddle/api/org/usage?month=${month}`).then(setData).catch(e => setErr(`${t('usage.error')}：${e.message}`))
      }, [month])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const tot = data?.totals
      const tile = (label, v) => h('div', { className: 'apd-u-tile' }, h('span', null, label), h('b', null, v))
      const money = data?.money
      const note = money && money.fetchedAt
        ? t(money.ok ? 'usage.note' : 'usage.noteStale').replace('{at}', fmtAt(money.fetchedAt))
        : null
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('usage.title'), 'data-testid': 'aipaddle-usage-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('usage.title')), h('p', null, data?.scope === 'self' ? t('usage.self') : t('usage.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              h('select', { value: month, 'aria-label': t('usage.month'), onChange: e => setMonth(e.target.value) }, months.map(m => h('option', { key: m, value: m }, m))),
              data?.scope === 'org' ? h('a', { href: `/__aipaddle/api/org/usage?month=${month}&format=csv`, download: true, 'data-testid': 'aipaddle-usage-csv' }, t('usage.csv')) : null,
              props.canManage ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-prices-button', onClick: () => setPrices(true) }, t('usage.prices')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          err ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, err) : null,
          tot ? h('div', { className: 'apd-u-tiles' },
            tile(t('usage.money'), fmtMoney(tot.amount)), tile(t('usage.total'), fmtTokens(tot.prompt + tot.completion)), tile(t('usage.calls'), tot.calls),
            tile(t('usage.prompt'), fmtTokens(tot.prompt)), tile(t('usage.completion'), fmtTokens(tot.completion))) : null,
          data ? h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null,
              h('th', null, t('col.name')), h('th', null, t('col.email')),
              ['calls', 'prompt', 'completion', 'cached', 'total'].map(k => h('th', { key: k, className: 'apd-u-num' }, t(`usage.${k}`))),
              h('th', { className: 'apd-u-num' }, t('usage.amount')))),
            h('tbody', null, data.members.map(m => h('tr', { key: m.id, 'data-testid': `usage-row-${m.email}` },
              h('td', null, m.name), h('td', { className: 'apd-m-off' }, m.email),
              h('td', { className: 'apd-u-num' }, m.calls), h('td', { className: 'apd-u-num' }, fmtTokens(m.prompt)),
              h('td', { className: 'apd-u-num' }, fmtTokens(m.completion)), h('td', { className: 'apd-u-num apd-m-off' }, fmtTokens(m.cached)),
              h('td', { className: 'apd-u-num' }, fmtTokens(m.prompt + m.completion)),
              h('td', { className: 'apd-u-num', 'data-testid': `usage-amount-${m.email}` }, fmtMoney(m.amount)))))) : null,
          data && data.models.length ? h(React.Fragment, null,
            h('h3', { className: 'apd-u-h3' }, t('usage.byModel')),
            h('table', { className: 'apd-m-table' },
              h('thead', null, h('tr', null, h('th', null, t('usage.model')), ['calls', 'prompt', 'completion'].map(k => h('th', { key: k, className: 'apd-u-num' }, t(`usage.${k}`))), h('th', { className: 'apd-u-num' }, t('usage.amount')))),
              h('tbody', null, data.models.map(m => h('tr', { key: m.model },
                h('td', null, m.model), h('td', { className: 'apd-u-num' }, m.calls),
                h('td', { className: 'apd-u-num' }, fmtTokens(m.prompt)), h('td', { className: 'apd-u-num' }, fmtTokens(m.completion)),
                h('td', { className: 'apd-u-num apd-m-off' }, m.priced ? fmtMoney(m.amount) : t('price.notPriced'))))))) : null,
          note ? h('p', { className: 'apd-m-off', style: { marginTop: 12 } }, note) : null,
          money && money.unpriced.length ? h('p', { className: 'apd-m-off' }, t('usage.unpriced').replace('{models}', money.unpriced.join('、'))) : null,
          data && tot.calls === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('usage.empty')) : null),
        prices ? h(PricesDialog, { t, role: props.role, onClose: () => setPrices(false) }) : null),
        document.body)
    }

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

    const fmtSize = n => n >= 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`

    function KbDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [query, setQuery] = React.useState('')
      const [hits, setHits] = React.useState(null)
      const fileRef = React.useRef(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/kb/documents').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('kb.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      // 有文档在处理中就每 2 秒刷新一次
      React.useEffect(() => {
        if (!data?.documents.some(d => d.status === 'processing')) return
        const id = setTimeout(load, 2000)
        return () => clearTimeout(id)
      }, [data])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const upload = async e => {
        const file = e.target.files?.[0]
        if (!file) return
        setMsg({ kind: 'info', text: t('kb.uploading') })
        try {
          const r = await fetch('/__aipaddle/api/kb/documents', { method: 'POST', headers: { 'x-aipaddle-csrf': '1', 'x-file-name': encodeURIComponent(file.name), 'content-type': 'application/octet-stream' }, body: file })
          const d = await r.json().catch(() => ({}))
          if (!r.ok) throw new Error(d.error || String(r.status))
          setMsg(null)
          load()
        } catch (err) { setMsg({ kind: 'error', text: err.message }) }
        e.target.value = ''
      }
      const remove = id => { if (window.confirm(t('kb.confirmDelete'))) api('DELETE', `/__aipaddle/api/kb/documents/${id}`).then(load).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const search = e => { e.preventDefault(); if (query.trim()) api('POST', '/__aipaddle/api/kb/search', { query }).then(d => setHits(d.results)).catch(err => setMsg({ kind: 'error', text: err.message })) }
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('kb.title'), 'data-testid': 'aipaddle-kb-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('kb.title')), h('p', null, data && !data.canManage ? t('kb.readonly') : t('kb.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              data?.canManage ? h(React.Fragment, null,
                h('input', { ref: fileRef, type: 'file', accept: '.txt,.md,.markdown,.csv,.pdf,.docx', style: { display: 'none' }, onChange: upload, 'data-testid': 'aipaddle-kb-file' }),
                h('button', { type: 'button', className: 'apd-org-primary', title: t('kb.hint'), onClick: () => fileRef.current?.click() }, t('kb.upload'))) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['title', 'size', 'status', 'chunks', 'uploader', 'at'].map(k => h('th', { key: k }, t(`kb.col.${k}`))), data?.canManage ? h('th', null, t('col.action')) : null)),
            h('tbody', null, (data?.documents ?? []).map(d => h('tr', { key: d.id, 'data-testid': `kb-row-${d.filename}`, 'data-status': d.status },
              h('td', null, d.title), h('td', { className: 'apd-m-off' }, fmtSize(d.size)),
              h('td', { className: d.status === 'ready' ? '' : 'apd-m-off', title: d.error || '' }, t(`kb.status.${d.status}`), d.error ? `：${d.error}` : ''),
              h('td', { className: 'apd-u-num' }, d.chunks), h('td', null, d.uploader ?? '—'), h('td', { className: 'apd-m-off' }, new Date(d.createdAt).toLocaleString()),
              data.canManage ? h('td', null, h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => remove(d.id) }, t('kb.delete'))) : null)))),
          data && data.documents.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('kb.empty')) : null,
          h('h3', { className: 'apd-u-h3' }, t('kb.search')),
          h('form', { className: 'apd-kb-row', onSubmit: search },
            h('input', { type: 'text', value: query, placeholder: t('kb.searchPh'), 'aria-label': t('kb.search'), onChange: e => setQuery(e.target.value), 'data-testid': 'aipaddle-kb-query' }),
            h('button', { type: 'submit', className: 'apd-org-primary' }, t('kb.searchBtn'))),
          hits ? (hits.length === 0 ? h('p', { className: 'apd-m-off' }, t('kb.noHit')) : h('div', { className: 'apd-kb-hits', 'data-testid': 'aipaddle-kb-hits' },
            hits.map(x => h('div', { key: `${x.documentId}-${x.ord}`, className: 'apd-kb-hit' }, h('b', null, `[${x.n}]《${x.title}》 `), h('span', { className: 'apd-m-off' }, x.score), '\n', x.content)))) : null)),
        document.body)
    }

    /** 解析导入的 SKILL.md：取 frontmatter 里的 name / description，其余为正文 */
    function parseSkillMd(text) {
      const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text.replace(/^\ufeff/, ''))
      if (!m) return { body: text }
      const field = k => {
        const line = m[1].split(/\r?\n/).find(l => l.startsWith(`${k}:`))
        if (!line) return ''
        const v = line.slice(k.length + 1).trim()
        try { return v.startsWith('"') ? JSON.parse(v) : v.replace(/^'(.*)'$/, '$1') } catch { return v }
      }
      return { name: field('name'), description: field('description'), body: m[2].trim() }
    }

    function SkillsDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      // seed 由管理中心传入：新建即空表单，编辑即携该技能的现有内容
      const [form, setForm] = React.useState(props.seed ?? null)
      const fileRef = React.useRef(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/skills').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('sk.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = p => { setMsg({ kind: 'info', text: t('saving') }); p.then(d => { setMsg({ kind: 'info', text: d && d.pending ? t('sk.submitted') : t('saved') }); setForm(null); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const decide = (a, verb) => {
        setMsg({ kind: 'info', text: t('saving') })
        api('POST', `/__aipaddle/api/approvals/${a.id}/${verb}`).then(r => {
          setMsg({ kind: 'info', text: r && r.stale ? `${t('sk.stale')}：${r.stale}` : t('sk.apprDone') })
          return load()
        }).catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const reject = a => { if (!window.confirm(t('sk.confirmReject'))) return; decide(a, 'reject') }
      const save = e => {
        e.preventDefault()
        // 附文件是全量替换：提交时给出的列表就是最终列表
        const files = (form.files ?? []).filter(f => f.path.trim() || f.content).map(f => ({ path: f.path.trim(), content: f.content }))
        act(form.id
          ? api('PATCH', `/__aipaddle/api/skills/${form.id}`, { description: form.description, body: form.body, files })
          : api('POST', '/__aipaddle/api/skills', { name: form.name, description: form.description, body: form.body, files }))
      }
      const setFile = (i, patch) => setForm(f => ({ ...f, files: f.files.map((x, j) => (j === i ? { ...x, ...patch } : x)) }))
      const addFile = () => setForm(f => ({ ...f, files: [...(f.files ?? []), { path: '', content: '' }] }))
      const removeFile = i => setForm(f => ({ ...f, files: f.files.filter((_, j) => j !== i) }))
      const importFile = async e => {
        const f = e.target.files?.[0]
        if (!f) return
        const p = parseSkillMd(await f.text())
        setForm({ name: p.name || '', description: p.description || '', body: p.body || '', files: [] })
        e.target.value = ''
      }
      const manage = data?.canManage
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('sk.title'), 'data-testid': 'aipaddle-skills-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('sk.title')), h('p', null, data && !manage ? t('sk.readonly') : data?.role === 'AIBP' ? t('sk.subtitleAibp') : t('sk.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              manage ? h(React.Fragment, null,
                h('input', { ref: fileRef, type: 'file', accept: '.md', style: { display: 'none' }, onChange: importFile }),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => fileRef.current?.click() }, t('sk.import')),
                h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-skill-new', onClick: () => setForm({ name: '', description: '', body: '', files: [] }) }, t('sk.new'))) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          data && data.approvals?.length ? h('div', { 'data-testid': 'aipaddle-approvals', style: { marginTop: 16 } },
            h('h3', { style: { fontSize: 13, fontWeight: 500, margin: '0 0 8px' } }, `${t('sk.appr')} · ${data.approvals.length}`),
            h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 } },
              data.approvals.map(a => h('li', { key: a.id, 'data-testid': `skill-approval-${a.name}`, style: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: '8px 12px', border: '1px solid rgba(255,255,255,.1)', borderRadius: 8 } },
                h('span', { style: { fontFamily: 'ui-monospace, monospace' } }, `${t(`sk.kind.${a.kind.split('.')[1]}`)} ${a.name}`),
                h('span', { className: 'apd-m-off', style: { fontSize: 12 } }, `${a.requestedBy ?? '—'} · ${new Date(a.requestedAt).toLocaleString()}`),
                h('div', { className: 'apd-u-bar', style: { marginLeft: 'auto' } },
                  data.canApprove ? h('button', { type: 'button', className: 'apd-org-primary', style: { marginTop: 0 }, 'data-testid': `skill-approve-${a.name}`, onClick: () => decide(a, 'approve') }, t('sk.apprApprove')) : null,
                  data.canApprove ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `skill-reject-${a.name}`, onClick: () => reject(a) }, t('sk.apprReject')) : null,
                  a.mine ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `skill-withdraw-${a.name}`, onClick: () => decide(a, 'withdraw') }, t('sk.apprWithdraw')) : null))))) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['name', 'desc', 'status', 'version', 'by'].map(k => h('th', { key: k }, t(`sk.col.${k}`))), manage ? h('th', null, t('col.action')) : null)),
            h('tbody', null, (data?.skills ?? []).map(sk => h('tr', { key: sk.id, 'data-testid': `skill-row-${sk.name}` },
              h('td', { style: { fontFamily: 'ui-monospace, monospace' } }, sk.name),
              h('td', null, sk.description, sk.files?.length ? h('span', { className: 'apd-m-off' }, ` · ${sk.files.length} ${t('sk.fileCount')}`) : null),
              h('td', { className: sk.enabled ? '' : 'apd-m-off' }, t(sk.enabled ? 'sk.on' : 'sk.off')),
              h('td', { className: 'apd-u-num' }, `v${sk.version}`),
              h('td', { className: 'apd-m-off' }, sk.updatedBy ?? '—'),
              manage ? h('td', null, h('div', { className: 'apd-u-bar' },
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm({ id: sk.id, name: sk.name, description: sk.description, body: sk.body, files: sk.files ?? [] }) }, t('sk.edit')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => act(api('PATCH', `/__aipaddle/api/skills/${sk.id}`, { enabled: !sk.enabled })) }, t(sk.enabled ? 'sk.disable' : 'sk.enable')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => { if (window.confirm(t('sk.confirmDelete'))) act(api('DELETE', `/__aipaddle/api/skills/${sk.id}`)) } }, t('sk.delete')))) : null)))),
          data && data.skills.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('sk.empty')) : null,
          form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-skill-form' },
            h('input', { required: true, placeholder: t('sk.name'), 'aria-label': t('sk.name'), value: form.name, disabled: !!form.id, pattern: '[a-z0-9]+(-[a-z0-9]+)*', onChange: e => setForm({ ...form, name: e.target.value }) }),
            h('input', { required: true, placeholder: t('sk.desc'), 'aria-label': t('sk.desc'), value: form.description, onChange: e => setForm({ ...form, description: e.target.value }) }),
            h('textarea', { required: true, placeholder: t('sk.body'), 'aria-label': t('sk.body'), value: form.body, onChange: e => setForm({ ...form, body: e.target.value }) }),
            h('div', { className: 'apd-sk-files' },
              h('div', { className: 'apd-u-bar' },
                h('span', null, t('sk.files')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0, marginLeft: 'auto' }, onClick: addFile }, t('sk.addFile'))),
              h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: 0 } }, t('sk.fileHint')),
              (form.files ?? []).map((f, i) => h('div', { key: i, className: 'apd-sk-file', 'data-testid': `aipaddle-skill-file-${i}` },
                h('div', { className: 'apd-u-bar' },
                  h('input', { placeholder: t('sk.filePath'), 'aria-label': t('sk.filePath'), value: f.path, onChange: e => setFile(i, { path: e.target.value }) }),
                  h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => removeFile(i) }, t('sk.removeFile'))),
                h('textarea', { placeholder: t('sk.fileBody'), 'aria-label': t('sk.fileBody'), value: f.content, onChange: e => setFile(i, { content: e.target.value }) })))),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'submit', className: 'apd-org-primary' }, t('sk.save')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('sk.cancel')))) : null)),
        document.body)
    }

    /** 「名称: 值」逐行解析；返回 null 表示格式不对 */
    function parseHeaders(text) {
      const out = {}
      for (const line of text.split('\n').map(l => l.trim()).filter(Boolean)) {
        const i = line.indexOf(':')
        if (i <= 0) return null
        out[line.slice(0, i).trim()] = line.slice(i + 1).trim()
      }
      return out
    }

    function ModelDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/model').then(d => {
        setData(d)
        setForm({ baseUrl: d.baseUrl ?? 'https://', modelId: d.modelId && d.source === 'org' ? d.modelId : '', apiKey: '', contextWindow: d.contextWindow ?? 65536, maxTokens: d.maxTokens ?? 8192 })
      }).catch(e => setMsg({ kind: 'error', text: `${t('mdl.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const payload = () => ({ baseUrl: form.baseUrl, modelId: form.modelId, contextWindow: Number(form.contextWindow), maxTokens: Number(form.maxTokens), ...(form.apiKey ? { apiKey: form.apiKey } : {}) })
      const save = e => {
        e.preventDefault()
        setMsg({ kind: 'info', text: t('saving') })
        api('PUT', '/__aipaddle/api/model', payload()).then(() => { setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const test = () => {
        setMsg({ kind: 'info', text: t('mdl.testing') })
        api('POST', '/__aipaddle/api/model/test', payload()).then(r => setMsg({ kind: r.ok ? 'info' : 'error', text: r.message })).catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const [confirming, setConfirming] = React.useState(false)
      const clear = () => api('DELETE', '/__aipaddle/api/model').then(() => { setConfirming(false); setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(err => setMsg({ kind: 'error', text: err.message }))
      const manage = data?.canManage
      const field = (key, label, extra = {}) => h('label', { className: 'apd-mdl-field' }, h('span', null, label),
        h('input', { id: `apd-mdl-${key}`, value: form[key], onChange: e => setForm({ ...form, [key]: e.target.value }), ...extra }))
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES + '.apd-mdl-field{display:grid;gap:4px;font-size:12px;color:var(--apd-muted,#888)}.apd-mdl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}'),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('mdl.title'), 'data-testid': 'aipaddle-model-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('mdl.title')), h('p', null, data && !manage ? t('mdl.readonly') : t('mdl.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status', 'data-testid': 'aipaddle-model-msg' }, msg.text) : null,
          data ? h('div', { className: 'apd-org-card', 'data-testid': 'aipaddle-model-status' },
            h('span', { className: 'apd-org-k' }, t('mdl.current')),
            h('span', { className: 'apd-org-v' }, data.source === 'org' ? `${data.modelId}（${t('mdl.source.org')}）` : t(`mdl.source.${data.source}`)),
            manage && data.updatedAt ? h('span', { className: 'apd-org-k' }, t('mdl.updated')) : null,
            manage && data.updatedAt ? h('span', { className: 'apd-org-v' }, `${new Date(data.updatedAt).toLocaleString()} · ${data.updatedBy ?? ''}`) : null) : null,
          data && data.source === 'none' ? h('p', { className: 'apd-m-off', style: { marginTop: 12 } }, t(manage ? 'mdl.none' : 'mdl.noneMember')) : null,
          manage && form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-model-form', autoComplete: 'off' },
            field('baseUrl', t('mdl.baseUrl'), { required: true, type: 'url' }),
            field('modelId', t('mdl.modelId'), { required: true }),
            field('apiKey', t('mdl.apiKey'), { type: 'password', placeholder: data.hasKey ? t('mdl.apiKeyKeep') : '', autoComplete: 'new-password' }),
            h('div', { className: 'apd-mdl-grid' },
              field('contextWindow', t('mdl.context'), { type: 'number', min: 4096 }),
              field('maxTokens', t('mdl.maxTokens'), { type: 'number', min: 256 })),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'submit', className: 'apd-org-primary', 'data-testid': 'aipaddle-model-save' }, t('mdl.save')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-model-test', onClick: test }, t('mdl.test')),
              data.source === 'org' ? (confirming
                ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: clear }, t('mdl.confirmClear'))
                : h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setConfirming(true) }, t('mdl.clear'))) : null)) : null)),
        document.body)
    }

    function McpDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/mcp').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('mcp.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = p => { setMsg({ kind: 'info', text: t('saving') }); p.then(() => { setMsg({ kind: 'info', text: t('saved') }); setForm(null); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const save = e => {
        e.preventDefault()
        const headers = form.headers.trim() ? parseHeaders(form.headers) : undefined
        if (headers === null) { setMsg({ kind: 'error', text: t('mcp.badHeader') }); return }
        act(form.id
          ? api('PATCH', `/__aipaddle/api/mcp/${form.id}`, { description: form.description, url: form.url, ...(headers ? { headers } : {}) })
          : api('POST', '/__aipaddle/api/mcp', { name: form.name, description: form.description, url: form.url, headers: headers ?? {} }))
      }
      const manage = data?.canManage
      const cols = manage ? ['name', 'desc', 'url', 'headers', 'status'] : ['name', 'desc']
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('mcp.title'), 'data-testid': 'aipaddle-mcp-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('mcp.title')), h('p', null, data && !manage ? t('mcp.readonly') : t('mcp.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              manage ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-mcp-new', onClick: () => setForm({ name: '', description: '', url: 'https://', headers: '' }) }, t('mcp.new')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, cols.map(k => h('th', { key: k }, t(`mcp.col.${k}`))), manage ? h('th', null, t('col.action')) : null)),
            h('tbody', null, (data?.servers ?? []).map(s => h('tr', { key: s.id, 'data-testid': `mcp-row-${s.name}` },
              h('td', { style: { fontFamily: 'ui-monospace, monospace' } }, s.name),
              h('td', null, s.description || '—'),
              manage ? h('td', { style: { fontFamily: 'ui-monospace, monospace', wordBreak: 'break-all' } }, s.url) : null,
              manage ? h('td', { className: 'apd-m-off' }, s.headerNames.length ? s.headerNames.join(', ') : '—') : null,
              manage ? h('td', { className: s.enabled ? '' : 'apd-m-off' }, t(s.enabled ? 'sk.on' : 'sk.off')) : null,
              manage ? h('td', null, h('div', { className: 'apd-u-bar' },
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm({ id: s.id, name: s.name, description: s.description, url: s.url, headers: '', headerNames: s.headerNames }) }, t('sk.edit')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => act(api('PATCH', `/__aipaddle/api/mcp/${s.id}`, { enabled: !s.enabled })) }, t(s.enabled ? 'sk.disable' : 'sk.enable')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => { if (window.confirm(t('mcp.confirmDelete'))) act(api('DELETE', `/__aipaddle/api/mcp/${s.id}`)) } }, t('sk.delete')))) : null)))),
          data && data.servers.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('mcp.empty')) : null,
          form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-mcp-form' },
            h('input', { required: true, placeholder: t('mcp.name'), 'aria-label': t('mcp.name'), value: form.name, disabled: !!form.id, pattern: '[a-z0-9]+([\\-_][a-z0-9]+)*', maxLength: 32, onChange: e => setForm({ ...form, name: e.target.value }) }),
            h('input', { placeholder: t('mcp.desc'), 'aria-label': t('mcp.desc'), value: form.description, onChange: e => setForm({ ...form, description: e.target.value }) }),
            h('input', { required: true, type: 'url', placeholder: t('mcp.url'), 'aria-label': t('mcp.url'), value: form.url, onChange: e => setForm({ ...form, url: e.target.value }) }),
            h('textarea', { placeholder: form.id ? `${t('mcp.headersKeep')}${form.headerNames?.length ? `（${form.headerNames.join(', ')}）` : ''}` : t('mcp.headers'), 'aria-label': t('mcp.headers'), value: form.headers, autoComplete: 'off', spellCheck: false, style: { minHeight: 80, fontFamily: 'ui-monospace, monospace' }, onChange: e => setForm({ ...form, headers: e.target.value }) }),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'submit', className: 'apd-org-primary' }, t('mcp.save')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('sk.cancel')))) : null)),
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

    const TASK_STATUSES = ['todo', 'doing', 'done']
    const TASK_PRIORITIES = ['low', 'normal', 'high']

    /** 负责人下拉值：self=我（仅新建）、none=留空等认领、u:<id>=成员、a:<id>=数字员工。 */
    function TasksDialog(props) {
      const t = props.t
      const me = props.me
      const [data, setData] = React.useState(null)
      const [scope, setScope] = React.useState('all')
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [projects, setProjects] = React.useState([])
      const [runs, setRuns] = React.useState({})
      const load = React.useCallback(() => api('GET', `/__aipaddle/api/tasks?scope=${scope}`).then(setData).catch(e => setMsg({ kind: 'error', text: `${t('tk.error')}：${e.message}` })), [scope])
      React.useEffect(() => { load() }, [load])
      // 只看派给数字员工的任务的执行记录：其余任务没有 run，问了也白问
      const loadRuns = React.useCallback(tasks => {
        const ids = tasks.filter(x => x.assignee && x.assignee.kind === 'agent').map(x => x.id)
        Promise.all(ids.map(id => api('GET', `/__aipaddle/api/tasks/${id}/runs`).then(d => [id, d.runs ?? []]).catch(() => [id, []])))
          .then(pairs => { const m = {}; for (const [id, rs] of pairs) m[id] = rs; setRuns(m) })
      }, [])
      React.useEffect(() => { if (data) loadRuns(data.tasks) }, [data, loadRuns])
      // 有 run 在跑就刷新，停在终态就停表
      React.useEffect(() => {
        if (!data) return
        const active = Object.values(runs).some(rs => rs.some(r => r.status === 'queued' || r.status === 'running'))
        if (!active) return
        const timer = setInterval(() => loadRuns(data.tasks), 8000)
        return () => clearInterval(timer)
      }, [runs, data, loadRuns])
      React.useEffect(() => { api('GET', '/__aipaddle/api/projects').then(d => setProjects(d.projects ?? [])).catch(() => {}) }, [])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = p => { setMsg({ kind: 'info', text: t('saving') }); p.then(() => { setMsg({ kind: 'info', text: t('saved') }); setForm(null); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const newForm = () => setForm({ title: '', detail: '', priority: 'normal', dueAt: '', assignee: 'self', project: '' })
      const editForm = task => {
        const assignee = task.assignee ? `${task.assignee.kind === 'agent' ? 'a' : 'u'}:${task.assignee.id}` : 'none'
        setForm({
          id: task.id, title: task.title, detail: task.detail, priority: task.priority,
          dueAt: task.dueAt ? task.dueAt.slice(0, 10) : '',
          assignee, initialAssignee: assignee, project: task.project?.id ?? '',
        })
      }
      const save = e => {
        e.preventDefault()
        const body = { title: form.title, detail: form.detail, priority: form.priority, dueAt: form.dueAt || null, projectId: form.project || null }
        if (form.assignee === 'none') { body.assigneeUserId = null; body.assigneeAgentId = null }
        else if (form.assignee === 'self') { if (form.id) body.assigneeUserId = me.userId }
        else {
          const [kind, id] = form.assignee.split(':')
          if (kind === 'a') body.assigneeAgentId = id
          else body.assigneeUserId = id
        }
        // 没改负责人就不发这两个字段，避免无谓的改派审计
        if (form.id && form.assignee === form.initialAssignee) { delete body.assigneeUserId; delete body.assigneeAgentId }
        act(form.id ? api('PATCH', `/__aipaddle/api/tasks/${form.id}`, body) : api('POST', '/__aipaddle/api/tasks', body))
      }
      const canEdit = task => me.role === 'Admin' || task.creator.id === me.userId || (task.assignee && task.assignee.kind === 'user' && task.assignee.id === me.userId)
      const canRun = task => task.assignee && task.assignee.kind === 'agent' && canEdit(task)
      const runNow = task => {
        setMsg({ kind: 'info', text: t('saving') })
        api('POST', `/__aipaddle/api/tasks/${task.id}/run`)
          .then(() => { setMsg({ kind: 'info', text: t('tk.run.queued') }); return loadRuns(data.tasks) })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const runLine = task => {
        const rs = runs[task.id]
        const last = rs && rs[0]
        if (!last) return null
        return h('div', { className: 'apd-m-off', style: { marginTop: 4 }, 'data-testid': `task-run-${task.title}` },
          `${t('tk.run.last')}：${t(`tk.run.st.${last.status}`)}${last.reason ? ` — ${last.reason}` : ''}`,
          last.output ? h('details', { style: { marginTop: 2 } },
            h('summary', null, t('tk.run.output')),
            h('pre', { style: { whiteSpace: 'pre-wrap', margin: '4px 0 0', fontSize: 12 } }, last.output)) : null)
      }
      const canDelete = task => me.role === 'Admin' || task.creator.id === me.userId
      const assigneeLabel = a => a ? `${a.name}${a.kind === 'agent' ? `（${t('tk.agentTag')}）` : ''}` : t('tk.unassigned')
      const people = data?.assignees ?? []
      const members = people.filter(p => p.kind === 'user')
      const bots = people.filter(p => p.kind === 'agent')
      const options = [
        h('option', { key: 'self', value: 'self' }, t('tk.self')),
        h('option', { key: 'none', value: 'none' }, t('tk.leaveOpen')),
        h('optgroup', { key: 'u', label: t('tk.groupMembers') }, members.map(p => h('option', { key: `u:${p.id}`, value: `u:${p.id}` }, p.name))),
        bots.length ? h('optgroup', { key: 'a', label: t('tk.groupAgents') }, bots.map(p => h('option', { key: `a:${p.id}`, value: `a:${p.id}` }, p.name))) : null,
      ]
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('tk.heading'), 'data-testid': 'aipaddle-tasks-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('tk.heading')), h('p', null, t('tk.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-tasks-new', onClick: newForm }, t('tk.new')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          h('div', { className: 'apd-u-bar', style: { marginBottom: 12 } },
            ['all', 'mine', 'open'].map(s => h('button', {
              key: s, type: 'button', className: scope === s ? 'apd-org-primary' : 'apd-org-logout', style: { marginTop: 0 },
              'data-testid': `aipaddle-tasks-scope-${s}`, onClick: () => setScope(s),
            }, t(`tk.scope.${s}`)))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['title', 'assignee', 'priority', 'due', 'status', 'action'].map(k => h('th', { key: k }, t(`tk.col.${k}`))))),
            h('tbody', null, (data?.tasks ?? []).map(task => h('tr', { key: task.id, 'data-testid': `task-row-${task.title}` },
            h('td', null,
              h('div', { style: { fontWeight: 500 } }, task.title),
              task.project ? h('div', { className: 'apd-m-off', style: { marginTop: 2 } }, `${t('pm.project')}：${task.project.name}`) : null,
              task.detail ? h('div', { className: 'apd-m-off', style: { whiteSpace: 'pre-wrap', marginTop: 4 } }, task.detail) : null,
              runLine(task)),
            h('td', { className: task.assignee ? '' : 'apd-m-off' }, assigneeLabel(task.assignee)),
            h('td', { className: task.priority === 'high' ? '' : 'apd-m-off' }, t(`tk.pri.${task.priority}`)),
            h('td', { className: 'apd-m-off' }, task.dueAt ? task.dueAt.slice(0, 10) : '—'),
            h('td', null, h('div', { className: 'apd-u-bar' }, TASK_STATUSES.map(s => h('button', {
              key: s, type: 'button', className: task.status === s ? 'apd-org-primary' : 'apd-org-logout', style: { marginTop: 0, padding: '2px 8px' },
              'data-testid': `task-status-${task.title}-${s}`, 'aria-pressed': task.status === s,
              onClick: () => { if (task.status !== s) act(api('PATCH', `/__aipaddle/api/tasks/${task.id}`, { status: s })) },
            }, t(`tk.st.${s}`))))),
            h('td', null, h('div', { className: 'apd-u-bar' },
              canRun(task) ? h('button', {
                type: 'button', className: 'apd-org-primary', style: { marginTop: 0 }, 'data-testid': `task-run-go-${task.title}`,
                onClick: () => runNow(task),
              }, runs[task.id] && runs[task.id].length ? t('tk.run.again') : t('tk.run')) : null,
              canEdit(task) ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => editForm(task) }, t('tk.edit')) : null,
              canDelete(task) ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => { if (window.confirm(t('tk.confirmDelete'))) act(api('DELETE', `/__aipaddle/api/tasks/${task.id}`)) } }, t('tk.delete')) : null)))))),
          data && data.tasks.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('tk.empty')) : null,
          form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-tasks-form' },
            h('input', { required: true, placeholder: t('tk.ph.title'), 'aria-label': t('tk.ph.title'), value: form.title, maxLength: 100, onChange: e => setForm({ ...form, title: e.target.value }) }),
            h('textarea', { placeholder: t('tk.ph.detail'), 'aria-label': t('tk.ph.detail'), value: form.detail, maxLength: 4000, style: { minHeight: 80 }, onChange: e => setForm({ ...form, detail: e.target.value }) }),
            h('div', { className: 'apd-u-bar' },
              h('select', { 'aria-label': t('tk.col.assignee'), value: form.assignee, onChange: e => setForm({ ...form, assignee: e.target.value }) }, options),
              h('select', { 'aria-label': t('tk.col.priority'), value: form.priority, onChange: e => setForm({ ...form, priority: e.target.value }) }, TASK_PRIORITIES.map(p => h('option', { key: p, value: p }, t(`tk.pri.${p}`)))),
              h('input', { type: 'date', 'aria-label': t('tk.col.due'), value: form.dueAt, onChange: e => setForm({ ...form, dueAt: e.target.value }) }),
              h('select', { 'aria-label': t('pm.project'), value: form.project, onChange: e => setForm({ ...form, project: e.target.value }) },
                h('option', { value: '' }, t('pm.noProject')),
                projects.map(p => h('option', { key: p.id, value: p.id }, p.name)))),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'submit', className: 'apd-org-primary' }, t(form.id ? 'tk.saveEdit' : 'tk.save')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('sk.cancel')))) : null)),
        document.body)
    }

    function ProjectsDialog(props) {
      const t = props.t
      const me = props.me
      const [data, setData] = React.useState(null)
      const [detail, setDetail] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [msForm, setMsForm] = React.useState(null)
      const [copied, setCopied] = React.useState(false)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/projects').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('pm.error')}：${e.message}` })), [])
      const open = React.useCallback(id => api('GET', `/__aipaddle/api/projects/${id}`).then(setDetail).catch(e => setMsg({ kind: 'error', text: e.message })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = (p, after) => {
        setMsg({ kind: 'info', text: t('saving') })
        p.then(r => { setMsg({ kind: 'info', text: t('saved') }); return after ? after(r) : null }).catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const pid = detail?.project.id
      const reloadDetail = () => pid ? open(pid).then(load) : load()
      const canEdit = p => me.role === 'Admin' || p.creator.id === me.userId || (p.owner && p.owner.id === me.userId)
      const canDelete = p => me.role === 'Admin' || p.creator.id === me.userId
      const badge = (name, health) => h('span', { className: 'apd-pm-badge', 'data-state': health.state, 'data-testid': `pm-health-${name}` }, t(`pm.state.${health.state}`))
      const dueText = p => p.health.daysLeft === null ? t('pm.noDue')
        : p.health.daysLeft < 0 ? t('pm.overdueDays').replace('{n}', String(-p.health.daysLeft))
          : t('pm.daysLeft').replace('{n}', String(p.health.daysLeft))
      const progress = c => t('pm.progress').replace('{done}', String(c.tasksDone)).replace('{total}', String(c.tasksTotal))

      const newForm = () => setForm({ name: '', description: '', ownerUserId: me.userId, startDate: '', dueDate: '', status: 'active' })
      const editForm = p => setForm({
        id: p.id, name: p.name, description: p.description, ownerUserId: p.owner?.id ?? '',
        startDate: p.startDate ?? '', dueDate: p.dueDate ?? '', status: p.status,
      })
      const saveProject = e => {
        e.preventDefault()
        const body = { name: form.name, description: form.description, startDate: form.startDate || null, dueDate: form.dueDate || null, ownerUserId: form.ownerUserId || null }
        if (form.id) body.status = form.status
        act(form.id ? api('PATCH', `/__aipaddle/api/projects/${form.id}`, body) : api('POST', '/__aipaddle/api/projects', body), () => {
          setForm(null)
          return form.id ? reloadDetail() : load()
        })
      }
      const addMilestone = e => {
        e.preventDefault()
        act(api('POST', `/__aipaddle/api/projects/${pid}/milestones`, { title: msForm.title, dueDate: msForm.dueDate || null }), () => { setMsForm(null); return reloadDetail() })
      }
      const toggleMilestone = m => act(api('PATCH', `/__aipaddle/api/milestones/${m.id}`, { status: m.status === 'done' ? 'open' : 'done' }), reloadDetail)
      const removeMilestone = m => { if (window.confirm(t('pm.ms.confirmDelete'))) act(api('DELETE', `/__aipaddle/api/milestones/${m.id}`), reloadDetail) }
      const setTaskStatus = (task, s) => act(api('PATCH', `/__aipaddle/api/tasks/${task.id}`, { status: s }), reloadDetail)
      const removeProject = p => {
        if (!window.confirm(t('pm.confirmDelete'))) return
        act(api('DELETE', `/__aipaddle/api/projects/${p.id}`), () => { setDetail(null); return load() })
      }
      const archive = p => act(api('PATCH', `/__aipaddle/api/projects/${p.id}`, { status: p.status === 'archived' ? 'active' : 'archived' }), reloadDetail)
      const copyReport = () => {
        navigator.clipboard?.writeText(detail.report).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) }).catch(() => setMsg({ kind: 'error', text: t('pm.copy') }))
      }

      const ownerOptions = [
        h('option', { key: 'none', value: '' }, t('pm.leaveOwner')),
        (data?.owners ?? []).map(o => h('option', { key: o.id, value: o.id }, o.name)),
      ]
      const projectForm = form ? h('form', { className: 'apd-sk-form', onSubmit: saveProject, 'data-testid': 'aipaddle-projects-form' },
        h('input', { required: true, placeholder: t('pm.name'), 'aria-label': t('pm.name'), value: form.name, maxLength: 60, onChange: e => setForm({ ...form, name: e.target.value }) }),
        h('textarea', { placeholder: t('pm.desc'), 'aria-label': t('pm.desc'), value: form.description, maxLength: 2000, style: { minHeight: 70 }, onChange: e => setForm({ ...form, description: e.target.value }) }),
        h('div', { className: 'apd-u-bar' },
          h('select', { 'aria-label': t('pm.owner'), value: form.ownerUserId, onChange: e => setForm({ ...form, ownerUserId: e.target.value }) }, ownerOptions),
          h('input', { type: 'date', 'aria-label': t('pm.start'), value: form.startDate, onChange: e => setForm({ ...form, startDate: e.target.value }) }),
          h('input', { type: 'date', 'aria-label': t('pm.due'), value: form.dueDate, onChange: e => setForm({ ...form, dueDate: e.target.value }) }),
          form.id ? h('select', { 'aria-label': t('pm.status'), value: form.status, onChange: e => setForm({ ...form, status: e.target.value }) },
            ['active', 'archived'].map(s => h('option', { key: s, value: s }, t(`pm.state.${s}`)))) : null),
        h('div', { className: 'apd-u-bar' },
          h('button', { type: 'submit', className: 'apd-org-primary' }, t(form.id ? 'pm.save' : 'pm.saveNew')),
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setForm(null) }, t('pm.cancel')))) : null

      const listView = [
        h('div', { className: 'apd-m-head' },
          h('div', null, h('h2', null, t('pm.heading')), h('p', null, t('pm.subtitle'))),
          h('div', { className: 'apd-u-bar' },
            h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-projects-new', onClick: newForm }, t('pm.new')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
        msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
        h('table', { className: 'apd-m-table' },
          h('thead', null, h('tr', null, ['name', 'owner', 'health', 'tasks', 'ms', 'due', 'action'].map(k => h('th', { key: k }, t(`pm.col.${k}`))))),
          h('tbody', null, (data?.projects ?? []).map(p => h('tr', { key: p.id, 'data-testid': `pm-row-${p.name}` },
            h('td', null, h('div', { style: { fontWeight: 500 } }, p.name), p.description ? h('div', { className: 'apd-m-off', style: { marginTop: 4 } }, p.description) : null),
            h('td', { className: p.owner ? '' : 'apd-m-off' }, p.owner ? p.owner.name : t('pm.noOwner')),
            h('td', null, badge(p.name, p.health)),
            h('td', null, progress(p.counts)),
            h('td', { className: 'apd-m-off' }, `${p.counts.milestonesDone}/${p.counts.milestonesTotal}`),
            h('td', { className: 'apd-m-off' }, p.dueDate ?? '—'),
            h('td', null, h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `pm-open-${p.name}`, onClick: () => open(p.id) }, t('pm.open'))))))),
        data && data.projects.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('pm.empty')) : null,
        projectForm,
      ]

      const detailView = detail ? (() => {
        const p = detail.project
        return [
          h('div', { className: 'apd-m-head' },
            h('div', null,
              h('div', { className: 'apd-u-bar' }, h('h2', null, p.name), badge(p.name, p.health)),
              h('p', null, `${dueText(p)} · ${t('pm.col.owner')}：${p.owner ? p.owner.name : t('pm.noOwner')} · ${progress(detail.project.counts)}`)),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'pm-back', onClick: () => { setDetail(null); setForm(null); setMsForm(null); load() } }, t('pm.back')),
              canEdit(p) ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => editForm(p) }, t('pm.edit')) : null,
              canEdit(p) ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => archive(p) }, p.status === 'archived' ? t('pm.unarchive') : t('pm.archive')) : null,
              canDelete(p) ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => removeProject(p) }, t('pm.delete')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          h('div', { className: 'apd-pm-block' },
            h('div', { className: 'apd-u-bar', style: { justifyContent: 'space-between', marginBottom: 8 } },
              h('h3', { style: { margin: 0, fontSize: 13, fontWeight: 500 } }, t('pm.report')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'pm-copy', onClick: copyReport }, copied ? t('pm.copied') : t('pm.copy'))),
            h('pre', { className: 'apd-pm-report', 'data-testid': 'pm-report' }, detail.report)),
          h('div', { className: 'apd-pm-grid' },
            h('div', { className: 'apd-pm-block' },
              h('h3', { style: { margin: '0 0 8px', fontSize: 13, fontWeight: 500 } }, t('pm.col.ms')),
              detail.milestones.length === 0 ? h('p', { className: 'apd-m-off' }, t('pm.ms.empty')) : null,
              detail.milestones.map(m => h('div', { key: m.id, className: 'apd-u-bar', style: { marginBottom: 6 }, 'data-testid': `pm-ms-${m.title}` },
                h('button', { type: 'button', className: m.status === 'done' ? 'apd-org-primary' : 'apd-org-logout', style: { marginTop: 0, padding: '2px 8px' }, 'data-testid': `pm-ms-toggle-${m.title}`, 'aria-pressed': m.status === 'done', title: t('pm.ms.toggle'), onClick: () => toggleMilestone(m) }, m.status === 'done' ? '✓' : '○'),
                h('span', { style: { flex: 1, textDecoration: m.status === 'done' ? 'line-through' : 'none' } }, m.title, m.dueDate ? h('span', { className: 'apd-m-off' }, ` · ${m.dueDate}`) : null),
                canEdit(p) ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0, padding: '2px 8px' }, 'data-testid': `pm-ms-del-${m.title}`, title: t('pm.ms.delete'), onClick: () => removeMilestone(m) }, '×') : null)),
              canEdit(p) ? (msForm ? h('form', { className: 'apd-u-bar', style: { marginTop: 10 }, onSubmit: addMilestone, 'data-testid': 'aipaddle-milestone-form' },
                h('input', { required: true, placeholder: t('pm.ms.title'), 'aria-label': t('pm.ms.title'), value: msForm.title, maxLength: 60, onChange: e => setMsForm({ ...msForm, title: e.target.value }) }),
                h('input', { type: 'date', 'aria-label': t('pm.ms.due'), value: msForm.dueDate, onChange: e => setMsForm({ ...msForm, dueDate: e.target.value }) }),
                h('button', { type: 'submit', className: 'apd-org-primary' }, t('pm.ms.add')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setMsForm(null) }, t('pm.cancel')))
                : h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 10 }, onClick: () => setMsForm({ title: '', dueDate: '' }) }, t('pm.ms.add'))) : null),
            h('div', { className: 'apd-pm-block' },
              h('h3', { style: { margin: '0 0 8px', fontSize: 13, fontWeight: 500 } }, t('pm.tasks')),
              detail.tasks.length === 0 ? h('p', { className: 'apd-m-off' }, t('pm.tasks.empty')) : null,
              detail.tasks.map(task => h('div', { key: task.id, style: { marginBottom: 8 }, 'data-testid': `pm-task-${task.title}` },
                h('div', { style: { fontWeight: 500, textDecoration: task.status === 'done' ? 'line-through' : 'none' } }, task.title),
                h('div', { className: 'apd-u-bar', style: { marginTop: 4 } },
                  h('span', { className: 'apd-m-off', style: { fontSize: 12 } }, task.assignee ? task.assignee.name : t('tk.unassigned')),
                  TASK_STATUSES.map(s => h('button', {
                    key: s, type: 'button', className: task.status === s ? 'apd-org-primary' : 'apd-org-logout', style: { marginTop: 0, padding: '2px 8px' },
                    'data-testid': `pm-task-status-${task.title}-${s}`, 'aria-pressed': task.status === s,
                    onClick: () => { if (task.status !== s) setTaskStatus(task, s) },
                  }, t(`tk.st.${s}`))))),
              h('p', { className: 'apd-m-off', style: { marginTop: 10, fontSize: 12 } }, t('pm.tasks.hint'))))),
          projectForm,
        ]
      })() : null

      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('pm.heading'), 'data-testid': 'aipaddle-projects-dialog' },
          detail ? detailView : listView)),
        document.body)
    }

    const blankWorkflow = () => ({
      name: '', description: '', enabled: true,
      definition: {
        nodes: [
          { id: 'start', type: 'start', x: 40, y: 40, config: {} },
          { id: 'end', type: 'end', x: 460, y: 40, config: { template: '{{text}}' } },
        ],
        edges: [{ from: 'start', to: 'end' }],
      },
    })

    const WF_NODE_TYPES = ['model', 'condition', 'end']

    function WorkflowEditor(props) {
      const t = props.t
      const [name, setName] = React.useState(props.initial.name)
      const [description, setDescription] = React.useState(props.initial.description)
      const [enabled, setEnabled] = React.useState(props.initial.enabled !== false)
      const [def, setDef] = React.useState(() => JSON.parse(JSON.stringify(props.initial.definition)))
      const [sel, setSel] = React.useState(def.nodes[0]?.id ?? null)
      const [link, setLink] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const canvas = React.useRef(null)
      const drag = React.useRef(null)

      React.useEffect(() => {
        const move = e => {
          const d = drag.current
          if (!d || !canvas.current) return
          if (!d.moved && Math.abs(e.clientX - d.x0) < 4 && Math.abs(e.clientY - d.y0) < 4) return
          d.moved = true
          const rect = canvas.current.getBoundingClientRect()
          const nx = Math.max(0, Math.round(e.clientX - rect.left - d.dx + canvas.current.scrollLeft))
          const ny = Math.max(0, Math.round(e.clientY - rect.top - d.dy + canvas.current.scrollTop))
          setDef(cur => ({ ...cur, nodes: cur.nodes.map(n => n.id === d.id ? { ...n, x: nx, y: ny } : n) }))
        }
        const up = () => { drag.current = null }
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', up)
        window.addEventListener('pointercancel', up)
        return () => {
          window.removeEventListener('pointermove', move)
          window.removeEventListener('pointerup', up)
          window.removeEventListener('pointercancel', up)
        }
      }, [])

      const connect = to => {
        if (!link) return
        if (to === link.from) { setLink(null); return }
        const { from, when } = link
        setDef(d => ({
          ...d,
          edges: [...d.edges.filter(e => !(e.from === from && e.when === when)), when ? { from, to, when } : { from, to }],
        }))
        setLink(null)
        setMsg(null)
      }

      const startDrag = (n, e) => {
        if (e.button !== 0) return
        if (link) { connect(n.id); return }
        setSel(n.id)
        if (!canvas.current) return
        const rect = canvas.current.getBoundingClientRect()
        drag.current = {
          id: n.id, moved: false, x0: e.clientX, y0: e.clientY,
          dx: e.clientX - rect.left - n.x + canvas.current.scrollLeft,
          dy: e.clientY - rect.top - n.y + canvas.current.scrollTop,
        }
        e.preventDefault()
      }

      const node = def.nodes.find(n => n.id === sel) ?? null
      const patchNode = patch => setDef(d => ({ ...d, nodes: d.nodes.map(n => n.id === sel ? { ...n, config: { ...n.config, ...patch } } : n) }))
      const removeNode = () => {
        if (!node || node.type === 'start') return
        setDef(d => ({ nodes: d.nodes.filter(n => n.id !== sel), edges: d.edges.filter(e => e.from !== sel && e.to !== sel) }))
        setSel(null)
      }
      const addNode = type => {
        let id = type
        let i = 1
        while (def.nodes.some(n => n.id === id)) id = `${type}-${i++}`
        const config = type === 'model' ? { system: '', prompt: '{{text}}' } : type === 'condition' ? { op: 'contains', value: '' } : { template: '{{text}}' }
        setDef(d => ({ ...d, nodes: [...d.nodes, { id, type, x: 40 + (d.nodes.length % 4) * 200, y: 40 + Math.floor(d.nodes.length / 4) * 120, config }] }))
        setSel(id)
      }

      const save = () => {
        if (!name.trim()) { setMsg({ kind: 'error', text: t('wf.name') }); return }
        setMsg({ kind: 'info', text: t('saving') })
        const body = { name: name.trim(), description: description.trim(), enabled, definition: def }
        const p = props.initial.id
          ? api('PATCH', `/__aipaddle/api/workflows/${props.initial.id}`, body)
          : api('POST', '/__aipaddle/api/workflows', body)
        p.then(d => { setMsg({ kind: 'info', text: t('saved') }); props.onSaved(d.id ?? props.initial.id) })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }

      const byId = id => def.nodes.find(n => n.id === id)
      const previewOf = n => n.type === 'model' ? (n.config.system ? `[${n.config.system.slice(0, 12)}] ` : '') + (n.config.prompt ?? '')
        : n.type === 'condition' ? `${t(`wf.op.${n.config.op}`)} «${n.config.value ?? ''}»`
        : n.type === 'end' ? (n.config.template || '') : '{{input}}'
      const width = Math.max(760, ...def.nodes.map(n => n.x + 240))
      const height = Math.max(420, ...def.nodes.map(n => n.y + 160))

      const port = (n, when, label) => h('button', {
        key: when ?? 'next', type: 'button', className: 'apd-wf-port',
        'data-when': when ?? 'next', 'data-on': link && link.from === n.id && link.when === when,
        title: when ? `${t('wf.link')}（${label}）` : t('wf.link'),
        onPointerDown: e => e.stopPropagation(),
        onClick: e => { e.stopPropagation(); setLink(link && link.from === n.id && link.when === when ? null : { from: n.id, when }) },
      }, label)

      const nodeBox = n => h('div', {
        key: n.id, className: 'apd-wf-node', 'data-sel': sel === n.id, 'data-testid': `wf-node-${n.id}`,
        style: { left: n.x, top: n.y }, onPointerDown: e => startDrag(n, e),
      },
        h('b', null, `${t(`wf.${n.type}`)} · ${n.id}`),
        h('span', null, previewOf(n) || '—'),
        n.type === 'end' ? null : n.type === 'condition' ? [port(n, 'true', t('wf.true')), port(n, 'false', t('wf.false'))] : port(n, undefined, '→'))

      const edgeList = h('ul', { className: 'apd-wf-edges' }, def.edges.map((e, i) => h('li', { key: `${e.from}-${e.to}-${e.when ?? ''}-${i}` },
        h('span', null, `${e.from} → ${e.to}${e.when ? `（${e.when === 'true' ? t('wf.true') : t('wf.false')}）` : ''}`),
        h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0, padding: '1px 8px' }, onClick: () => setDef(d => ({ ...d, edges: d.edges.filter((_, j) => j !== i) })) }, t('wf.delete')))))
      const edgeLines = def.edges.map((e, i) => {
        const a = byId(e.from)
        const b = byId(e.to)
        if (!a || !b) return null
        return h('line', {
          key: i, x1: a.x + 84, y1: a.y + 22, x2: b.x + 84, y2: b.y + 22,
          stroke: e.when === 'true' ? '#22c55e' : e.when === 'false' ? '#f59e0b' : 'var(--dsw-alias-label-secondary, #888)',
          strokeWidth: 1.5, markerEnd: 'url(#apd-wf-arrow)',
        })
      })

      const inspector = !node ? h('p', { className: 'apd-m-off' }, t('wf.hint')) : h(React.Fragment, null,
        h('h3', null, `${t(`wf.${node.type}`)} · ${node.id}`),
        node.type === 'start' ? h('p', { className: 'apd-m-off' }, t('wf.startHint')) : null,
        node.type === 'model' ? h(React.Fragment, null,
          h('label', null, t('wf.system'), h('textarea', { value: node.config.system ?? '', onChange: e => patchNode({ system: e.target.value }) })),
          h('label', null, t('wf.prompt'), h('textarea', { value: node.config.prompt ?? '', onChange: e => patchNode({ prompt: e.target.value }) }))) : null,
        node.type === 'condition' ? h(React.Fragment, null,
          h('label', null, t('wf.op'), h('select', { value: node.config.op ?? 'contains', onChange: e => patchNode({ op: e.target.value }) },
            ['contains', 'notContains', 'equals', 'notEquals'].map(op => h('option', { key: op, value: op }, t(`wf.op.${op}`))))),
          h('label', null, t('wf.value'), h('input', { value: node.config.value ?? '', onChange: e => patchNode({ value: e.target.value }) }))) : null,
        node.type === 'end' ? h('label', null, t('wf.template'), h('input', { value: node.config.template ?? '', onChange: e => patchNode({ template: e.target.value }) })) : null,
        node.type === 'start' ? null : h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: removeNode }, t('wf.delNode')))

      return h(React.Fragment, null,
        h('div', { className: 'apd-wf-bar' },
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'workflow-back', onClick: props.onBack }, `← ${t('wf.back')}`),
          h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'workflow-save', onClick: save }, t('wf.save'))),
        h('div', { className: 'apd-wf-bar' },
          h('input', { placeholder: t('wf.name'), 'aria-label': t('wf.name'), value: name, maxLength: 64, style: { flex: '1 1 200px' }, onChange: e => setName(e.target.value) }),
          h('input', { placeholder: t('wf.desc'), 'aria-label': t('wf.desc'), value: description, maxLength: 500, style: { flex: '2 1 260px' }, onChange: e => setDescription(e.target.value) }),
          h('label', { style: { display: 'flex', gap: 6, alignItems: 'center', fontSize: 12 } },
            h('input', { type: 'checkbox', checked: enabled, onChange: e => setEnabled(e.target.checked) }), t('wf.enabled'))),
        msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
        link ? h('p', { className: 'apd-m-msg', role: 'status' }, `${t('wf.linking')}（${t('wf.unlink')}）`,
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginLeft: 8, marginTop: 0, padding: '1px 8px' }, onClick: () => setLink(null) }, t('wf.unlink'))) : null,
        h('div', { className: 'apd-wf-grid' },
          h('div', { ref: canvas, className: 'apd-wf-canvas', 'data-testid': 'workflow-canvas' },
            h('div', { className: 'apd-wf-inner', style: { width, height } },
              h('svg', { width, height, style: { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' } },
                h('defs', null, h('marker', { id: 'apd-wf-arrow', markerWidth: 8, markerHeight: 8, refX: 7, refY: 4, orient: 'auto' },
                  h('path', { d: 'M0 0 L8 4 L0 8 z', fill: 'context-stroke' }))),
                edgeLines),
              def.nodes.map(nodeBox))),
          h('div', { className: 'apd-wf-panel' },
            inspector,
            h('h3', { style: { marginTop: 8 } }, t('wf.add')),
            h('div', { className: 'apd-u-bar' }, WF_NODE_TYPES.map(type => h('button', { key: type, type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => addNode(type) }, `+ ${t(`wf.${type}`)}`))),
            h('h3', { style: { marginTop: 8 } }, t('wf.edges')), edgeList)))
    }

    function WorkflowRunner(props) {
      const t = props.t
      const [input, setInput] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [res, setRes] = React.useState(null)
      const [err, setErr] = React.useState(null)
      const [runs, setRuns] = React.useState([])
      const loadRuns = React.useCallback(() => api('GET', `/__aipaddle/api/workflows/${props.wf.id}/runs?limit=10`)
        .then(d => setRuns(d.runs)).catch(() => {}), [props.wf.id])
      React.useEffect(() => { loadRuns() }, [loadRuns])
      const run = () => {
        if (!input.trim()) { setErr(t('wf.badInput')); return }
        setBusy(true); setErr(null); setRes(null)
        api('POST', `/__aipaddle/api/workflows/${props.wf.id}/run`, { input })
          .then(d => { setRes(d); return loadRuns() })
          .catch(e => setErr(e.message))
          .finally(() => setBusy(false))
      }
      return h(React.Fragment, null,
        h('div', { className: 'apd-wf-bar' },
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'workflow-runner-back', onClick: props.onBack }, `← ${t('wf.back')}`)),
        h('label', { style: { display: 'grid', gap: 4, fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } }, t('wf.input'),
          h('textarea', { value: input, maxLength: 8000, style: { minHeight: 90, padding: 8, borderRadius: 8, border: '1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.35))', background: 'transparent', color: 'inherit', font: 'inherit' }, onChange: e => setInput(e.target.value) })),
        h('div', { className: 'apd-wf-bar' },
          h('button', { type: 'button', className: 'apd-org-primary', disabled: busy, 'data-testid': 'workflow-run-now', onClick: run }, busy ? t('wf.running') : t('wf.runNow'))),
        err ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, err) : null,
        res ? h('div', null,
          h('p', { className: 'apd-m-msg', 'data-kind': res.status === 'succeeded' ? 'info' : 'error', role: 'status', 'data-testid': 'workflow-run-status' },
            `${t(res.status === 'succeeded' ? 'wf.ok' : 'wf.failed')} · ${t('wf.ms').replace('{ms}', String(res.ms))}${res.error ? `：${res.error}` : ''} · ${res.steps.length} ${t('wf.steps')}`),
          res.output !== null ? h('div', null, h('h3', { className: 'apd-u-h3' }, t('wf.output')), h('div', { className: 'apd-wf-out' }, res.output)) : null,
          h('h3', { className: 'apd-u-h3' }, t('wf.steps')),
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['node', 'type', 'result', 'tokens'].map(k => h('th', { key: k }, t(`wf.step.${k}`))))),
            h('tbody', null, res.steps.map((s, i) => h('tr', { key: i },
              h('td', { style: { fontFamily: 'ui-monospace, monospace' } }, s.nodeId),
              h('td', null, t(`wf.${s.nodeType}`)),
              h('td', { className: s.ok ? '' : 'apd-m-msg' }, s.ok ? (s.output ?? '') : (s.error ?? '')),
              h('td', { className: 'apd-u-num' }, s.nodeType === 'model' ? `${s.promptTokens}+${s.completionTokens}` : '—')))))) : null,
        h('h3', { className: 'apd-u-h3' }, t('wf.history')),
        runs.length === 0 ? h('p', { className: 'apd-m-off' }, t('wf.noHistory')) : h('ul', { className: 'apd-wf-edges' }, runs.map(r => h('li', { key: r.id },
          h('span', null, `${fmtAt(r.startedAt)} · ${t(r.status === 'succeeded' ? 'wf.ok' : 'wf.failed')}${r.byName ? ` · ${r.byName}` : ''}${r.mine ? t('you') : ''}`),
          h('span', null, `${r.steps} ${t('wf.steps')}`)))))
    }

    function TriggersDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [kind, setKind] = React.useState('schedule')
      const [cron, setCron] = React.useState('0 9 * * 1-5')
      const [input, setInput] = React.useState('')
      const [fresh, setFresh] = React.useState(null)
      const [copied, setCopied] = React.useState(false)
      const load = React.useCallback(() => api('GET', `/__aipaddle/api/workflows/${props.wf.id}/triggers`)
        .then(setData).catch(e => setMsg({ kind: 'error', text: e.message })), [props.wf.id])
      React.useEffect(() => { load() }, [load])
      const create = () => {
        setMsg({ kind: 'info', text: t('saving') })
        const body = kind === 'schedule' ? { kind, cron, input } : { kind }
        api('POST', `/__aipaddle/api/workflows/${props.wf.id}/triggers`, body)
          .then(d => {
            if (d.token) { setFresh({ token: d.token }); setCopied(false) }
            setMsg({ kind: 'info', text: t('saved') })
            return load()
          })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const patch = (tr, body) => api('PATCH', `/__aipaddle/api/triggers/${tr.id}`, body).then(load)
        .catch(e => setMsg({ kind: 'error', text: e.message }))
      const rotate = tr => api('POST', `/__aipaddle/api/triggers/${tr.id}/rotate`)
        .then(d => { setFresh({ token: d.token }); setCopied(false); return load() })
        .catch(e => setMsg({ kind: 'error', text: e.message }))
      const remove = tr => {
        if (!window.confirm(t('wf.trg.confirmDelete'))) return
        api('DELETE', `/__aipaddle/api/triggers/${tr.id}`).then(load).catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const statusText = s => !s ? '—' : s === 'succeeded' ? t('wf.ok') : s === 'failed' ? t('wf.failed')
        : ({ 'skipped:disabled': t('wf.trg.status.skipped'), busy: t('wf.trg.status.busy'), no_actor: t('wf.trg.status.no_actor'), cron_invalid: t('wf.trg.status.cron_invalid') })[s] ?? s
      const url = fresh ? `${window.location.origin}/__aipaddle/webhooks/${fresh.token}` : ''
      const copy = () => {
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => setCopied(true)).catch(() => setCopied(false))
      }
      const rows = (data?.triggers ?? []).map(tr => h('tr', { key: tr.id, 'data-testid': `trigger-row-${tr.id}` },
        h('td', null, t(tr.kind === 'schedule' ? 'wf.trg.schedule' : 'wf.trg.webhook')),
        h('td', { style: { fontFamily: 'ui-monospace, monospace' } }, tr.kind === 'schedule' ? tr.cron : `${tr.secretPrefix ?? ''}…`),
        h('td', { className: tr.enabled ? '' : 'apd-m-off' }, t(tr.enabled ? 'wf.trg.on' : 'wf.trg.off')),
        h('td', { className: 'apd-m-off' }, tr.kind === 'schedule' ? fmtAt(tr.nextRunAt) : '—'),
        h('td', { className: 'apd-m-off' }, tr.lastFiredAt ? `${fmtAt(tr.lastFiredAt)} · ${statusText(tr.lastStatus)}` : '—'),
        h('td', null, h('div', { className: 'apd-u-bar' },
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `trigger-toggle-${tr.id}`, onClick: () => patch(tr, { enabled: !tr.enabled }) }, t(tr.enabled ? 'wf.trg.disable' : 'wf.trg.enable')),
          tr.kind === 'webhook' ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `trigger-rotate-${tr.id}`, onClick: () => rotate(tr) }, t('wf.trg.rotate')) : null,
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `trigger-delete-${tr.id}`, onClick: () => remove(tr) }, t('wf.trg.delete'))))))
      return h(React.Fragment, null,
        h('div', { className: 'apd-wf-bar' },
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'trigger-back', onClick: props.onBack }, `← ${t('wf.back')}`)),
        h('p', { className: 'apd-m-off' }, t('wf.trgHint')),
        msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
        fresh ? h('div', { className: 'apd-wf-panel', 'data-testid': 'trigger-fresh' },
          h('p', { className: 'apd-m-msg', 'data-kind': 'info', role: 'status' }, t('wf.trg.tokenOnce')),
          h('input', { readOnly: true, value: url, 'data-testid': 'trigger-url', onFocus: e => e.target.select(), style: { width: '100%' } }),
          h('div', { className: 'apd-u-bar' },
            h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'trigger-copy', onClick: copy }, copied ? t('wf.trg.copied') : t('wf.trg.copy')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setFresh(null) }, t('close')))) : null,
        h('div', { className: 'apd-wf-panel', style: { marginTop: 12 } },
          h('h3', null, t('wf.trg.create')),
          h('div', { className: 'apd-u-bar' },
            h('button', { type: 'button', className: kind === 'schedule' ? 'apd-org-primary' : 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'trigger-kind-schedule', onClick: () => setKind('schedule') }, t('wf.trg.schedule')),
            h('button', { type: 'button', className: kind === 'webhook' ? 'apd-org-primary' : 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'trigger-kind-webhook', onClick: () => setKind('webhook') }, t('wf.trg.webhook'))),
          kind === 'schedule' ? h(React.Fragment, null,
            h('label', null, t('wf.trg.cron'), h('input', { value: cron, 'data-testid': 'trigger-cron', maxLength: 64, onChange: e => setCron(e.target.value) })),
            h('label', null, t('wf.trg.input'), h('input', { value: input, maxLength: 8000, onChange: e => setInput(e.target.value) })))
            : h('p', { className: 'apd-m-off' }, t('wf.trg.webhookHint')),
          h('div', null, h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'trigger-create', onClick: create }, t('wf.trg.create')))),
        h('table', { className: 'apd-m-table' },
          h('thead', null, h('tr', null, ['kind', 'cond', 'state', 'next', 'last', 'action'].map(k => h('th', { key: k }, t(`wf.trg.${k}`))))),
          h('tbody', null, rows)),
        data && rows.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 12 } }, t('wf.trg.empty')) : null)
    }

    function WorkflowDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [editing, setEditing] = React.useState(null)
      const [running, setRunning] = React.useState(null)
      const [trgFor, setTrgFor] = React.useState(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/workflows').then(setData)
        .catch(e => setMsg({ kind: 'error', text: `${t('wf.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => {
          if (e.key !== 'Escape') return
          if (editing) setEditing(null)
          else if (running) setRunning(null)
          else if (trgFor) setTrgFor(null)
          else props.onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [editing, running, trgFor])
      const edit = w => api('GET', `/__aipaddle/api/workflows/${w.id}`)
        .then(full => setEditing({ id: full.id, name: full.name, description: full.description, enabled: full.enabled, definition: full.definition }))
        .catch(e => setMsg({ kind: 'error', text: e.message }))
      const remove = w => {
        if (!window.confirm(t('wf.confirmDelete'))) return
        api('DELETE', `/__aipaddle/api/workflows/${w.id}`).then(load).catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const manage = data?.canManage
      const cell = w => h('td', { className: 'apd-m-off' }, w.lastRunAt ? `${fmtAt(w.lastRunAt)} · ${t(w.lastStatus === 'succeeded' ? 'wf.ok' : 'wf.failed')}` : '—')
      const rows = (data?.workflows ?? []).map(w => h('tr', { key: w.id, 'data-testid': `workflow-row-${w.name}` },
        h('td', null, h('div', { style: { fontWeight: 500 } }, w.name), w.description ? h('div', { className: 'apd-m-off' }, w.description) : null),
        h('td', { className: 'apd-u-num' }, String(w.nodes)),
        h('td', { className: w.enabled ? '' : 'apd-m-off' }, t(w.enabled ? 'wf.on' : 'wf.off')),
        h('td', { className: 'apd-m-off' }, `v${w.version}`),
        h('td', { className: 'apd-m-off' }, w.updatedBy || '—'),
        cell(w),
        h('td', null, h('div', { className: 'apd-u-bar' },
          h('button', { type: 'button', className: 'apd-org-primary', disabled: !w.enabled, 'data-testid': `workflow-run-${w.name}`, onClick: () => setRunning(w) }, t('wf.run')),
          manage ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `workflow-triggers-${w.name}`, onClick: () => setTrgFor(w) }, t('wf.triggers')) : null,
          manage ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => edit(w) }, t('wf.edit')) : null,
          manage ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => remove(w) }, t('wf.delete')) : null))))
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('wf.title'), 'data-testid': 'aipaddle-workflows-dialog', style: editing ? { width: 'min(1180px, 100%)' } : null },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, editing ? (editing.id ? t('wf.edit') : t('wf.new'))
              : running ? t('wf.runTitle').replace('{name}', running.name)
              : trgFor ? t('wf.triggersTitle').replace('{name}', trgFor.name) : t('wf.title')),
              h('p', null, data && !manage && !editing && !running && !trgFor ? t('wf.readonly') : trgFor ? '' : t('wf.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              manage && !editing && !running && !trgFor ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'workflow-new', onClick: () => setEditing(blankWorkflow()) }, t('wf.new')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          editing ? h(WorkflowEditor, { t, initial: editing, onBack: () => setEditing(null), onSaved: () => { setEditing(null); load() } })
            : running ? h(WorkflowRunner, { t, wf: running, onBack: () => { setRunning(null); load() } })
            : trgFor ? h(TriggersDialog, { t, wf: trgFor, onBack: () => setTrgFor(null) })
            : h(React.Fragment, null,
              h('table', { className: 'apd-m-table' },
                h('thead', null, h('tr', null, ['name', 'nodes', 'status', 'version', 'by', 'last'].map(k => h('th', { key: k }, t(`wf.col.${k}`))), h('th', null, t('col.action')))),
                h('tbody', null, rows)),
              data && data.workflows.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('wf.empty')) : null))),
        document.body)
    }

    function CopilotDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [name, setName] = React.useState('')
      const [fresh, setFresh] = React.useState(null)
      const [copied, setCopied] = React.useState(false)
      const [q, setQ] = React.useState('')
      const [asking, setAsking] = React.useState(false)
      const [answer, setAnswer] = React.useState(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/copilot/tokens').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('cp.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = p => { setMsg({ kind: 'info', text: t('saving') }); p.then(() => { setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const create = e => {
        e.preventDefault()
        if (!name.trim()) return
        api('POST', '/__aipaddle/api/copilot/tokens', { name: name.trim() })
          .then(r => { setFresh({ name: r.name, token: r.token }); setName(''); setMsg(null); return load() })
          .catch(e => setMsg({ kind: 'error', text: e.message }))
      }
      const rotate = tk => api('POST', `/__aipaddle/api/copilot/tokens/${tk.id}/rotate`)
        .then(r => { setFresh({ name: tk.name, token: r.token }); setMsg(null); return load() })
        .catch(e => setMsg({ kind: 'error', text: e.message }))
      const copy = () => navigator.clipboard?.writeText(fresh.token).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) }).catch(() => {})
      const runTest = () => {
        if (!q.trim()) { setMsg({ kind: 'error', text: t('cp.needQ') }); return }
        setAsking(true); setAnswer(null); setMsg(null)
        api('POST', '/__aipaddle/api/copilot/test', { question: q.trim() })
          .then(setAnswer).catch(e => setMsg({ kind: 'error', text: e.message })).finally(() => setAsking(false))
      }
      const origin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : 'https://dsh.aipaddle.net'
      const url = `${origin}${data?.endpoint ?? '/__aipaddle/copilot/v1/answer'}`
      const curl = [
        `curl -s '${url}'`,
        `  -H 'Authorization: Bearer ${fresh?.token ?? 'cp_…'}'`,
        `  -H 'Content-Type: application/json'`,
        `  -d '{"question":"你好"}'`,
      ].join('\n')
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('cp.title'), 'data-testid': 'aipaddle-copilot-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('cp.title')), h('p', null, t('cp.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status' }, msg.text) : null,
          h('div', { className: 'apd-wf-panel', 'data-testid': 'copilot-endpoint' },
            h('h3', null, t('cp.endpoint')),
            h('input', { readOnly: true, value: url, onFocus: e => e.target.select(), style: { width: '100%', fontFamily: 'ui-monospace, monospace' } }),
            h('p', { className: 'apd-m-off' }, t('cp.hint'))),
          fresh ? h('div', { className: 'apd-wf-panel', 'data-testid': 'copilot-fresh' },
            h('h3', null, t('cp.freshTitle').replace('{name}', fresh.name)),
            h('p', { className: 'apd-m-off' }, t('cp.tokenOnce')),
            h('input', { readOnly: true, value: fresh.token, 'data-testid': 'copilot-token-value', onFocus: e => e.target.select(), style: { width: '100%', fontFamily: 'ui-monospace, monospace' } }),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'copilot-copy', onClick: copy }, copied ? t('wf.trg.copied') : t('wf.trg.copy')),
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: () => setFresh(null) }, t('close'))),
            h('p', { className: 'apd-m-off', style: { marginTop: 8 } }, t('cp.curlHint')),
            h('pre', { 'data-testid': 'copilot-curl', style: { margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all', fontFamily: 'ui-monospace, monospace', fontSize: 12 } }, curl)) : null,
          h('form', { className: 'apd-sk-form', onSubmit: create, 'data-testid': 'copilot-create-form' },
            h('input', { required: true, placeholder: t('cp.name'), 'aria-label': t('cp.name'), maxLength: 64, value: name, onChange: e => setName(e.target.value), 'data-testid': 'copilot-name' }),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'submit', className: 'apd-org-primary', 'data-testid': 'copilot-create' }, t('cp.create')))),
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['name', 'prefix', 'state', 'last'].map(k => h('th', { key: k }, t(`cp.col.${k}`))), h('th', null, t('col.action')))),
            h('tbody', null, (data?.tokens ?? []).map(tk => h('tr', { key: tk.id, 'data-testid': `copilot-row-${tk.name}` },
              h('td', null, tk.name),
              h('td', { style: { fontFamily: 'ui-monospace, monospace' } }, `${tk.secretPrefix}…`),
              h('td', { className: tk.enabled ? '' : 'apd-m-off' }, t(tk.enabled ? 'wf.trg.on' : 'wf.trg.off')),
              h('td', { className: 'apd-m-off' }, tk.lastUsedAt ? new Date(tk.lastUsedAt).toLocaleString('zh-CN', { hour12: false }) : t('cp.never')),
              h('td', null, h('div', { className: 'apd-u-bar' },
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `copilot-rotate-${tk.name}`, onClick: () => rotate(tk) }, t('wf.trg.rotate')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `copilot-toggle-${tk.name}`, onClick: () => act(api('PATCH', `/__aipaddle/api/copilot/tokens/${tk.id}`, { enabled: !tk.enabled })) }, t(tk.enabled ? 'wf.trg.disable' : 'wf.trg.enable')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `copilot-delete-${tk.name}`, onClick: () => { if (window.confirm(t('cp.confirmDelete'))) act(api('DELETE', `/__aipaddle/api/copilot/tokens/${tk.id}`)) } }, t('wf.trg.delete')))))))),
          data && data.tokens.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('cp.empty')) : null,
          h('div', { className: 'apd-wf-panel', 'data-testid': 'copilot-test' },
            h('h3', null, t('cp.tryTitle')),
            h('p', { className: 'apd-m-off' }, t('cp.tryHint')),
            h('textarea', { placeholder: t('cp.tryQ'), 'aria-label': t('cp.tryQ'), value: q, maxLength: 4000, onChange: e => setQ(e.target.value), 'data-testid': 'copilot-test-q' }),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'button', className: 'apd-org-primary', disabled: asking, 'data-testid': 'copilot-test-run', onClick: runTest }, asking ? t('wf.running') : t('cp.tryRun'))),
            answer ? h('div', { 'data-testid': 'copilot-test-answer' },
              h('p', { style: { whiteSpace: 'pre-wrap' } }, answer.answer),
              answer.citations && answer.citations.length ? h('p', { className: 'apd-m-off' }, `${t('cp.cites').replace('{n}', String(answer.citations.length))}：${answer.citations.map(c => `《${c.title}》`).join('、')}`) : null,
              (answer.warnings ?? []).map((w, i) => h('p', { key: i, className: 'apd-m-off' }, w))) : null))),
        document.body)
    }

    /** 通知渠道：审批待办 / 任务派发 / 触发器失败推邮件或企微群机器人；企微地址加密存库，这里只显示主机名。 */
    function NotifyDialog(props) {
      const t = props.t
      const [data, setData] = React.useState(null)
      const [members, setMembers] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [hist, setHist] = React.useState(null)
      const load = React.useCallback(() => api('GET', '/__aipaddle/api/notify/channels').then(setData).catch(e => setMsg({ kind: 'error', text: `${t('nd.error')}：${e.message}` })), [])
      const loadHist = React.useCallback(() => api('GET', '/__aipaddle/api/notify/deliveries?limit=50')
        .then(r => setHist(r.deliveries ?? []))
        .catch(e => { setHist([]); setMsg({ kind: 'error', text: `${t('nd.hist.loadFailed')}：${e.message}` }) }), [])
      React.useEffect(() => { load(); loadHist() }, [load, loadHist])
      React.useEffect(() => {
        api('GET', '/__aipaddle/api/org/members')
          .then(r => setMembers((r.members ?? []).filter(m => m.status === 'active')))
          .catch(() => setMembers([]))
      }, [])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const act = p => { p.then(() => { setMsg(null); loadHist(); return load() }).catch(e => setMsg({ kind: 'error', text: e.message })) }
      const startNew = () => { setMsg(null); setForm({ id: null, name: '', kind: 'email', events: ['approval.pending'], userIds: [], url: '' }) }
      const startEdit = ch => { setMsg(null); setForm({ id: ch.id, name: ch.name, kind: ch.kind, events: ch.events.slice(), userIds: ch.userIds.slice(), url: '' }) }
      const toggleEvent = ev => setForm(f => ({ ...f, events: f.events.includes(ev) ? f.events.filter(x => x !== ev) : [...f.events, ev] }))
      const toggleMember = id => setForm(f => ({ ...f, userIds: f.userIds.includes(id) ? f.userIds.filter(x => x !== id) : [...f.userIds, id] }))
      const save = e => {
        e.preventDefault()
        const f = form
        if (!f.name.trim()) return setMsg({ kind: 'error', text: t('nd.needName') })
        if (f.events.length === 0) return setMsg({ kind: 'error', text: t('nd.needEvents') })
        const body = { name: f.name.trim(), events: f.events }
        if (f.kind === 'email') {
          if (f.userIds.length === 0) return setMsg({ kind: 'error', text: t('nd.needMembers') })
          body.userIds = f.userIds
        } else {
          if (!f.id && !f.url.trim()) return setMsg({ kind: 'error', text: t('nd.needUrl') })
          if (f.url.trim()) body.url = f.url.trim()
        }
        const p = f.id
          ? api('PATCH', `/__aipaddle/api/notify/channels/${f.id}`, body)
          : api('POST', '/__aipaddle/api/notify/channels', { ...body, kind: f.kind })
        p.then(() => { setForm(null); setMsg(null); loadHist(); return load() }).catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const runTest = ch => {
        setMsg({ kind: 'info', text: t('saving') })
        api('POST', `/__aipaddle/api/notify/channels/${ch.id}/test`)
          .then(() => setMsg({ kind: 'info', text: t('nd.testOk') }))
          .catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      /** 失败投递手动重排：交给网关扫描器再发一次，列表刷新后状态显示为排队中。 */
      const retryRow = r => {
        api('POST', `/__aipaddle/api/notify/deliveries/${r.id}/retry`)
          .then(() => { setMsg({ kind: 'info', text: t('nd.hist.retryQueued') }); loadHist() })
          .catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const events = data?.events ?? []
      const target = ch => ch.kind === 'email'
        ? ch.recipients.map(r => r.name).join('、')
        : (ch.webhookHost ? t('nd.host').replace('{host}', ch.webhookHost) : '—')
      const field = { display: 'grid', gap: 4, fontSize: 12, color: 'var(--apd-muted,#888)' }
      const formView = form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-notify-form' },
        h('input', { required: true, placeholder: t('nd.name'), 'aria-label': t('nd.name'), maxLength: 60, value: form.name, onChange: e => setForm(f => ({ ...f, name: e.target.value })), 'data-testid': 'notify-name' }),
        h('select', { value: form.kind, disabled: Boolean(form.id), 'aria-label': t('nd.col.kind'), onChange: e => setForm(f => ({ ...f, kind: e.target.value })), 'data-testid': 'notify-kind' },
          h('option', { value: 'email' }, t('nd.kind.email')),
          h('option', { value: 'wecom' }, t('nd.kind.wecom'))),
        h('div', { style: field },
          h('span', null, t('nd.events')),
          h('div', { style: { display: 'flex', gap: 16, flexWrap: 'wrap' } },
            events.map(ev => h('label', { key: ev, style: { display: 'flex', gap: 6, alignItems: 'center' } },
              h('input', { type: 'checkbox', checked: form.events.includes(ev), onChange: () => toggleEvent(ev), 'data-testid': `notify-ev-${ev}` }),
              t(`nd.ev.${ev}`))))),
        form.kind === 'email'
          ? h('div', { style: field, 'data-testid': 'notify-members' },
            h('span', null, t('nd.members')),
            members === null ? h('span', { className: 'apd-m-off' }, t('nd.loadingMembers'))
              : h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 6 } },
                members.map(m => h('label', { key: m.id, style: { display: 'flex', gap: 6, alignItems: 'center' } },
                  h('input', { type: 'checkbox', checked: form.userIds.includes(m.id), onChange: () => toggleMember(m.id), 'data-testid': `notify-member-${m.email}` }),
                  `${m.name}（${m.email}）`))))
          : h('div', { style: field },
            h('span', null, t('nd.url')),
            h('input', { type: 'url', placeholder: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…', value: form.url, onChange: e => setForm(f => ({ ...f, url: e.target.value })), 'data-testid': 'notify-url' }),
            h('span', null, t('nd.urlHint'))),
        h('div', { className: 'apd-u-bar' },
          h('button', { type: 'submit', className: 'apd-org-primary', 'data-testid': 'notify-save' }, t('nd.save')),
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'notify-cancel', onClick: () => { setForm(null); setMsg(null) } }, t('nd.cancel')))) : null
      const stateColor = s => s === 'ok' ? 'var(--dsw-alias-state-success-primary,#4ade80)' : s === 'pending' ? 'var(--dsw-alias-state-warn-primary,#fbbf24)' : 'var(--dsw-alias-state-error-primary,#f87171)'
      const histView = h('div', { style: { marginTop: 20 }, 'data-testid': 'notify-hist' },
        h('div', { className: 'apd-u-bar', style: { alignItems: 'baseline', justifyContent: 'space-between' } },
          h('div', null,
            h('h3', { style: { margin: 0, fontSize: 14 } }, t('nd.hist.title')),
            h('p', { className: 'apd-m-off', style: { margin: '2px 0 0', fontSize: 12 } }, t('nd.hist.hint'))),
          h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'notify-hist-refresh', onClick: loadHist }, t('nd.hist.refresh'))),
        hist === null ? null
          : hist.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 12 } }, t('nd.hist.empty'))
            : h('table', { className: 'apd-m-table' },
              h('thead', null, h('tr', null,
                ['time', 'channel', 'event', 'status', 'attempts', 'error'].map(k => h('th', { key: k }, t(`nd.hist.col.${k}`))),
                h('th', null, t('col.action')))),
              h('tbody', null, hist.map(r => h('tr', { key: r.id, 'data-testid': `notify-hist-row-${r.id}` },
                h('td', { className: 'apd-m-off' }, new Date(r.createdAt).toLocaleString('zh-CN', { hour12: false })),
                h('td', null, r.channelName),
                h('td', null, t(`nd.ev.${r.event}`)),
                h('td', { style: { color: stateColor(r.status) } }, t(`nd.hist.st.${r.status}`)),
                h('td', { className: 'apd-m-off' }, String(r.attempts)),
                h('td', { className: 'apd-m-off', title: r.error ?? '', style: { maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, r.error ?? '—'),
                h('td', null, r.status === 'error'
                  ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `notify-hist-retry-${r.id}`, onClick: () => retryRow(r) }, t('nd.hist.retry'))
                  : null))))))
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('nd.title'), 'data-testid': 'aipaddle-notify-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('nd.title')), h('p', null, t('nd.subtitle'))),
            h('div', { className: 'apd-u-bar' },
              data ? h('button', { type: 'button', className: 'apd-org-primary', style: { marginTop: 0 }, 'data-testid': 'aipaddle-notify-new', onClick: startNew }, t('nd.new')) : null,
              h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close')))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status', 'data-testid': 'aipaddle-notify-msg' }, msg.text) : null,
          formView,
          h('table', { className: 'apd-m-table' },
            h('thead', null, h('tr', null, ['name', 'kind', 'events', 'to', 'state', 'last'].map(k => h('th', { key: k }, t(`nd.col.${k}`))), h('th', null, t('col.action')))),
            h('tbody', null, (data?.channels ?? []).map(ch => h('tr', { key: ch.id, 'data-testid': `notify-row-${ch.name}` },
              h('td', null, ch.name),
              h('td', null, t(`nd.kind.${ch.kind}`)),
              h('td', null, ch.events.map(ev => t(`nd.ev.${ev}`)).join('、')),
              h('td', { className: 'apd-m-off' }, target(ch)),
              h('td', { className: ch.enabled ? '' : 'apd-m-off' }, t(ch.enabled ? 'wf.trg.on' : 'wf.trg.off')),
              h('td', { className: 'apd-m-off' }, ch.lastSentAt ? new Date(ch.lastSentAt).toLocaleString('zh-CN', { hour12: false }) : t('nd.never')),
              h('td', null, h('div', { className: 'apd-u-bar' },
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `notify-edit-${ch.name}`, onClick: () => startEdit(ch) }, t('nd.edit')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `notify-test-${ch.name}`, onClick: () => runTest(ch) }, t('nd.test')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `notify-toggle-${ch.name}`, onClick: () => act(api('PATCH', `/__aipaddle/api/notify/channels/${ch.id}`, { enabled: !ch.enabled })) }, t(ch.enabled ? 'wf.trg.disable' : 'wf.trg.enable')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `notify-delete-${ch.name}`, onClick: () => { if (window.confirm(t('nd.confirmDelete'))) act(api('DELETE', `/__aipaddle/api/notify/channels/${ch.id}`)) } }, t('wf.trg.delete')))))))),
          data && data.channels.length === 0 ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('nd.empty')) : null,
          histView)),
        document.body)
    }

    /** 企微扫码登录 + 通讯录同步：两个 Secret 都只写不读，留空即沿用旧值。 */
    function WecomDialog(props) {
      const t = props.t
      // 宿主 t() 不保证支持插值，这里自己替换 {key}
      const tf = (key, vars) => String(t(key)).replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] != null ? String(vars[k]) : ''))
      const [data, setData] = React.useState(null)
      const [sync, setSync] = React.useState(null)
      const [msg, setMsg] = React.useState(null)
      const [form, setForm] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const load = React.useCallback(() => Promise.all([
        api('GET', '/__aipaddle/api/wecom/login'),
        api('GET', '/__aipaddle/api/wecom/sync').catch(() => null),
      ]).then(([d, s]) => {
        setData(d)
        setSync(s)
        const c = d.settings
        setForm({ enabled: c?.enabled ?? false, corpid: c?.corpid ?? '', agentid: c?.agentid ?? '', secret: '', contactSecret: '',
          verifyFileName: c?.verifyFileName ?? '', verifyFileContent: c?.verifyFileContent ?? '' })
      }).catch(e => setMsg({ kind: 'error', text: `${t('wecom.error')}：${e.message}` })), [])
      React.useEffect(() => { load() }, [load])
      React.useEffect(() => {
        const onKey = e => { if (e.key === 'Escape') props.onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])
      const save = e => {
        e.preventDefault()
        setMsg({ kind: 'info', text: t('saving') })
        const body = { enabled: form.enabled, corpid: form.corpid.trim(), agentid: form.agentid.trim(),
          verifyFileName: form.verifyFileName.trim() || null, verifyFileContent: form.verifyFileContent.trim() || null,
          ...(form.secret ? { secret: form.secret } : {}), ...(form.contactSecret ? { contactSecret: form.contactSecret } : {}) }
        api('PUT', '/__aipaddle/api/wecom/login', body).then(() => { setMsg({ kind: 'info', text: t('saved') }); return load() }).catch(err => setMsg({ kind: 'error', text: err.message }))
      }
      const run = p => { setBusy(true); p.then(() => load()).catch(e => setMsg({ kind: 'error', text: e.message })).finally(() => setBusy(false)) }
      const syncNow = () => { setMsg({ kind: 'info', text: t('wecom.syncRunning') }); run(api('POST', '/__aipaddle/api/wecom/sync').then(d => {
        setMsg({ kind: 'info', text: d.detail ? tf('wecom.syncStats', d.detail) : t('wecom.syncOk') })
      })) }
      const createAll = () => run(api('POST', '/__aipaddle/api/wecom/sync/create', {}).then(d => {
        setMsg({ kind: 'info', text: tf('wecom.createDone', { created: d.created.length, skipped: d.skipped.length }) })
      }))
      const ignoreOne = userid => run(api('POST', '/__aipaddle/api/wecom/sync/ignore', { userid, ignored: true }))
      const field = (key, label, extra = {}) => h('label', { className: 'apd-mdl-field' }, h('span', null, label),
        h('input', { id: `apd-wecom-${key}`, value: form[key], onChange: e => setForm({ ...form, [key]: e.target.value }), ...extra }))
      const ss = sync?.settings
      const pending = sync?.pending ?? []
      const departed = sync?.departed ?? []
      const rowStyle = { display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', fontSize: 12, borderBottom: '1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.2))' }
      return ReactDOM.createPortal(h('div', { className: 'apd-m-mask', onMouseDown: e => { if (e.target === e.currentTarget) props.onClose() } },
        h('style', null, STYLES + '.apd-mdl-field{display:grid;gap:4px;font-size:12px;color:var(--apd-muted,#888)}'),
        h('div', { className: 'apd-m-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': t('wecom.title'), 'data-testid': 'aipaddle-wecom-dialog' },
          h('div', { className: 'apd-m-head' },
            h('div', null, h('h2', null, t('wecom.title')), h('p', null, t('wecom.subtitle'))),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, onClick: props.onClose }, t('close'))),
          msg ? h('p', { className: 'apd-m-msg', 'data-kind': msg.kind, role: msg.kind === 'error' ? 'alert' : 'status', 'data-testid': 'aipaddle-wecom-msg' }, msg.text) : null,
          form ? h('form', { className: 'apd-sk-form', onSubmit: save, 'data-testid': 'aipaddle-wecom-form', autoComplete: 'off' },
            h('label', { className: 'apd-mdl-field', style: { display: 'flex', gap: 8, alignItems: 'center' } },
              h('input', { type: 'checkbox', checked: form.enabled, 'data-testid': 'wecom-enabled', onChange: e => setForm({ ...form, enabled: e.target.checked }) }),
              h('span', null, t('wecom.enabled'))),
            field('corpid', t('wecom.corpid'), { placeholder: 'ww1234567890abcdef' }),
            field('agentid', t('wecom.agentid'), { inputMode: 'numeric', placeholder: '1000002' }),
            field('secret', t('wecom.secret'), { type: 'password', autoComplete: 'new-password', placeholder: data?.settings?.hasSecret ? t('wecom.secretKeep') : '' }),
            field('contactSecret', t('wecom.contactSecret'), { type: 'password', autoComplete: 'new-password', placeholder: ss?.hasContactSecret ? t('wecom.secretKeep') : '' }),
            field('verifyFileName', t('wecom.fileName'), { placeholder: 'WW_verify_xxxxxxxxxxxxxxxx.txt' }),
            field('verifyFileContent', t('wecom.fileContent'), { maxLength: 200 }),
            h('label', { className: 'apd-mdl-field' }, h('span', null, t('wecom.callback')),
              h('input', { readOnly: true, value: `${location.origin}/__aipaddle/auth/wecom/callback`, onFocus: e => e.target.select() })),
            h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: 0 } }, t('wecom.hint')),
            h('div', { className: 'apd-u-bar' },
              h('button', { type: 'submit', className: 'apd-org-primary', 'data-testid': 'aipaddle-wecom-save' }, t('wecom.save'))),
            h('section', { style: { marginTop: 20, borderTop: '1px solid var(--dsw-alias-border-primary, rgba(127,127,127,.25))', paddingTop: 16 } },
              h('h3', { style: { margin: '0 0 8px', fontSize: 14, fontWeight: 500 } }, t('wecom.syncTitle')),
              h('p', { 'data-testid': 'aipaddle-wecom-sync-status', style: { margin: '0 0 4px' } },
                ss?.lastSyncAt
                  ? `${t('wecom.lastSync')}：${new Date(ss.lastSyncAt).toLocaleString()} · ${ss.lastSyncStatus === 'ok' ? t('wecom.syncOk') : t('wecom.syncError')}`
                  : t('wecom.syncNever')),
              ss?.lastSyncStatus === 'ok' && ss.lastSyncDetail
                ? h('p', { className: 'apd-m-off', style: { margin: '0 0 4px' } }, tf('wecom.syncStats', ss.lastSyncDetail)) : null,
              ss?.lastSyncDetail?.warnings?.length
                ? h('p', { className: 'apd-m-off', style: { margin: '0 0 4px', color: '#c96a00' } }, ss.lastSyncDetail.warnings.join('；')) : null,
              h('div', { className: 'apd-u-bar', style: { marginTop: 8 } },
                h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-wecom-sync', disabled: busy, onClick: syncNow }, t('wecom.syncNow'))),
              h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: '8px 0 0' } }, t('wecom.syncHint')),
              h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 16 } },
                h('h4', { style: { margin: 0, fontSize: 13, fontWeight: 500 } }, t('wecom.syncPending')),
                h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-wecom-create-all', disabled: busy || !pending.length, onClick: createAll }, t('wecom.createAll'))),
              pending.length
                ? h('div', { style: { marginTop: 4 } }, pending.map(x => h('div', { key: x.userid, style: rowStyle },
                    h('span', { style: { flex: 1, overflowWrap: 'anywhere' } },
                      `${x.name || x.userid}${x.department ? ` · ${x.department}` : ''}${x.email ? ` · ${x.email}` : ''}`),
                    h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': `wecom-ignore-${x.userid}`, disabled: busy, onClick: () => ignoreOne(x.userid) }, t('wecom.ignore')))))
                : h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: '4px 0 0' } }, t('wecom.syncPendingNone')),
              departed.length
                ? h('p', { className: 'apd-m-off', style: { fontSize: 12, margin: '12px 0 0' } }, tf('wecom.departed', { n: departed.length })) : null)) : null)),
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

    function CenterSkills(props) {
      const t = props.t
      const doc = props.doc
      const [q, setQ] = React.useState('')
      const [filter, setFilter] = React.useState('all')
      const [msg, setMsg] = React.useState(null)
      const all = doc?.skills ?? []
      const on = all.filter(s => s.enabled).length
      const counts = { all: all.length, on, off: all.length - on }
      const needle = q.trim().toLowerCase()
      const list = all.filter(s => (filter === 'all' || (filter === 'on') === s.enabled)
        && (!needle || `${s.name} ${s.description}`.toLowerCase().includes(needle)))
      const toggle = sk => {
        setMsg(null)
        api('PATCH', `/__aipaddle/api/skills/${sk.id}`, { enabled: !sk.enabled })
          .then(() => props.reload())
          .catch(e => setMsg(e.message))
      }
      const chip = (k, label) => h('button', {
        key: k, type: 'button', className: 'apd-c-chip', 'data-on': filter === k ? '1' : '0',
        'data-testid': `center-skill-filter-${k}`, onClick: () => setFilter(k),
      }, `${label} ${counts[k]}`)
      return h('div', null,
        h('div', { className: 'apd-c-sub' },
          h('h2', null, t('sk.title')),
          h('span', { className: 'apd-m-off' }, doc && !doc.canManage ? t('sk.readonly') : t('center.skillHint'))),
        h('div', { className: 'apd-c-bar' },
          h('input', {
            type: 'search', value: q, placeholder: t('center.searchSkill'), 'aria-label': t('center.searchSkill'),
            'data-testid': 'center-skill-search', onChange: e => setQ(e.target.value),
          }),
          chip('all', t('center.all')), chip('on', t('center.on')), chip('off', t('center.off'))),
        msg ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, msg) : null,
        list.length === 0
          ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('center.empty'))
          : h('div', { className: 'apd-sc-grid', 'data-testid': 'center-skill-grid' },
            list.map(sk => h('article', {
              key: sk.id, className: 'apd-sc-card', 'data-enabled': sk.enabled ? '1' : '0',
              'data-testid': `center-skill-${sk.name}`,
            },
              h('div', { className: 'apd-sc-top' },
                h('span', { className: 'apd-sc-icon', 'aria-hidden': true }, (sk.name || '?').slice(0, 1).toUpperCase()),
                h('div', null,
                  h('b', { className: 'apd-sc-name' }, sk.name),
                  h('span', { className: 'apd-sc-meta' },
                    `${sk.updatedBy ?? '—'} · v${sk.version}${sk.files?.length ? ` · ${sk.files.length} ${t('sk.fileCount')}` : ''}`))),
              h('p', { className: 'apd-sc-desc' }, sk.description || '—'),
              h('div', { className: 'apd-sc-foot' },
                doc?.canManage
                  ? h('button', {
                    type: 'button', className: 'apd-c-switch', role: 'switch', 'aria-checked': sk.enabled,
                    'data-on': sk.enabled ? '1' : '0', 'data-testid': `center-skill-toggle-${sk.name}`, onClick: () => toggle(sk),
                  }, h('i', null), t(sk.enabled ? 'center.on' : 'center.off'))
                  : h('span', { className: sk.enabled ? '' : 'apd-m-off' }, t(sk.enabled ? 'center.on' : 'center.off')),
                doc?.canManage
                  ? h('button', { type: 'button', className: 'apd-c-btn', 'data-testid': `center-skill-edit-${sk.name}`, onClick: () => props.onEdit(sk) }, t('sk.edit'))
                  : null))))
      )
    }

    function CenterUsage(props) {
      const t = props.t
      const months = recentMonths()
      const [month, setMonth] = React.useState(months[0])
      const [data, setData] = React.useState(null)
      const [extra, setExtra] = React.useState(null)
      const [err, setErr] = React.useState(null)
      React.useEffect(() => {
        setData(null); setExtra(null); setErr(null)
        api('GET', `/__aipaddle/api/org/usage?month=${month}`)
          .then(setData)
          .catch(e => setErr(`${t('usage.error')}：${e.message}`))
        // 非 Token 用量是独立月报，失败不影响 Token 账单展示
        api('GET', `/__aipaddle/api/org/usage/summary?month=${month}`)
          .then(setExtra)
          .catch(() => setExtra(null))
      }, [month])
      const tot = data?.totals
      const maxTok = Math.max(1, ...(data?.members ?? []).map(m => m.prompt + m.completion))
      const share = n => Math.round((n / maxTok) * 100)
      const cachePct = tot && tot.prompt ? Math.round((tot.cached / tot.prompt) * 100) : 0
      const perReq = tot && tot.calls ? Math.round((tot.prompt + tot.completion) / tot.calls) : 0
      const tile = (label, v, sub) => h('div', { className: 'apd-u-tile' },
        h('span', null, label), h('b', null, v), sub ? h('span', null, sub) : null)
      return h('div', null,
        h('div', { className: 'apd-c-sub' },
          h('h2', null, t('usage.title')),
          h('span', { className: 'apd-m-off' }, data?.scope === 'self' ? t('usage.self') : t('usage.subtitle'))),
        h('div', { className: 'apd-c-bar' },
          h('select', { value: month, 'aria-label': t('usage.month'), onChange: e => setMonth(e.target.value) },
            months.map(m => h('option', { key: m, value: m }, m))),
          data?.scope === 'org'
            ? h('a', { className: 'apd-c-btn', href: `/__aipaddle/api/org/usage?month=${month}&format=csv`, download: true, 'data-testid': 'aipaddle-usage-csv' }, t('usage.csv'))
            : null,
          props.canManage
            ? h('button', { type: 'button', className: 'apd-c-btn', 'data-testid': 'aipaddle-prices-button', onClick: props.onPrices }, t('usage.prices'))
            : null),
        err ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, err) : null,
        tot ? h('div', { className: 'apd-u-tiles', 'data-testid': 'center-kpis' },
          tile(t('usage.calls'), tot.calls),
          tile(t('usage.prompt'), fmtTokens(tot.prompt), t('center.kpi.cache').replace('{n}', cachePct)),
          tile(t('usage.completion'), fmtTokens(tot.completion), t('center.kpi.perReq').replace('{n}', fmtTokens(perReq))),
          tile(t('usage.money'), fmtMoney(tot.amount))) : null,
        data ? h('table', { className: 'apd-m-table', 'data-testid': 'center-usage-table' },
          h('thead', null, h('tr', null,
            h('th', null, t('col.name')), h('th', null, t('col.role')),
            h('th', { className: 'apd-u-num' }, t('center.memberReq')),
            h('th', { className: 'apd-u-num' }, t('center.memberTokens')),
            h('th', null, t('center.memberShare')),
            h('th', { className: 'apd-u-num' }, t('usage.amount')))),
          h('tbody', null, data.members.map(m => {
            const tokens = m.prompt + m.completion
            const pct = share(tokens)
            return h('tr', { key: m.id, 'data-testid': `usage-row-${m.email}` },
              h('td', null, h('span', { className: 'apd-c-name' },
                h('span', { className: 'apd-c-av', 'aria-hidden': true }, (m.name || '?').slice(0, 1)),
                h('span', null, m.name, h('span', { className: 'apd-m-off', style: { display: 'block', fontSize: 12 } }, m.email)))),
              h('td', null, props.roles[m.id] ? h(CenterRolePill, { t, role: props.roles[m.id] }) : '—'),
              h('td', { className: 'apd-u-num' }, m.calls),
              h('td', { className: 'apd-u-num' }, fmtTokens(tokens)),
              h('td', null, h('div', { className: 'apd-c-bar', style: { margin: 0, gap: 8 } },
                h('div', { className: 'apd-c-track', style: { flex: 1 } },
                  h('div', { className: 'apd-c-fill', style: { width: `${pct}%` } })),
                h('span', { className: 'apd-u-num', style: { width: 36 } }, `${pct}%`))),
              h('td', { className: 'apd-u-num', 'data-testid': `usage-amount-${m.email}` }, fmtMoney(m.amount)))
          }))) : null,
        extra ? h('div', { style: { marginTop: 24 }, 'data-testid': 'center-nontoken' },
          h('h3', { style: { margin: '0 0 8px' } }, t('usage.nonToken')),
          h('p', { className: 'apd-m-off', style: { margin: '0 0 12px' } }, t('usage.nonToken.note')),
          h('div', { className: 'apd-u-tiles' },
            tile(t('usage.training'), extra.training.runs, t('usage.training.sub').replace('{n}', fmtTokens(extra.training.tokens))),
            ['char', 'audio_second', 'video_second', 'image'].map(u =>
              React.cloneElement(tile(t(`usage.unit.${u}`), extra.media.totals?.[u] ?? 0), { key: u })))) : null,
        data && tot && tot.calls === 0
          ? h('p', { className: 'apd-m-off', style: { marginTop: 16 } }, t('usage.empty'))
          : null)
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
      const [data, setData] = React.useState(null)
      const [err, setErr] = React.useState(null)
      const [seed, setSeed] = React.useState(undefined)
      const dlg = st.dlg ?? null
      const setDlg = v => patchCenter({ dlg: v })
      const load = React.useCallback(() => {
        setErr(null)
        // 成员列表只对管理员/审计员开放；拿不到就隐藏对应分段，不影响其余部分
        Promise.allSettled([
          api('GET', '/__aipaddle/api/org/members'),
          api('GET', '/__aipaddle/api/skills'),
        ]).then(([m, s2]) => {
          if (s2.status !== 'fulfilled') { setErr(s2.reason?.message ?? String(s2.reason)); return }
          setData({ skills: s2.value, members: m.status === 'fulfilled' ? m.value : null })
        })
      }, [])
      React.useEffect(() => { if (st.open) load() }, [st.open, load])
      React.useEffect(() => {
        if (!st.open) return
        // 弹窗打开时 Escape 只关弹窗，不关整个管理中心
        const onKey = e => { if (e.key === 'Escape' && seed === undefined && dlg === null) closeCenter() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [st.open, seed, dlg])
      if (!st.open) return null
      const skillsDoc = data?.skills
      const membersDoc = data?.members
      const skills = skillsDoc?.skills ?? []
      const role = skillsDoc?.role
      const subs = visibleSubpages(subpages, role)
      const subEntry = typeof dlg === 'string' && dlg.startsWith('sub:') ? subs.find(x => x.id === dlg.slice(4)) : null
      const tabs = [
        { key: 'skills', label: `${t('center.tab.skills')} ${skills.length}` },
        { key: 'usage', label: t('center.tab.usage') },
        membersDoc ? { key: 'members', label: `${t('center.tab.members')} ${membersDoc.members.length}` } : null,
        { key: 'more', label: t('center.tab.more') },
      ].filter(Boolean)
      const tab = tabs.some(x => x.key === st.tab) ? st.tab : 'skills'
      const more = mergeMoreItems([
        { key: 'agents', label: t('center.agents'), hint: t('center.agentsHint') },
        { key: 'workflows', label: t('center.workflows'), hint: t('center.workflowsHint') },
        { key: 'mcp', label: t('center.mcp'), hint: t('center.mcpHint') },
        { key: 'kb', label: t('center.kb'), hint: t('center.kbHint') },
        { key: 'model', label: t('center.model'), hint: t('center.modelHint') },
        role === 'Admin' || role === 'Auditor' ? { key: 'audit', label: t('center.audit'), hint: t('center.auditHint') } : null,
        role === 'Admin' ? { key: 'notify', label: t('center.notify'), hint: t('center.notifyHint') } : null,
        role === 'Admin' ? { key: 'wecom', label: t('center.wecom'), hint: t('center.wecomHint') } : null,
      ].filter(Boolean), subs.map(x => ({
        id: x.id,
        label: typeof x.label === 'function' ? x.label() : x.label,
        hint: typeof x.hint === 'function' ? x.hint() : (x.hint ?? ''),
      })))
      const roles = membersDoc ? Object.fromEntries(membersDoc.members.map(m => [m.id, m.role])) : {}
      return h('div', {
        className: 'apd-c', role: 'dialog', 'aria-modal': true, 'aria-label': t('center'), 'data-testid': 'aipaddle-center',
      },
        h('style', null, STYLES),
        h('div', { className: 'apd-c-inner' },
          h('p', { className: 'apd-c-crumb' }, t('center.crumb')),
          h('div', { className: 'apd-c-head' },
            h('h1', null, t('center')),
            h('div', { className: 'apd-c-acts' },
              membersDoc?.canWrite
                ? h('button', { type: 'button', className: 'apd-c-btn', 'data-testid': 'center-manage-members', onClick: () => setDlg('members') }, `${t('center.manageMembers')} · ${membersDoc.members.length}`)
                : null,
              skillsDoc?.canManage
                ? h('button', { type: 'button', className: 'apd-c-btn apd-c-primary', 'data-testid': 'center-new-skill', onClick: () => setSeed({ name: '', description: '', body: '', files: [] }) }, t('center.newSkill'))
                : null,
              h('button', { type: 'button', className: 'apd-c-btn', 'aria-label': t('center.close'), 'data-testid': 'center-close', onClick: closeCenter }, '✕'))),
          h('nav', { className: 'apd-c-seg', role: 'tablist' },
            tabs.map(x => h('button', {
              key: x.key, type: 'button', role: 'tab', 'aria-selected': tab === x.key, 'data-on': tab === x.key ? '1' : '0',
              'data-testid': `center-tab-${x.key}`, onClick: () => patchCenter({ tab: x.key }),
            }, x.label))),
          err ? h('p', { className: 'apd-m-msg', 'data-kind': 'error', role: 'alert' }, t('center.loadFail').replace('{msg}', err)) : null,
          !data
            ? h('p', { className: 'apd-m-off' }, t('loading'))
            : h(React.Fragment, null,
              tab === 'skills'
                ? h(CenterSkills, {
                  t, doc: skillsDoc, reload: load,
                  onEdit: sk => setSeed({ id: sk.id, name: sk.name, description: sk.description, body: sk.body, files: sk.files ?? [] }),
                })
                : null,
              tab === 'usage' ? h(CenterUsage, { t, roles, canManage: Boolean(skillsDoc?.canManage), onPrices: () => setDlg('prices') }) : null,
              tab === 'members' && membersDoc ? h(CenterMembers, { t, data: membersDoc, onManage: () => setDlg('members') }) : null,
              tab === 'more' ? h(CenterMore, { t, items: more, go: setDlg }) : null)),
        seed !== undefined ? h(SkillsDialog, { t, seed, onClose: () => { setSeed(undefined); load() } }) : null,
        dlg === 'members' ? h(MembersDialog, { t, onClose: () => { setDlg(null); load() } }) : null,
        dlg === 'prices' ? h(PricesDialog, { t, role, onClose: () => setDlg(null) }) : null,
        dlg === 'agents' ? h(AgentsDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'workflows' ? h(WorkflowDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'mcp' ? h(McpDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'kb' ? h(KbDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'model' ? h(ModelDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'audit' ? h(AuditDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'notify' ? h(NotifyDialog, { t, onClose: () => setDlg(null) }) : null,
        dlg === 'wecom' ? h(WecomDialog, { t, onClose: () => setDlg(null) }) : null,
        subEntry ? h(SubpageDialog, { entry: subEntry, t, onClose: () => setDlg(null) }) : null)
    }

    function OrgAction(props) {
      const t = props.t
      const state = useIdentity()
      const [open, setOpen] = React.useState(false)
      const [managing, setManaging] = React.useState(false)
      const [billing, setBilling] = React.useState(false)
      const [auditing, setAuditing] = React.useState(false)
      const [kbOpen, setKbOpen] = React.useState(false)
      const [skOpen, setSkOpen] = React.useState(false)
      const [mcpOpen, setMcpOpen] = React.useState(false)
      const [agOpen, setAgOpen] = React.useState(false)
      const [tasksOpen, setTasksOpen] = React.useState(false)
      const [projectsOpen, setProjectsOpen] = React.useState(false)
      const [modelOpen, setModelOpen] = React.useState(false)
      const [wfOpen, setWfOpen] = React.useState(false)
      const [cpOpen, setCpOpen] = React.useState(false)
      const [notifyOpen, setNotifyOpen] = React.useState(false)
      const [wecomOpen, setWecomOpen] = React.useState(false)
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
            h('span', { className: 'apd-org-k' }, t('role')), h('span', { className: 'apd-org-v' }, t(`role.${state.me.role}`)),
            h(MyUsage, { t })),
          h('div', { className: 'apd-org-actions' },
            h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-center-open', onClick: () => { patchCenter({ open: true }); setOpen(false) } }, t('center')),
            state.me.role === 'Admin' || state.me.role === 'Auditor'
              ? h('button', { type: 'button', className: 'apd-org-primary', 'data-testid': 'aipaddle-manage-members', onClick: () => { setManaging(true); setOpen(false) } }, t('manage'))
              : null,
            state.me.role === 'Admin' || state.me.role === 'Auditor'
              ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-audit-button', onClick: () => { setAuditing(true); setOpen(false) } }, t('audit'))
              : null,
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-skills-button', onClick: () => { setSkOpen(true); setOpen(false) } }, t('skills')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-workflows-button', onClick: () => { setWfOpen(true); setOpen(false) } }, t('wf')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-model-button', onClick: () => { setModelOpen(true); setOpen(false) } }, t('model')),
            state.me.role === 'Admin' || state.me.role === 'AIBP'
              ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-copilot-button', onClick: () => { setCpOpen(true); setOpen(false) } }, t('cp'))
              : null,
            state.me.role === 'Admin'
              ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-notify-button', onClick: () => { setNotifyOpen(true); setOpen(false) } }, t('nd'))
              : null,
            state.me.role === 'Admin'
              ? h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-wecom-button', onClick: () => { setWecomOpen(true); setOpen(false) } }, t('wecom'))
              : null,
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-mcp-button', onClick: () => { setMcpOpen(true); setOpen(false) } }, t('mcp')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-agents-button', onClick: () => { setAgOpen(true); setOpen(false) } }, t('agents')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-tasks-button', onClick: () => { setTasksOpen(true); setOpen(false) } }, t('tasks')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-projects-button', onClick: () => { setProjectsOpen(true); setOpen(false) } }, t('pm')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-kb-button', onClick: () => { setKbOpen(true); setOpen(false) } }, t('kb')),
            h('button', { type: 'button', className: 'apd-org-logout', style: { marginTop: 0 }, 'data-testid': 'aipaddle-usage-button', onClick: () => { setBilling(true); setOpen(false) } }, t('usage')),
            h('form', { method: 'post', action: '/__aipaddle/logout' }, h('button', { type: 'submit', className: 'apd-org-logout', style: { marginTop: 0 } }, t('logout')))))
      return h('div', { className: 'apd-org-wrap' },
        managing ? h(MembersDialog, { t, onClose: () => setManaging(false) }) : null,
        billing ? h(UsageDialog, { t, role: state.me.role, canManage: state.me.role === 'Admin' || state.me.role === 'Auditor', onClose: () => setBilling(false) }) : null,
        auditing ? h(AuditDialog, { t, onClose: () => setAuditing(false) }) : null,
        kbOpen ? h(KbDialog, { t, onClose: () => setKbOpen(false) }) : null,
        skOpen ? h(SkillsDialog, { t, onClose: () => setSkOpen(false) }) : null,
        mcpOpen ? h(McpDialog, { t, onClose: () => setMcpOpen(false) }) : null,
        agOpen ? h(AgentsDialog, { t, onClose: () => setAgOpen(false) }) : null,
        tasksOpen ? h(TasksDialog, { t, me: state.me, onClose: () => setTasksOpen(false) }) : null,
        projectsOpen ? h(ProjectsDialog, { t, me: state.me, onClose: () => setProjectsOpen(false) }) : null,
        modelOpen ? h(ModelDialog, { t, onClose: () => setModelOpen(false) }) : null,
        wfOpen ? h(WorkflowDialog, { t, onClose: () => setWfOpen(false) }) : null,
        cpOpen ? h(CopilotDialog, { t, onClose: () => setCpOpen(false) }) : null,
        notifyOpen ? h(NotifyDialog, { t, onClose: () => setNotifyOpen(false) }) : null,
        wecomOpen ? h(WecomDialog, { t, onClose: () => setWecomOpen(false) }) : null,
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

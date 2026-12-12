# dsh-airover-org-settings

Airover 组织设置面板：身份卡片与组织管理入口，覆盖成员、审计日志，以及网关开通时的数字员工与审批。技能、知识库、MCP 服务自 0.3.0 起迁至 `dsh-airover-knowledge`（ADR-0015）；任务、项目、工作流、Copilot 与通知五页自 0.4.0 起迁至 `dsh-airover-collab`（ADR-0016）。

## 形态

- **L1（business）**：软依赖 AIPaddle 网关提供的 `/__aipaddle/api/*` 与 `/aipaddle/org/me`；未接入时入口仍显示，读取身份失败给出提示，不影响其他面板。
- 侧栏底部「组织」入口（`aipaddle-org`）；宿主半注册智能体工具 `kb_search`（headless profile 也加载，无 `webServer` 时只挂工具）。
- 权限跟随角色：管理员/审计员可见对应管理操作，成员只读；所有变更由网关鉴权并记入审计。

## 端点（由 AIPaddle 网关提供）

| 模块 | 路径 |
|---|---|
| 身份 | `GET /aipaddle/org/me` |
| 成员 | `GET/PATCH/DELETE /__aipaddle/api/org/members…` |
| 审计 | `GET /__aipaddle/api/org/audit?limit=50&before=…` |
| 数字员工 / 审批 | `/__aipaddle/api/agents…`、`/__aipaddle/api/approvals/{id}/{verb}` |
| 版本 | `/__aipaddle/api/version…` |

## 与其他套装的关系

- 模型服务：`dsh-airover-finops` 的「模型服务」子页（0.2.0 起迁出）；
- 技能 / 知识库 / MCP：`dsh-airover-knowledge` 的主 tab 与两个子页（0.3.0 起迁出）；
- 任务 / 项目 / 工作流 / Copilot / 通知：`dsh-airover-collab` 的五个弹窗子页（0.4.0 起迁出）；
- 管理中心 tab 扩展点 `subpages.register({ tab: true })` 见 ADR-0015。

## 安装

已随 `plugins-v0.4.0` 发布到公开仓 `awesomeperryxu/dsh-airover-plugins`：

- 企业面：随 AIPaddle 租户镜像预装，由组织授权决定是否加载；
- 源码：从主仓 `plugins/org-settings` 直接 `dsh plugin add file:./plugins/org-settings`；
- 公开安装：`dsh plugin add https://raw.githubusercontent.com/awesomeperryxu/dsh-airover-plugins/plugins-v0.4.0/dist/dsh-airover-org-settings-0.4.0.tgz`。

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

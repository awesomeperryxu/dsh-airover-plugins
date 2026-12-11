# dsh-airover-org-settings

Airover 组织设置面板：身份卡片与组织管理入口，覆盖成员、审计日志、知识库、技能、MCP 服务、模型，以及网关开通时的项目空间、数字员工、审批与通知渠道。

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
| 知识库 | `GET/POST/DELETE /__aipaddle/api/kb/documents…`、`POST /__aipaddle/api/kb/search` |
| 技能 | `GET/POST/PUT/DELETE /__aipaddle/api/skills…` |
| MCP | `GET/POST/PATCH/DELETE /__aipaddle/api/mcp…`（密钥只写不读） |
| 模型 | `GET/PUT /__aipaddle/api/model`、`POST /__aipaddle/api/model/test` |
| 项目空间 | `GET/POST/PATCH/DELETE /__aipaddle/api/projects…`、`/milestones…` |
| 数字员工 / 审批 | `/__aipaddle/api/agents…`、`/__aipaddle/api/approvals/{id}/{verb}` |
| 通知渠道 | `/__aipaddle/api/notify/channels…`、`/__aipaddle/api/notify/deliveries…` |
| 版本 | `/__aipaddle/api/version…` |

## 安装

暂未进入公开 Release（`plugins-v0.1.0` 只含 `dsh-airover-core` 与 `dsh-airover-billing`）。目前只有两种用法：

- 企业面：随 AIPaddle 租户镜像预装，由组织授权决定是否加载；
- 源码：从主仓 `plugins/org-settings` 直接 `dsh plugin add file:./plugins/org-settings`。

公开发布后会在此补上位址（`https://raw.githubusercontent.com/awesomeperryxu/dsh-airover-plugins/<tag>/dist/dsh-airover-org-settings-0.1.0.tgz`）。

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

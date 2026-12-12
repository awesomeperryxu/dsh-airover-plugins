# dsh-airover-collab

协作与自动化（L1）：任务、项目、工作流、Copilot 与通知五页。全部以弹窗子页注册进管理中心「更多」（id `tasks` / `projects` / `workflows` / `copilot` / `notify`），见 ADR-0016。

## 形态

- 依赖 `dsh-airover-core`（peer，软依赖）；同属 `collab` 套装。
- 宿主半为空壳（五页只存在于浏览器），客户端半 `client.js` 向组织中心注册五个子页；`copilot` 仅 `Admin` / `AIBP` 可见，`notify` 仅 `Admin` 可见，其余三页角色不限（写权限由接口返回的 `canManage` 控制）。
- 只写网关既有的 `/__aipaddle/api/{tasks,projects,workflows,triggers,copilot,notify}*`；未装 `dsh-airover-org-settings` 时五页不会被展示。
- 自 `dsh-airover-org-settings` 0.3.0 的五个协作页迁出（ADR-0016），组织面板不再保留协作快捷按钮，既有 testid 与操作保持不变；工作流页的编辑 / 运行 / 触发器三层内层状态在 Escape 时先回列表，再按一次关闭整页。

## 端点

| 方法 | 路径 | 说明 |
|---|---|---|
| GET / POST / PATCH / DELETE | `/__aipaddle/api/tasks[/{id}]` | 任务列表、新建、改派、状态流转、删除 |
| GET | `/__aipaddle/api/tasks/{id}/runs` | 数字员工任务的执行记录 |
| GET / POST / PATCH / DELETE | `/__aipaddle/api/projects[/{id}]` | 项目列表 / 详情 / 新建 / 编辑 / 删除 |
| POST / PATCH / DELETE | `/__aipaddle/api/projects/{pid}/milestones[/{id}]` | 里程碑增删与完成勾选 |
| GET / POST / PATCH / DELETE | `/__aipaddle/api/workflows[/{id}]` | 工作流列表、画布定义保存 |
| GET / POST | `/__aipaddle/api/workflows/{id}/{runs,run}` | 运行记录与手动运行 |
| GET / POST / PATCH / DELETE | `/__aipaddle/api/workflows/{id}/triggers[/{tid}]` | 触发器（定时 / Webhook）管理 |
| POST | `/__aipaddle/api/triggers/{id}/rotate` | 轮换 Webhook 令牌 |
| GET / POST / PATCH / DELETE | `/__aipaddle/api/copilot/tokens[/{id}]` | Copilot 令牌管理与端点 |
| POST | `/__aipaddle/api/copilot/test` | 试问 |
| GET / POST / PATCH / DELETE | `/__aipaddle/api/notify/channels[/{id}]` | 通知渠道管理（邮件 / 企微 Webhook） |
| GET | `/__aipaddle/api/notify/deliveries` | 投递历史 |
| POST | `/__aipaddle/api/notify/{channels,deliveries}/{id}/{test,retry}` | 测试与重投 |

## 安装

```sh
dsh plugin add dsh-airover-org-settings dsh-airover-collab
```

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

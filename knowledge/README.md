# dsh-airover-knowledge

知识与技能（L1）：组织技能、知识库与 MCP 服务三页。技能以**主 tab** 形式承接管理中心首屏（id `skills`，`tab: true`），知识库与 MCP 以弹窗子页注册（id `kb` / `mcp`），见 ADR-0015。

## 形态

- 依赖 `dsh-airover-core`（peer，软依赖）；同属 `knowledge` 套装。
- 宿主半为空壳（三页只存在于浏览器），客户端半 `client.js` 向组织中心注册三个子页；写权限由接口返回的 `canManage` / `canApprove` 控制，非管理员只读。
- 只写网关既有的 `/__aipaddle/api/{skills,kb,mcp}*`；未装 `dsh-airover-org-settings` 时三页不会被展示。
- 自 `dsh-airover-org-settings` 0.2.0 的技能 / 知识库 / MCP 三页迁出（ADR-0015），既有 testid 与操作保持不变，技能卡片补回删除按钮。

## 端点

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/__aipaddle/api/skills` | 技能列表、审批队列与当前用户权限 |
| POST / PATCH / DELETE | `/__aipaddle/api/skills[/{id}]` | 新建 / 编辑 / 启停 / 删除技能（Admin 或作者） |
| POST | `/__aipaddle/api/skills/{id}/{approve,reject,withdraw}` | 审批流 |
| GET / POST / DELETE | `/__aipaddle/api/kb[/{id}]` | 知识库文档列表、上传、删除 |
| POST | `/__aipaddle/api/kb/query` | 检索 |
| GET / POST / PUT / DELETE | `/__aipaddle/api/mcp[/{id}]` | MCP 服务登记（凭据只写不读） |

## 安装

```sh
dsh plugin add dsh-airover-org-settings dsh-airover-knowledge
```

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

# dsh-airover-finops

计费与模型（L1）：组织模型服务页。作为组织中心子页注册（id `model`），配置组织自有的 OpenAI 兼容模型端点、参数与连通性测试。

## 形态

- 依赖 `dsh-airover-core`（peer，软依赖）；与 `dsh-airover-billing` 同属 `finops` 套装。
- 宿主半为空壳（模型设置只存在于浏览器），客户端半 `client.js` 向组织中心注册「模型服务」子页（id `model`，全员可见；非管理员只读）。
- 只写网关既有的 `/__aipaddle/api/model*`；未装 `dsh-airover-org-settings` 时子页不会被展示。
- 自 `dsh-airover-org-settings` 0.1.0 的「模型设置」对话框迁出（ADR-0014），行为不变。

## 端点

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/__aipaddle/api/model` | 读组织模型配置（`source` / `canManage` / 脱敏后的参数） |
| PUT | `/__aipaddle/api/model` | 保存组织模型（Admin；API Key 留空则不修改） |
| POST | `/__aipaddle/api/model/test` | 用当前表单值试连，返回 `{ ok, message }` |
| DELETE | `/__aipaddle/api/model` | 删除组织模型（Admin） |

## 安装

```sh
dsh plugin add dsh-airover-org-settings dsh-airover-finops
```

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

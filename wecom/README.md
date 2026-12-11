# dsh-airover-wecom

企业微信通道（L2）：向 `dsh-airover-im` 注册企微适配器，提供通讯录同步、成员绑定与扫码登录。

## 形态

- 依赖 `dsh-airover-im`（peer，必需）与 `dsh-airover-core`（peer，软依赖）。
- `apply` 里 `ctx.inject(['airoverIm', 'airover'])` 后注册适配器。
- 客户端半 `client.js` 向组织中心注册「企微接入」子页（id `wecom`，仅 Admin 可见）：扫码登录配置与通讯录同步面板都在本包内，写网关既有的 `/__aipaddle/api/wecom/*`。未装 `dsh-airover-org-settings` 时子页不会被展示，其余功能不受影响。

## 能力（本期）

| 能力 | 状态 | 说明 |
|---|---|---|
| `org` 通讯录 | ✅ | `actions.sync_org` 拉全员 → 本地快照 → 自动绑邮箱 / 离职停用 / 未匹配进待建号；只读企微 |
| `person` 成员绑定 | ✅ | 同步时按企微 userid 绑定本地成员 |
| `sso` 扫码登录 | ✅ | 企微扫码登录（网关既有能力） |
| `message` / `calendar` / `meeting` / `mail` / `drive` / `approval` / `sheet` | ⬜ | 未实现，`caps` 为 `false`，不得改成 `true` 除非网关真能提供 |

## 端点

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/__aipaddle/api/im/channels` | 读企微就绪态 |
| POST | `/__aipaddle/api/wecom/sync` | 同步通讯录（Admin） |

## 安装

```sh
dsh plugin add dsh-airover-im dsh-airover-wecom
```

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

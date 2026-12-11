# dsh-airover-im

IM 通道抽象层（L1）：维护厂商适配器注册表，提供统一的三个工具与一个「IM 通道」面板。本包不含任何厂商代码，也不直连 IM 平台。

## 形态

- **宿主半**：`ctx.provide('airoverIm', { version, register(adapter), list(), get(id), dispatch(activeId, action, params) })`。厂商包在自己的 `apply` 里注册适配器，本包不认识它们。
- **浏览器半**：侧栏「IM 通道」（`airover.im`，order 310）+ `main` 面板，展示网关推出的就绪态与各通道能力，管理员在此启用/停用唯一激活的通道。
- 一个组织同时只启用一个通道（`im_channel_settings.active_channel`），安装多个厂商包不会互相干扰。

## 适配器契约

```js
{
  id: 'wecom',            // 2–32 位小写字母、数字、连字符
  name: '企业微信',
  caps: { org: true, person: true, sso: true, message: false, /* … */ },
  async status() { return { ready, detail, caps, lastSyncAt } },
  actions: {
    async sync_org() { /* … */ },
    // 未实现的 action 不要写，dispatch 会回「尚未开通此能力」
  },
}
```

`caps` 的键：`org` 通讯录、`person` 成员绑定、`message` 消息、`calendar` 日历、`meeting` 会议、`mail` 邮箱、`drive` 云盘、`approval` 审批、`sheet` 智能表格、`sso` 扫码登录。**只有真实可用的能力才可为 `true`**，且必须与网关 `apps/gateway/src/im.ts` 的 `CAPS` 保持一致。

## 工具

| 工具 | 作用 |
|---|---|
| `im_channel_status` | 当前启用哪个通道、各通道是否就绪、开通了哪些能力 |
| `im_sync_org` | 同步当前启用通道的通讯录 |
| `im_send_message` | 通过当前启用通道给成员发文本；通道未开通外发时返回「尚未开通此能力」 |

无激活通道时三者都回「还没有启用任何 IM 通道（组织管理员可在「IM 通道」面板启用）」。

## 端点（由 AIPaddle 网关提供）

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/__aipaddle/api/im/channels` | 成员可读：`{ active, channels: [{ id, name, ready, detail, caps, lastSyncAt? }] }` |
| PUT | `/__aipaddle/api/im/active` | 仅 Admin：`{ channel }`，通道须 ready，空串表示停用 |

## 安装

```sh
dsh plugin add dsh-airover-im dsh-airover-wecom
```

厂商包二选一起见 [plugins/README.md](../README.md)。DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

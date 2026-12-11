# dsh-airover-dingtalk

钉钉通道（L2，**骨架**）：向 `dsh-airover-im` 注册适配器，`caps` 全部为 `false`。

## 现状

- 已注册适配器；`status()` 读网关 `/__aipaddle/api/im/channels`，当前返回「网关尚未接入此通道」。
- 没有任何 action，`im_sync_org` / `im_send_message` 对它都会返回「通道「钉钉」尚未开通此能力」。
- 安装本包不会让面板显示「已接入」，也不会改动其他通道。

## 接入步骤

1. 网关新增 `apps/gateway/src/dingtalk.ts`（凭据、组织/人员、扫码登录）与对应 `/__aipaddle/api/dingtalk/*` 路由，迁移加 `dingtalk_settings`。
2. 更新 `apps/gateway/src/im.ts` 的 `CAPS.dingtalk` 与 `channels()` 视图。
3. 本包补 `actions.sync_org` 等实现，并把 `CAPS` 同步改为 `true`（两处必须一致）。
4. 参见 ADR-0013「迁移路径」。

## 安装

```sh
dsh plugin add dsh-airover-im dsh-airover-dingtalk
```

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

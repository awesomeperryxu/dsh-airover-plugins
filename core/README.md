# dsh-airover-core

Airover（AIPaddle）适配 SDK。其他 `dsh-airover-*` 插件通过它共享身份、网关 API 客户端、降级态与格式化函数，避免每个包各自复制一份。

## 形态

- **L0（ui-only）**：只注册服务，不占任何界面槽位；单独安装不可见，供其他包 `require('dsh-airover-core')` 使用。
- 宿主半（`index.js`）：`ctx.provide('airover', { api, identity })`，供服务端插件调用网关。
- 浏览器半（`client.js`）：同源调用网关代理，未接入 AIPaddle 时抛 `AiroverUnavailable`（`code: 'AIROVER_UNAVAILABLE'`），调用方据此渲染降级态而不是报错白屏。

## 公开 API（浏览器半）

| 导出 | 说明 |
|---|---|
| `api(method, path, body?)` | 同源请求 `/__aipaddle/api/*`，自带 CSRF 头；非 JSON 响应视为未接入 |
| `readIdentity()` / `useIdentity()` | 读取 `/aipaddle/org/me`（`{ orgId, memberId, role, displayName, orgName }`），React hook 返回 `{ kind: 'loading' \| 'ok' \| 'error' }` |
| `bindLocale(ctx, ns, dicts)` | 注册插件自带的中英文字典并返回绑定的 `t` |
| `fmtTokens` / `fmtMoney` / `fmtAt` / `recentMonths` | 用量面板常用的格式化与最近 6 个自然月 |

宿主半：`api()` 走 `AIROVER_GATEWAY_URL ?? AIPADDLE_GATEWAY_URL`；`identity()` 读 `AIPADDLE_IDENTITY_FILE`。

## 安装

```sh
dsh plugin add dsh-airover-core
```

DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

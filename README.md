# dsh-airover 插件包

以插件方式把 [DSH](https://github.com/deepseek-ai/deepseek-harness) 扩展成 AIPaddle 组织工作台。每个包可独立安装、独立工作；未接入 AIPaddle 网关时降级到本地能力，不影响 DSH 本身。

| 包 | 层级 | 作用 |
|---|---|---|
| [`dsh-airover-core`](./core) | L0 | Airover 适配 SDK：身份、网关 API 客户端、降级态、i18n 与格式化；其他包软依赖它，缺失时各自内联 fallback |
| [`dsh-airover-billing`](./billing) | L1 | 侧栏「用量账单」面板：按月用量、CSV 导出、模型单价；未接网关时显示降级态 |
| [`dsh-airover-org-settings`](./org-settings) | L1 | 侧栏「组织」入口：成员、审计日志与数字员工，以及智能体工具 `kb_search`（模型页自 0.2.0 迁至 finops，技能/知识库/MCP 自 0.3.0 迁至 knowledge，协作五页自 0.4.0 迁至 collab） |
| [`dsh-airover-finops`](./finops) | L1 | 组织「模型服务」子页：自有模型端点、参数与连通性测试 |
| [`dsh-airover-knowledge`](./knowledge) | L1 | 组织中心「技能」主 tab + 「知识库」「MCP 服务」子页（ADR-0015） |
| [`dsh-airover-collab`](./collab) | L1 | 组织中心「更多」：任务、项目、工作流、Copilot、通知五个弹窗子页（ADR-0016） |
| [`dsh-airover-im`](./im) | L1 | IM 通道抽象层：适配器注册表、`im_channel_status`/`im_sync_org`/`im_send_message` 三个工具、侧栏「IM 通道」面板 |
| [`dsh-airover-wecom`](./wecom) | L2 | 企业微信通道：通讯录同步、成员绑定、扫码登录 |
| [`dsh-airover-dingtalk`](./dingtalk) | L2 | 钉钉通道（骨架：仅注册适配器，能力未实现） |
| [`dsh-airover-lark`](./lark) | L2 | 飞书通道（骨架：仅注册适配器，能力未实现） |

## IM 通道：三选一

`dsh-airover-im` 是抽象层，不含任何厂商代码；厂商包各自独立安装。**一个组织同时只启用一个通道**，装多个也不会冲突，在「IM 通道」面板由管理员切换。

```sh
# 企业微信
dsh plugin add dsh-airover-im dsh-airover-wecom
# 钉钉（骨架）
dsh plugin add dsh-airover-im dsh-airover-dingtalk
# 飞书（骨架）
dsh plugin add dsh-airover-im dsh-airover-lark
```

企业面租户镜像预装四包并存；社区面只装需要的那一个。新增第四家 IM 只需新写一个 L2 包，`dsh-airover-im` 不改。

## 安装

从 tag 对应的 raw 地址直接装（无需 npm 账号）：

```sh
dsh plugin add https://raw.githubusercontent.com/awesomeperryxu/dsh-airover-plugins/plugins-v0.1.0/dist/dsh-airover-core-0.1.0.tgz
dsh plugin add https://raw.githubusercontent.com/awesomeperryxu/dsh-airover-plugins/plugins-v0.1.0/dist/dsh-airover-billing-0.1.0.tgz
```

装完重启 DSH（`dsh --profile <profile>`），侧栏出现「用量账单」（接入网关后再出现「组织」与「IM 通道」）。

组织中心下的子页都需同时装 `dsh-airover-org-settings` 才会显示：`dsh-airover-finops` 的「模型服务」、`dsh-airover-knowledge` 的技能 / 知识库 / MCP 三页，以及 `dsh-airover-collab` 的协作五页；未装 knowledge 时管理中心自动回退到成员 / 其他管理。

## 要求

- DSH `>=0.2.2-rc.3 <0.3.0`（见各包 `engines.dsh`）
- 企业内使用需要 AIPaddle 网关提供的 `/aipaddle/org/me` 与 `/__aipaddle/api/*`；社区自装环境可只用降级态

## 开发

本仓由 [AIPaddle-DSH](https://github.com/awesomeperryxu/AIPaddle-DSH) 的 `plugins/` 目录经 `git subtree` 同步而来，请勿在此直接改代码；提 Issue 或到主仓讨论。

## 许可

Apache-2.0，见各包 `LICENSE`。

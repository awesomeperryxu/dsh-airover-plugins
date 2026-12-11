# dsh-airover 插件包

以插件方式把 [DSH](https://github.com/deepseek-ai/deepseek-harness) 扩展成 AIPaddle 组织工作台。每个包可独立安装、独立工作；未接入 AIPaddle 网关时降级到本地能力，不影响 DSH 本身。

| 包 | 层级 | 作用 |
|---|---|---|
| [`dsh-airover-core`](./core) | L0 | Airover 适配 SDK：身份、网关 API 客户端、降级态、i18n 与格式化；其他包软依赖它，缺失时各自内联 fallback |
| [`dsh-airover-billing`](./billing) | L1 | 侧栏「用量账单」面板：按月用量、CSV 导出、模型单价；未接网关时显示降级态 |
| [`dsh-airover-org-settings`](./org-settings) | L1 | 侧栏「组织」入口：成员、审计日志、知识库、技能、MCP 服务、模型与项目空间，以及智能体工具 `kb_search` |

## 安装

从 [Releases](https://github.com/awesomeperryxu/dsh-airover-plugins/releases) 对应的 tag 直接装（无需 npm 账号）：

```sh
dsh plugin add https://raw.githubusercontent.com/awesomeperryxu/dsh-airover-plugins/plugins-v0.1.0/dist/dsh-airover-core-0.1.0.tgz
dsh plugin add https://raw.githubusercontent.com/awesomeperryxu/dsh-airover-plugins/plugins-v0.1.0/dist/dsh-airover-billing-0.1.0.tgz
```

装完重启 DSH（`dsh --profile <profile>`），侧栏出现「用量账单」（接入网关后再出现「组织」）。

`dsh-airover-org-settings` 暂未公开发布，目前随 AIPaddle 租户镜像预装。

## 要求

- DSH `>=0.2.2-rc.3 <0.3.0`（见各包 `engines.dsh`）
- 企业内使用需要 AIPaddle 网关提供的 `/aipaddle/org/me` 与 `/__aipaddle/api/*`；社区自装环境可只用降级态

## 开发

本仓由 [AIPaddle-DSH](https://github.com/awesomeperryxu/AIPaddle-DSH) 的 `plugins/` 目录经 `git subtree` 同步而来，请勿在此直接改代码；提 Issue 或到主仓讨论。

## 许可

Apache-2.0，见各包 `LICENSE`。

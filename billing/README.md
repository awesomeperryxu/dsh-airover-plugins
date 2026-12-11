# dsh-airover-billing

用量账单面板：按月查看本组织（或本人）的模型调用、费用与模型单价，可导出 CSV、维护单价。

## 形态

- **L1（business）**：软依赖 `dsh-airover-core`（经 `dsh.client.inject` 声明）；core 缺失时使用内联等价实现，仍可单独安装。
- 独立侧栏入口「用量账单」（`airover.billing`，order 320）+ `main` 面板；不修改 DSH 自带面板，卸载即消失。
- 未接入 AIPaddle 网关时整页显示降级卡片「未接入 AIPaddle」，不抛错、不影响其他面板。

## 端点（由 AIPaddle 网关提供）

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/__aipaddle/api/org/usage?month=YYYY-MM` | 本月用量（管理员/审计员看全组织，其他成员只看自己） |
| GET | `/__aipaddle/api/org/usage?month=YYYY-MM&format=csv` | 导出 CSV |
| GET | `/__aipaddle/api/org/usage/summary?month=YYYY-MM` | 非 Token 用量（演练回执、媒体计量） |
| GET | `/__aipaddle/api/org/prices` | 模型单价 |
| POST | `/__aipaddle/api/org/prices` | 手工改单价（Admin） |
| DELETE | `/__aipaddle/api/org/prices/{model}` | 恢复自动价目（Admin） |
| POST | `/__aipaddle/api/org/prices/refresh` | 刷新价目（Admin） |

金额按每次调用当时冻结的单价与汇率快照计算，历史月份不随价目变动。

## 安装

```sh
dsh plugin add dsh-airover-core dsh-airover-billing
```

社区环境可只装本包（降级态可见）；企业环境由 AIPaddle 网关提供上述端点。DSH 版本：`>=0.2.2-rc.3 <0.3.0`。

## 许可

Apache-2.0

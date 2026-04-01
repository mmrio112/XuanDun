# 玄盾 ThreadWinds 接入插件

这是一个用 Go 编写的连接器，用于从 玄盾 的事件和告警中提取安全实体，并发送到 ThreadWinds 威胁情报平台。

## 说明

- 从告警和事件中提取 IP、域名、哈希、邮箱等实体。
- 自动注册 ThreadWinds 服务，并使用 玄盾 系统中的管理员邮箱。
- 定期轮询最近的事件，整理实体关联后发送给 ThreadWinds 做分析。

## 要求

- `API Key`
- `API Secret`
- 有效的管理员邮箱

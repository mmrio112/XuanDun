# 玄盾 Microsoft 365 插件

这是一个用 Go 编写的连接器，用于同步和处理 `Office 365` 日志，并发送到 玄盾 处理服务器。

## 说明

- 通过 GRPC 客户端与处理服务器通信。
- 客户端通过 玄盾 工作目录中的 Unix socket 建立连接。
- 使用 `Office 365 API` 通过 OAuth2 获取日志，并订阅不同类型的数据，例如 `Audit.AzureActiveDirectory`、`Audit.Exchange`、`Audit.General`、`DLP.All`、`Audit.SharePoint`。

## 要求

需要有效的 O365 账号才能运行。

# 玄盾 Sophos Central 插件

这是一个用 Go 编写的连接器，用于同步和处理 `Sophos Central` 日志，并发送到 玄盾 处理服务器。

## 说明

- 通过 GRPC 客户端与处理引擎通信。
- 客户端通过 玄盾 工作目录中的 Unix socket 建立连接。
- 使用 Sophos Central API 访问 SIEM 数据。
- 使用 `ClientID` 和 `ClientSecret` 进行认证，`DataRegion` 用于指定日志端点。

## 要求

- `ClientID`
- `ClientSecret`

需要有效的 Sophos Central 账号才能运行。

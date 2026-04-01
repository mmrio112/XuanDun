# 玄盾 Azure 插件

这是一个用 Go 编写的连接器，用于从 `Azure Monitor / Log Analytics` 获取日志并发送到 玄盾 处理服务器。

## 说明

- 通过 GRPC 客户端与处理引擎通信。
- 客户端通过 玄盾 工作目录中的 Unix socket 建立连接。
- 使用 `Azure Go SDK` 访问 Log Analytics。
- `azidentity` 用于 Azure 认证，`azquery` 用于查询工作区。

## 要求

- `Tenant ID`
- `Client ID`
- `Client Secret`
- `Workspace ID`

## 注意

需要有效的 Azure 订阅才能运行。

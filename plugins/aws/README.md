# 玄盾 AWS 插件

这是一个用 Go 编写的连接器，用于从 `AWS CloudWatch` 获取日志并发送到 玄盾 处理服务器。

## 说明

- 通过 GRPC 客户端与处理服务器通信。
- 客户端通过 玄盾 工作目录中的 Unix socket 建立连接。
- 通过 `AWS Go SDK` 访问 CloudWatch Logs。

## 要求

- 需要有效的 AWS 账号和权限。


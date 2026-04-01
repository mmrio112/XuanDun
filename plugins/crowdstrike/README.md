# 玄盾 CrowdStrike 插件

这是一个用 Go 编写的连接器，用于接收 `CrowdStrike Falcon Event Streams` 的实时事件，并发送到 玄盾 处理服务器。

## 说明

- 通过 GRPC 客户端与处理服务器通信。
- 客户端通过 玄盾 工作目录中的 Unix socket 连接。
- 使用 `CrowdStrike GoFalcon SDK` 访问 Falcon Event Streams API。

## 配置

- `client_id`：CrowdStrike Falcon API 的 OAuth2 Client ID
- `client_secret`：CrowdStrike Falcon API 的 OAuth2 Client Secret
- `member_cid`：可选，适用于 MSSP 场景
- `cloud`：Falcon 云区域，例如 `us-1`、`us-2`、`eu-1`、`us-gov-1`

## 要求

需要有效的 CrowdStrike Falcon API 凭据，否则无法运行。

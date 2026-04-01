# 玄盾 Bitdefender 插件

这是一个用 Go 编写的连接器，用于接收 `Bitdefender GravityZone Cloud` 的日志并转发到 Syslog/玄盾 Syslog 服务。

## 说明

- 通过 POST 接收 GravityZone 事件推送服务发送的认证消息。
- 解析消息后转发到 玄盾 的 Syslog 服务器。

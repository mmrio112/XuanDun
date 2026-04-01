# 玄盾

玄盾 是面向安全运营的 SIEM/XDR 平台。本仓库包含前端控制台、后端 API、安装器、Agent、插件、过滤器和本地开发文档。

## 文档入口

- [项目总览](docs/PROJECT_OVERVIEW_ZH.md)
- [架构说明](docs/ARCHITECTURE_ZH.md)
- [本地开发手册](docs/LOCAL_DEV_RUNBOOK_ZH.md)
- [贡献指南](CONTRIBUTING.md)
- [安全策略](SECURITY.md)
- [行为准则](CODE_OF_CONDUCT.md)

## 目录概览

- `frontend/`：Angular 单页应用，开发端口 `4200`
- `backend/`：Java / Spring Boot 后端，开发端口 `4201`
- `installer/`：安装器与部署编排
- `agent/`、`agent-manager/`、`plugins/`、`filters/`、`utmstack-collector/`、`user-auditor/`、`web-pdf/`：采集、处理和辅助服务
- `docs/`：中文项目总览、架构说明和本地开发手册

## 本地开发

- 以 [本地开发手册](docs/LOCAL_DEV_RUNBOOK_ZH.md) 为准。
- 当前已验证的本地链路为：PostgreSQL `15432`、OpenSearch `19200`、前端 `4200`、后端 `4201`。
- 前端使用 `npm start`，后端使用 `spring-boot:run`，后端 wrapper 默认使用仓库根目录的 `.m2/repository`。

## 说明

- 本仓库后续以中文文档为准，英文文档已不再维护。
- 如果你要快速恢复上下文，先看 [项目总览](docs/PROJECT_OVERVIEW_ZH.md)，再看 [本地开发手册](docs/LOCAL_DEV_RUNBOOK_ZH.md)。

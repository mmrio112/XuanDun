# 玄盾 架构说明（中文）

快照日期：2026-04-01

## 一句话

玄盾 不是单纯的 Web 网站，而是一个“Web 控制台 + 后端 API + 数据采集/处理链路 + 安装器”的 SIEM / XDR 平台。

## 总体结构

```text
浏览器
  └─ 前端 Angular SPA (4200)
       └─ 后端 API / 网关 (4201)
            ├─ PostgreSQL (15432 / 5432)
            ├─ OpenSearch (宿主机 19200 / 容器 9200)
            ├─ gRPC Agent Manager (9000)
            └─ Event Processor (9002)

安装器 installer
  └─ 生成 compose / 初始化服务 / 部署整套平台

Agent / Collector
  └─ 采集主机与日志数据，送入平台处理链路
```

## 各模块职责

- `frontend/`：给用户看的 Web 控制台，负责登录、看板、告警、日志分析、规则、合规、漏洞和各类管理页面。
- `backend/`：平台核心 API，负责认证、业务逻辑、数据库读写、OpenSearch 查询、gRPC 调用、初始化与校验。
- `installer/`：安装与编排入口，负责生成 Docker stack、部署核心服务、初始化数据库、注册 updater。
- `agent/`：部署在主机上的采集代理，负责执行命令、抓取日志和系统数据。
- `agent-manager/`：Agent 控制平面，负责下发、管理和通信。
- `plugins/`：数据管道插件配置，定义各类处理器怎么串联。
- `filters/`：日志解析和过滤规则，决定不同日志源如何被解析成平台字段。
- `user-auditor/`：用户审计相关服务。
- `web-pdf/`：PDF 导出/生成服务。
- `utmstack-collector/`：采集器相关组件。

## 数据流

1. 用户先进入前端页面。
2. 前端通过 `4201` 调后端 API。
3. 后端读取 PostgreSQL 里的配置、用户、规则和业务数据。
4. 后端查询 OpenSearch 里的日志和索引数据。
5. Agent / Collector 把外部系统日志和主机数据送入平台。
6. Installer 负责把这一整套服务在本地或服务器上装起来。

## 本地开发时最关键的依赖

- PostgreSQL：`pg-proxy` -> `15432`，实际容器 `utmstack_postgres_ip`
- OpenSearch：`es-forwarder-19200` -> `19200`，实际容器 `utmstack_node1:9200`
- Registry：当前本地开发路径不再作为必需步骤
- 前端：`4200`
- 后端：`4201`
- 构建缓存：后端 wrapper 默认使用仓库根目录的 `.m2/repository`，前端生产构建使用 `npm run build`

## 你以后最该记住的点

- 这套产品的 Web 端只是入口，不是全部。
- 真正的核心在后端、数据库、搜索引擎和采集链路。
- 本地构建链已经从“手工传参”收口到仓库内默认配置，后端不用再手工传 `-Dmaven.repo.local`。
- 现在这份仓库的中文检索入口在：
  - [项目总览](PROJECT_OVERVIEW_ZH.md)
  - [本地运行手册](LOCAL_DEV_RUNBOOK_ZH.md)

# 玄盾 项目总览（中文）

快照日期：2026-04-01

## 这是什么

玄盾 是一个 SIEM / XDR 平台。这个仓库不是单一 Web 项目，而是一整套平台源码，包含后端 API、前端界面、安装器、Agent、Agent Manager、数据管道配置、过滤器和若干周边服务。

## 当前本地开发基线

- 仓库基线：`/home/miroy/dev/UTMStack`
- 本地开发入口：
  - 前端 `http://localhost:4200/`
  - 后端 `http://localhost:4201/`
- 核心依赖容器：
  - `pg-proxy`
  - `utmstack_postgres_ip`
  - `utmstack_node1`
  - `es-forwarder-19200`
- 本地路径不再把 `docker-jhipster-registry-1` 作为必需步骤；当前可用开发链路已验证为前端 `npm start` + 后端 `spring-boot:run`
- 构建口径已统一：后端 wrapper 默认使用仓库根目录的 `.m2/repository`，前端生产构建使用 `npm run build`

## 技术栈

- 后端：Java 17，Spring Boot，JHipster，Liquibase，PostgreSQL，OpenSearch，gRPC，JWT，SAML，TFA
- 前端：Angular 7，TypeScript 3.2，Webpack，Node 12
- 安装器：Go，负责生成 `compose.yml`、部署 Docker stack、初始化整套平台
- 采集与控制：`agent/`、`agent-manager/`
- 数据流配置：`plugins/`、`filters/`
- 周边服务：`user-auditor/`、`web-pdf/`、`utmstack-collector/`

## 目录地图

- `backend/`：主后端 API 和业务逻辑，包结构包括 `web`、`service`、`domain`、`repository`、`security`、`config`、`checks`、`validation`、`aop` 等。
- `frontend/`：Angular SPA，业务模块覆盖 `account`、`active-directory`、`admin`、`app-management`、`app-module`、`assets-discover`、`automation-variables`、`compliance`、`dashboard`、`data-management`、`filebrowser`、`graphic-builder`、`incident`、`incident-response`、`license`、`log-analyzer`、`logstash`、`report`、`rule-management`、`scanner`、`threatwind`、`vulnerability-scanner` 等。
- `installer/`：Go 写的安装器/编排器，负责生成 Docker stack、初始化服务、注册 updater。
- `agent/`：终端/主机 Agent，用于执行命令、采集日志、上报数据。
- `agent-manager/`：Agent 控制平面，提供管理和 gRPC 通道。
- `user-auditor/`：用户审计相关服务。
- `web-pdf/`：PDF 生成服务。
- `utmstack-collector/`：采集器相关项目。
- `plugins/`：管道插件配置和文档。
- `filters/`：日志解析和过滤规则。
- `shared/`：共享资源。
- `etc/`、`image/`：安装、镜像和辅助资源。

## 关键入口文件

- [README.md](../README.md)
- [backend/pom.xml](../backend/pom.xml)
- [backend/src/main/resources/config/application-dev.yml](../backend/src/main/resources/config/application-dev.yml)
- [backend/proxy.conf.json](../backend/proxy.conf.json)
- [backend/src/main/docker/](../backend/src/main/docker)
- [frontend/package.json](../frontend/package.json)
- [frontend/angular.json](../frontend/angular.json)
- [frontend/src/environments/environment.ts](../frontend/src/environments/environment.ts)
- [installer/main.go](../installer/main.go)
- [installer/install.go](../installer/install.go)
- [installer/setup/apply.go](../installer/setup/apply.go)
- [installer/docker/compose.go](../installer/docker/compose.go)

## 数据流和端口

- 浏览器 -> 前端 `4200`
- 前端 -> 后端 `4201`
- 后端 -> PostgreSQL `15432`
- 后端 -> OpenSearch `19200`（宿主机转发到容器 `9200`）
- 后端还会用到 `GRPC_AGENT_MANAGER_PORT=9000` 和 `EVENT_PROCESSOR_PORT=9002`
- JHipster Registry 当前不再作为本地必需步骤

## 当前已知状态

- 本地 admin 登录可用，账号是 `admin`，密码是 `utmstack`
- 没有注册流程
- `/management/health` 需要 JWT
- `IndexPolicyService.init()` 的 snapshot repository 警告是非阻塞的
- 本地代理环境下，访问 localhost 时最好加 `curl --noproxy '*'`
- 当前本地路径已验证可直接使用 Angular 开发服务 `npm start`，不需要静态兜底
- 当前本地构建链以仓库根目录的 `.m2/repository` 和 `frontend/package.json` 里的 `npm run build` 为准，不要再回到手工传参模式

## 快速检索

- 后端 REST 接口：`rg -n "@RestController|@RequestMapping" backend/src/main/java/com/park/utmstack/web`
- 后端认证/安全：`rg -n "JWT|SAML|TFA|api_key" backend/src/main/java/com/park/utmstack/security backend/src/main/java/com/park/utmstack/config`
- 前端路由和模块：`rg -n "RouterModule|routes:" frontend/src/app`
- 安装器和部署：`rg -n "docker stack deploy|compose.yml|Install\\(" installer`
- 插件和过滤器：`rg -n "plugin|filter" plugins filters`

## 你以后开新对话时最重要的记忆点

- 这是 玄盾，一个 SIEM/XDR 平台，不是单纯的前后端 demo。
- 当前可用的本地开发路径已经是 WSL 版，基线在 `/home/miroy/dev/UTMStack`。
- 真正的开发端口是 `4200` 和 `4201`，不是 `8080`。
- 只要记住前端、后端、PostgreSQL、OpenSearch 这条链路，基本就能快速恢复上下文。
- 更完整的系统关系图见 [架构说明](ARCHITECTURE_ZH.md)。

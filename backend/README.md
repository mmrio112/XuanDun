# 玄盾 后端

后端服务基于 Java 17、Spring Boot 和 JHipster，默认开发端口为 `4201`。
它负责认证、数据库读写、OpenSearch 查询、gRPC 通信、初始化检查和业务 API。

## 本地开发

- 依赖 PostgreSQL、OpenSearch 以及本地环境变量，详细步骤见 [本地开发手册](../docs/LOCAL_DEV_RUNBOOK_ZH.md)
- 开发启动命令（默认使用仓库根目录的 `.m2/repository` 作为 Maven 本地仓库；如需覆盖可设置 `MAVEN_REPO_LOCAL`）：

```bash
./mvnw clean spring-boot:run
```

## 生产构建

```bash
./mvnw -Pprod clean package
```

打包完成后，后端默认监听 `http://localhost:4201/`。

## 说明

- `/management/health` 需要 JWT。
- `IndexPolicyService.init()` 的 snapshot repository 警告是非阻塞的。
- 详细的环境变量、代理和端口说明请以本仓库中文文档为准。

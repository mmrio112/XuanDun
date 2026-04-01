# 玄盾 GitHub Actions 工作流说明

本文件仅保留仓库内 CI/CD 工作流的中文总览，便于快速定位自动化发布逻辑。

## 工作流概览

- `installer-release.yml`：在创建 GitHub Release 时自动构建并发布安装器。
- `v10-deployment-pipeline.yml`：负责 v10 分支、发布候选和生产构建。
- `v11-deployment-pipeline.yml`：负责 v11 分支、预发布和环境发布。

## 主要用途

- 自动构建各个微服务、Agent、Collector 和安装器。
- 根据分支、标签或预发布事件决定部署环境。
- 将构建产物发布到对应环境或 GitHub Release。

## 配置说明

- 具体的 secrets、variables 和环境映射以对应 workflow 文件为准。
- 该文档只保留总体说明，避免与 workflow 文件重复。

### 密钥

| 名称 | 使用范围 | 说明 |
| --- | --- | --- |
| `API_SECRET` | 全部 | 用于团队成员校验的 GitHub API Token |
| `AGENT_SECRET_PREFIX` | v10, v11 | Agent 加密密钥前缀 |
| `SIGN_CERT` | v10, v11 | 代码签名证书路径（变量） |
| `SIGN_KEY` | v10, v11 | 代码签名密钥 |
| `SIGN_CONTAINER` | v10, v11 | 代码签名容器名 |
| `CM_SERVICE_ACCOUNT_PROD` | v11 | Customer Manager 服务账号凭据（prod/rc），JSON 格式 `{"id": "...", "key": "..."}` |
| `CM_SERVICE_ACCOUNT_DEV` | v11 | Customer Manager 服务账号凭据（dev），JSON 格式 `{"id": "...", "key": "..."}` |
| `CM_ENCRYPT_SALT` | installer | 安装器加密盐值 |
| `CM_SIGN_PUBLIC_KEY` | installer | 安装器校验公钥 |
| `OPENAI_API_KEY` | v11 | 生成 changelog 所用的 OpenAI API Key |
| `GITHUB_TOKEN` | 全部 | GitHub Actions 自动提供 |

### 变量

| 变量名 | 使用范围 | 说明 | 格式 |
| --- | --- | --- | --- |
| `SCHEDULE_INSTANCES_PROD` | v11 | prod/rc 调度实例 ID | 逗号分隔的 UUID |
| `SCHEDULE_INSTANCES_DEV` | v11 | dev 调度实例 ID | 逗号分隔的 UUID |
| `TW_EVENT_PROCESSOR_VERSION_PROD` | v11 | ThreatWinds Event Processor 生产版本 | 语义化版本号，例如 `1.0.0` |
| `TW_EVENT_PROCESSOR_VERSION_DEV` | v11 | ThreatWinds Event Processor 开发版本 | 语义化版本号，例如 `1.0.0-beta` |

示例：

```text
SCHEDULE_INSTANCES_PROD=uuid1,uuid2,uuid3
SCHEDULE_INSTANCES_DEV=uuid-dev1
TW_EVENT_PROCESSOR_VERSION_PROD=1.0.0
TW_EVENT_PROCESSOR_VERSION_DEV=1.0.0-beta
```

## 部署方式

### V10 发布

**开发环境：**

```bash
git checkout release/v10.x.x
git push origin release/v10.x.x
# 自动部署到 v10-dev
```

**RC 环境：**

```bash
git checkout v10
git merge release/v10.x.x
git push origin v10
# 自动部署到 v10-rc
```

**正式发布：**

```bash
git tag v10.5.0
git push origin v10.5.0
# 构建正式发布产物
```

### V11 发布

**开发环境：**

```bash
git checkout release/v11.2.1
# 完成修改
git add .
git commit -m "本次修改"
git push origin release/v11.2.1
# 自动构建并部署到 dev
# 版本会自动递增，例如 v11.2.1-dev.1、v11.2.1-dev.2
```

**RC 发布：**

1. 打开 GitHub Releases。
2. 点击 `Draft a new release`。
3. 创建新标签，例如 `v11.2.1`。
4. 勾选 `Set as a pre-release`（设为预发布）。
5. 点击 `Publish release`（发布版本）。
6. 流水线会自动完成：
   - 构建所有微服务。
   - 生成 AI 驱动的 changelog。
   - 构建并上传安装器。
   - 发布版本到 CM。
   - 安排 RC 实例更新。

## 可复用工作流

主流水线会调用以下可复用工作流：

- `reusable-basic.yml`：基础 Docker 构建。
- `reusable-golang.yml`：Golang 微服务构建。
- `reusable-java.yml`：Java 微服务构建。
- `reusable-node.yml`：Node.js / 前端构建。

## 运行说明

- 所有 Docker 镜像仍推送到 `ghcr.io/utmstack/utmstack/*`。
- Agent 签名需要 `utmstack-signer` runner。
- 构建产物（Agent、Collector）保留 1 天。
- 部署失败会直接停止流水线并报告错误。
- 开发版版本号格式为 `v11.x.x-dev.N`，会自动递增。
- RC 版本直接使用预发布标签，例如 `v11.2.1`。

## 排障

**权限被拒绝：**

- 确认自己属于所需团队。
- 对于 v11，必须在 `integration-developers` 或 `core-developers` 团队中。

**构建失败：**

- 检查所需 secrets 是否都已配置。
- 确认 runner 可用，尤其是 Agent 构建需要的 `utmstack-signer`。
- 查看构建日志中的具体错误。

**版本没有递增：**

- 检查 CM API 是否可访问。
- 确认 `CM_SERVICE_ACCOUNT_DEV` 或 `CM_SERVICE_ACCOUNT_PROD` 配置正确。
- 确认分支名称符合 `release/v11.x.x` 规范。

**没有生成 changelog：**

- 确认 `OPENAI_API_KEY` 已配置。
- 该能力仅对 RC 发布（pre-release）生效。

如有问题，请联系 DevOps 团队。

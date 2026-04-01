# 本地开发手册（WSL）

更新时间：2026-04-01

本文记录当前这份 WSL 副本的可用本地启动方式。

## 基线

- 以 `/home/miroy/dev/UTMStack` 为准，不要再用旧的 Windows 副本路径判断运行结果。
- 环境：Ubuntu 22.04.5 WSL2、Docker Desktop 已开启 WSL 集成、Java 17.0.18、Node 12.22.12、npm 6.14.16、Git 2.34.1。
- 当前核心服务和端口：
  - `pg-proxy` -> `15432`
  - `utmstack_postgres_ip` -> `5432`
  - `utmstack_node1` -> 内部 `9200`
  - `es-forwarder-19200` -> 宿主机 `19200`，转发到 `utmstack_node1:9200`
  - 前端开发服务 -> `4200`
  - 后端开发服务 -> `4201`

## 重新启动

先起底层容器，并按当前容器 IP 重建代理：

```bash
docker start utmstack_postgres_ip utmstack_node1
db_ip=$(docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' utmstack_postgres_ip)
node1_ip=$(docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' utmstack_node1)
docker rm -f pg-proxy es-forwarder-19200 >/dev/null 2>&1 || true
docker run -d --name pg-proxy --restart unless-stopped --network bridge -p 15432:5432 -e TARGET_IP="$db_ip" alpine sh -lc 'apk add --no-cache socat >/dev/null && exec socat TCP-LISTEN:5432,fork,reuseaddr TCP:${TARGET_IP}:5432'
docker run -d --name es-forwarder-19200 --restart unless-stopped --network bridge -p 19200:19200 -e TARGET_IP="$node1_ip" alpine sh -lc 'apk add --no-cache socat >/dev/null && exec socat TCP-LISTEN:19200,fork,reuseaddr TCP:${TARGET_IP}:9200'
```

启动后端：

```bash
cd /home/miroy/dev/UTMStack/backend
export DB_HOST=localhost DB_PORT=15432 DB_NAME=utmstack DB_USER=postgres DB_PASS=utmstack ELASTICSEARCH_HOST=localhost ELASTICSEARCH_PORT=19200 GRPC_AGENT_MANAGER_HOST=localhost GRPC_AGENT_MANAGER_PORT=9000 INTERNAL_KEY=utmstack-local-development-key-20260324 ENCRYPTION_KEY=utmstack-local-development-key-20260324 SERVER_NAME=utmstack-local EVENT_PROCESSOR_HOST=localhost EVENT_PROCESSOR_PORT=9002 APP_TFA_ENABLED=false
./mvnw clean spring-boot:run
```

启动前端：

```bash
cd /home/miroy/dev/UTMStack/frontend
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm use 12.22.12 >/dev/null
npm start
```

注意：
- 前端开发模式请直接使用 `npm start`，不要改成静态 `serve` 作为日常开发方式。
- 如果 `utmstack_postgres_ip` 或 `utmstack_node1` 被重建，`pg-proxy` 和 `es-forwarder-19200` 也要按上面的命令重新生成。
- 后端 wrapper 默认把 Maven 本地仓库放在仓库根目录的 `.m2/repository`，不要再手工传 `-Dmaven.repo.local`；如需自定义，设置 `MAVEN_REPO_LOCAL`。

## 环境收口

如果你要把这套环境恢复到干净状态，按下面顺序做一次即可：

1. 停掉开发进程和代理容器。

```bash
pkill -f 'ng serve --host 0.0.0.0' || true
pkill -f 'spring-boot:run' || true
docker rm -f pg-proxy es-forwarder-19200 >/dev/null 2>&1 || true
docker stop utmstack_postgres_ip utmstack_node1 >/dev/null 2>&1 || true
```

2. 统一修正旧 Maven 缓存属主并清掉半截下载。

```bash
sudo chown -R "$USER:$USER" ~/.m2/repository
find ~/.m2/repository \( -name '*.part' -o -name '*.part.lock' -o -name '*.lastUpdated' \) -delete
```

3. 清掉仓库内的构建缓存，避免 root 产物回流。

```bash
rm -rf /home/miroy/dev/UTMStack/.m2
rm -rf /home/miroy/dev/UTMStack/frontend/dist
```

4. 重新启动时只用默认口径。

```bash
cd /home/miroy/dev/UTMStack/backend
./mvnw clean spring-boot:run

cd /home/miroy/dev/UTMStack/frontend
npm start
```

5. 如果你需要额外的自定义仓库位置，只通过 `MAVEN_REPO_LOCAL` 覆盖，不要再在命令行手工拼 `-Dmaven.repo.local`。

## 快速验证

- 前端：`http://localhost:4200/`
- 后端：`http://localhost:4201/`
- OpenSearch：`http://localhost:19200/`
- 健康探针：`curl --noproxy '*' -s http://localhost:4201/api/ping`
- 版本接口：`curl --noproxy '*' -s http://localhost:4201/api/info/version`
- 登录账号：`admin / utmstack`

## 已知事项

- `/management/health` 需要 JWT。
- `IndexPolicyService.init()` 里关于 `path.repo` 的 snapshot repository warning 是非阻塞的。
- 本机如果有代理环境变量，检查 localhost 时加 `--noproxy '*'`。
- 这里不再把 `docker-jhipster-registry-1` 作为本地必需步骤，它当前需要额外的 JWT secret 才能完整启动。
- 这里没有注册流程，直接使用现有的 admin 账号。
- 如果你重建了容器或数据库，本地 admin 密码可能需要重新同步。

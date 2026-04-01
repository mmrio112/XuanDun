# 玄盾 前端

前端是基于 Angular 7 的单页应用，默认开发端口为 `4200`。
它负责登录、看板、告警、合规、规则、日志分析和各类管理页面。

## 本地开发

```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm use 12.22.12 >/dev/null
npm start
```

`npm start` 会启动 `ng serve --host 0.0.0.0`，并通过 `backend/proxy.conf.json` 代理到后端 `http://localhost:4201/`。

## 本地构建

```bash
npm run build
```

生产构建脚本已内置 4G 堆内存，避免 Angular 7 默认内存上限不足。

## 说明

- 真正的开发模式请直接使用 `npm start`
- 生产构建请直接使用 `npm run build`
- 本地联调和端口信息见 [本地开发手册](../docs/LOCAL_DEV_RUNBOOK_ZH.md)

# 玄盾 配置插件

这是一个轻量服务，用于把 PostgreSQL 中的检测内容同步到 ThreatWinds SDK 的本地工作目录。
它会定时检查数据库变化，并在发现更新后重写相关 YAML 文件，供关联和管道层使用。

## 功能

- 使用 `com.utmstack` 配置连接 PostgreSQL。
- 检测以下表的更新时间变化：
  - `utm_tenant_config`
  - `utm_correlation_rules`
  - `utm_logstash_filter`
  - `utm_regex_pattern`
- 输出以下文件到 `plugins.WorkDir`：
  - `pipeline/tenants.yaml`
  - `pipeline/patterns.yaml`
  - `pipeline/filters/<id>.yaml`
  - `rules/utmstack/<id>.yaml`
- 删除数据库中已不存在的对应文件。
- 使用进程锁，确保同一时间只有一个写入者。

## 配置

该插件使用 ThreatWinds Go SDK 提供的配置，主要分为两组：

### 数据库配置：`com.utmstack`

```yaml
com:
  utmstack:
    postgresql:
      server: 127.0.0.1
      port: 5432
      database: utmstack
      user: utmstack
      password: change_me
```

### 运行参数：`plugin_com.utmstack.config`

```yaml
plugin_com:
  utmstack:
    config:
      env:
        mode: prod  # 设为 "playground" 可禁用循环
```

## 数据库约定

- `utm_logstash_filter.is_active = true` 的记录会被导出为 `<id>.yaml`。
- `utm_correlation_rules.rule_active = true` 的记录会被导出为 `<id>.yaml`。
- 规则的数据类型来自 `utm_group_rules_data_type` 和 `utm_data_types`。
- `utm_tenant_config` 会导出为 `pipeline/tenants.yaml`。
- `utm_regex_pattern` 会导出为 `pipeline/patterns.yaml`。

## 构建

```bash
go build -o utmstack-config-plugin .
```

## 运行

```bash
./utmstack-config-plugin
```

运行行为：

- 启动时连接 PostgreSQL 并检查变更。
- 有变化时，重新生成 `plugins.WorkDir` 下的文件。
- 默认每 30 秒轮询一次。

## 输出目录

```text
./pipeline/
  tenants.yaml
  patterns.yaml
  /filters/
    <filter-id>.yaml
./rules/
  /utmstack/
    <rule-id>.yaml
```

## 排障

- 确认 `com.utmstack` 的数据库配置正确且可访问。
- 确认进程对 `plugins.WorkDir` 有写权限。
- 确认模式不是 `playground`。
- 查看 `catcher` 输出的错误日志。

# DSH 接入指南

[DSH](https://github.com/fufu223/fufu-atelier) 通过通用 Skill 目录与 `cordis.patch.yml` 加载外部工作流与 MCP 工具。

## 1. 安装 `fufu-atelier` Skill

在仓库根目录执行：

```bash
node scripts/install.mjs --target=dsh
```

脚本会将 `skills/fufu-atelier/` 安装到 `~/.agents/skills/fufu-atelier/`，DSH 会话的 `skill-filesystem` 会自动发现该 Skill。

## 2. 启用 StyleKit MCP（可选但强烈推荐）

将本目录下的 [`cordis.patch.yml`](cordis.patch.yml) 中的 `stylekit-mcp` 节点合并到你的 `~/.dsh/profiles/desktop/cordis.patch.yml`（或按 DSH 本地 bundle 方式引入），即可在对话中直接调用 StyleKit 的 `stylekit_search_styles`、`stylekit_get_style` 与 `stylekit_lint_code` 工具。

> 注意：请勿直接覆盖原有 `cordis.patch.yml`，建议手动将 `- id: stylekit-mcp` 块追加到对应 `insert` 列表下并重启 DSH 会话。

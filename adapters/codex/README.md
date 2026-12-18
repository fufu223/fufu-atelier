# Codex 接入指南

## 1. 安装 `fufu-atelier` Skill

在仓库根目录执行：

```bash
node scripts/install.mjs --target=codex
```

脚本会将 `skills/fufu-atelier/` 同步安装到 `~/.codex/skills/fufu-atelier/`（同时也可执行 `--target=all` 覆盖 `~/.agents/skills/`）。

## 2. 启用 StyleKit MCP

打开 `~/.codex/config.toml`，将 [`config.mcp.toml`](config.mcp.toml) 中的片段追加到 `[mcp_servers]` 配置区：

```toml
[mcp_servers.stylekit]
command = "npx"
args = ["-y", "stylekit-mcp@latest"]
```

保存后新开一个 Codex 会话即可生效。如果本机已安装 Node 22+，也可按 `skills/fufu-atelier/references/resources.md` 的说明额外接入 `awwwards-mcp`。

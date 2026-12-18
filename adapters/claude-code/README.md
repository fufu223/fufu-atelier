# Claude Code / Cursor 接入指南

## 1. 安装 Skill

方式 A（仓库内置安装脚本）：

```bash
node scripts/install.mjs --target=claude
```

方式 B（`skills` CLI）：

```bash
npx skills@latest add https://github.com/fufu223/fufu-atelier/tree/main/skills/fufu-atelier
```

## 2. 接入 MCP

将本目录下的 [`.mcp.json`](.mcp.json) 合并到项目根目录 `.mcp.json`（Claude Code）或 `~/.cursor/mcp.json`（Cursor），或直接运行：

```bash
claude mcp add --transport http stylekit https://www.stylekit.top/mcp
```

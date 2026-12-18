# Antigravity 接入指南

## 1. 安装 `fufu-atelier` Skill

在仓库根目录执行：

```bash
node scripts/install.mjs --target=antigravity
```

Skill 会同步至 `~/.agents/skills/fufu-atelier/`。

## 2. 接入 StyleKit 远程 MCP（免本地安装）

将 [`mcp_config.json`](mcp_config.json) 中的 `"stylekit"` 条目合并到 `~/.gemini/config/mcp_config.json` 的 `mcpServers` 对象下，然后**重启 Antigravity** 即可在对话中直接调用 StyleKit MCP 工具。

> 提示：若 Antigravity 当前环境未启用 `chrome-devtools` MCP，工作流会自动回退到 `scripts/cdp-screenshot.ps1` 完成桌面与移动端真机渲染检查。

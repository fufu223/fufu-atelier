# 贡献指南（Contributing）

欢迎向 **Fufu Atelier（阿福画室）** 提交新风格基准示例、反噪点检查项改进或客户端适配器增强。

## 目录规范

- `skills/fufu-atelier/`：核心 Skill 指令与参考模板（保持纯 UTF-8 编码）
- `adapters/`：各 AI 编程客户端的 MCP 与 Skill 接入适配（`dsh`、`codex`、`antigravity`、`claude-code`）
- `examples/`：不同风格的完整单文件基准实例与双端展示截图
- `scripts/`：零依赖安装器、仓库自检器与无头 Chrome CDP 截图工具

## 提交前必检事项

1. **禁止出现本机路径与隐私信息**：不要写入个人用户目录绝对路径、API Token 或内部地址。
2. **新增资源需核实协议**：在 `skills/fufu-atelier/references/resources.md` 与 `docs/resource-audit.md` 中明确标注许可证（如发现非纯 OSI 开源条款如 Commons Clause，必须标注商用风险）。
3. **新增基准示例需配双端截图**：所有 `examples/` 下的新增示例须同时在 `1440px` 桌面端与 `390px` 移动端通过 `scrollWidth <= clientWidth` 检查。
4. **运行完整校验**：

```bash
npm run verify
```

确认输出 `ALL CHECKS PASSED` 后再提交 Pull Request。

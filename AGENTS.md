# Repository Agent Guidelines

维护或扩展 `fufu-atelier` 仓库时，所有 Coding Agent 须遵守以下约定：

1. **Skill 唯一真源**：核心工作流维护在 `skills/fufu-atelier/`。修改后可运行 `node scripts/install.mjs --target=all` 同步到本机各客户端目录，不要只改本地 `~/.agents/skills/` 而忘记回写仓库。
2. **严禁硬编码本地路径**：文档、脚本、适配器与示例中不得出现个人用户目录绝对路径或会话 ID。跨端脚本必须使用 `os.homedir()` 或相对路径。
3. **修改后必跑校验**：每次修改 Markdown、JSON、HTML 或脚本后，必须执行 `node scripts/verify.mjs` 并确保返回退出码 `0`。
4. **反噪点底线同步**：若在 `SKILL.md` 新增规则或资源，须同步检查 `references/resources.md`、`references/qa-checklist.md` 与各端 `adapters/` 的一致性。

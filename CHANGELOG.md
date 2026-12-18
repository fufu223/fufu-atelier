# 更新日志（Changelog）

## [1.1.0] - 2026-12-18

### 新增与优化
- 新增 **旧页面翻新动态分档与权重体系（`L1 / L2 / L3`）**：针对明确要求“当前版本简单修复/不动布局”自动走 `L1` 轻修复，常规翻新默认走 `L2` 结构重构。
- 新增 `L2/L3` **4 条防退化为原地换肤硬规则**：显式覆盖上游保守结构复用指令、编码前输出《旧版结构诊断》、导航/首屏/交互/去卡片化 4 选 3 结构硬门槛、以及灰度线框验收红线。
- 同步更新 `references/qa-checklist.md` 第 6 节翻新专项检查与 `references/DESIGN.template.md` 任务模式字段。

## [1.0.0] - 2026-12-18

### 新增
- 发布 **Fufu Atelier（`fufu-atelier`）** 通用前端设计 Agent Skill（10 步标准工作流、产品路由表、反噪点 7 条硬规则、`DESIGN.md` 契约模板、双端 QA 检查清单）。
- 完成 20 个开源前端设计资源的核实与分级筛选，沉淀为 [资源核实报告](docs/resource-audit.md) 与 Skill 参考清单。
- 提供 **DSH、Codex、Antigravity、Claude Code / Cursor** 四端配置适配器与一键安装脚本 `scripts/install.mjs`。
- 提供零依赖仓库自检脚本 `scripts/verify.mjs` 与无头 Chrome CDP 真机双端截图脚本 `scripts/cdp-screenshot.ps1`。
- 内置 3 类风格差异鲜明的实测基准页面（`admin` 管理后台、`game` 游戏官网、`anime` 动漫专题）及双端展示截图。

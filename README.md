# Fufu Atelier

![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Skill Standard](https://img.shields.io/badge/Agent_Skill-fufu--atelier-6366f1?style=flat-square)
![Clients](https://img.shields.io/badge/Clients-DSH_%7C_Codex_%7C_Antigravity_%7C_Claude_Code-0ea5e9?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.1.0-f59e0b?style=flat-square)

**简体中文** · [English](README.en.md)

**Fufu Atelier** 是一套面向 AI Coding Agent 的跨平台、多风格前端设计工作流（Agent Skill + 多端 MCP 适配 + 双端浏览器质检）。它用「**选定风格 → 锁定 `DESIGN.md` 契约 → 调用已核实开源资源 → 双端真实渲染验收**」的闭环，取代“凭记忆盲写”的陈旧后台模板，同时支持管理后台、开发者工具、游戏官网、动漫专题与创意品牌站。

---

## 核心解决什么问题？

1. **告别陈旧模板感**：默认 AI 往往只生成“深蓝侧栏 + 白底圆角卡 + 蓝色按钮”。本工作流对接 **StyleKit（154 套风格）** 与真实站点参考，一键切换现代极简、赛博朋克、吉卜力手绘、杂志排版等设计语言。
2. **消除失真与视觉噪点**：内置 **7 条反噪点硬规则**，禁止 emoji 充当正式图标、禁止 CSS 硬画复杂插画、限制特效叠加并强制图片保留原始比例。
3. **跨页面组件高度一致**：先在项目根目录写定 `DESIGN.md`（色值、字阶、圆角、阴影、禁用项），后续所有组件严格对齐契约。
4. **真机双端渲染验图**：支持客户端内置浏览器 MCP，也自带无头 Chrome CDP 脚本在 `1440px` 桌面端与 `390px` 移动端实测 `scrollWidth <= clientWidth` 并截屏复检。
5. **一处编写，多端共用**：开箱兼容 **DSH、Codex、Antigravity、Claude Code、Cursor**。

---

## 工作流闭环

```mermaid
flowchart LR
  A["1-2. 识别产品与归类<br/>(应用型 / 内容型 / 创意型)"] --> B["3-4. 选定唯一主风格与真实案例<br/>(StyleKit / Awwwards)"]
  B --> C["5. 写入 DESIGN.md 锁定 Token"]
  C --> D["6. 选定 1 套组件库与图标库<br/>(TDesign / shadcn / Naive UI / Lucide)"]
  D --> E["7. 生成页面与真实交互"]
  E --> F["8-9. 1440px & 390px 双端渲染截图<br/>(浏览器 MCP 或 CDP 脚本)"]
  F -->|不通过| E
  F -->|通过| G["10. 验收交付"]
```

---

## 旧页面翻新分档（L1 / L2 / L3）

翻新已有前端页面时，AI 很容易出于“最小 Diff 惯性”只改配色圆角而保留陈旧骨架，退化成**原地换肤（Re-skinning）**。`fufu-atelier` 采用**动态判档（不写死）**：

| 档位 | 触发语义 | 权重分配（架构 / 交互 / Token / 细节） | 行为准则 |
|---|---|---|---|
| **`L1 · Re-skin / Light Fix`** | 用户明确要求“当前版本简单修复、别动布局、只换配色/暗黑、修错位或噪点”，或显式指定 `L1` | `10% / 30% / 60%`（Token 主导） | **自动走 L1**：保留原 DOM 骨架，仅做样式与视觉质量修复 |
| **`L2 · Redesign`**（翻新默认） | 用户要求“翻新旧页面、改版、重构 UI”，未限制保留原版式 | **`45% / 25% / 20% / 10%`** | 忽略上游“复用原 DOM 结构”提示；先出 3 条病灶诊断；导航/首屏/交互/去卡片化至少重构 3 项，并通过灰度线框对比验收 |
| **`L3 · Re-architect`** | 用户要求“重做流程、合并拆分页、推倒重塑”或指定 `L3` | `50% / 30% / 15% / 5%` | 允许重组页面菜单层级、业务路径与交互形态 |

> 判定档位后默认直接执行（不在编码前额外卡轮次确认），并在回复开头明示当前档位以便随时切换。

---

## 三类风格基准成品展示

仓库 `examples/` 目录内置 3 套经过完整 10 步闭环实测的单文件原型（含各自 `DESIGN.md` 与双端截图）：

| 基准项目 | 归类与 StyleKit 风格 | 桌面端（`1440px`） | 移动端（`390px`） |
|---|---|---|---|
| **PulseDiff 配置比对后台**<br/>[`examples/admin/`](examples/admin/index.html) | 应用型 · `linear-style` | ![admin-desktop](examples/showcase/admin-desktop.png) | ![admin-mobile](examples/showcase/admin-mobile.png) |
| **ZERO://PROTOCOL 游戏官网**<br/>[`examples/game/`](examples/game/index.html) | 沉浸创意型 · `cyberpunk-neon` | ![game-desktop](examples/showcase/game-desktop.png) | ![game-mobile](examples/showcase/game-mobile.png) |
| **《风寄站台》动漫专题站**<br/>[`examples/anime/`](examples/anime/index.html) | 内容/创意型 · `ghibli-style` | ![anime-desktop](examples/showcase/anime-desktop.png) | ![anime-mobile](examples/showcase/anime-mobile.png) |

---

## 快速开始

### 1. 一键安装 `fufu-atelier` Skill（零依赖）

需要 Node.js `>= 18`。克隆仓库后在根目录运行：

```bash
git clone https://github.com/fufu223/fufu-atelier.git
cd fufu-atelier

# 一键安装到所有支持的本机 Skill 目录（~/.agents/skills、~/.codex/skills、~/.claude/skills）
node scripts/install.mjs --target=all
```

也可按客户端单独安装：`--target=dsh`、`--target=codex`、`--target=antigravity`、`--target=claude`，或使用通用 Skills CLI：

```bash
npx skills@latest add https://github.com/fufu223/fufu-atelier/tree/main/skills/fufu-atelier
```

### 2. 各客户端接入 StyleKit MCP（强烈推荐）

Skill 单独即可运作（支持回退到 StyleKit 公开 HTTP 接口），接入 StyleKit MCP 后可在对话内直接检索风格与执行 `stylekit_lint_code` 静态校验：

| 客户端 | Skill 安装目录 | MCP 配置模板 | 接入说明 |
|---|---|---|---|
| **DSH** | `~/.agents/skills/fufu-atelier` | [`adapters/dsh/cordis.patch.yml`](adapters/dsh/cordis.patch.yml) | [DSH 接入指南](adapters/dsh/README.md) |
| **Codex** | `~/.codex/skills/fufu-atelier` | [`adapters/codex/config.mcp.toml`](adapters/codex/config.mcp.toml) | [Codex 接入指南](adapters/codex/README.md) |
| **Antigravity** | `~/.agents/skills/fufu-atelier` | [`adapters/antigravity/mcp_config.json`](adapters/antigravity/mcp_config.json) | [Antigravity 接入指南](adapters/antigravity/README.md) |
| **Claude Code / Cursor** | `~/.claude/skills/fufu-atelier` | [`adapters/claude-code/.mcp.json`](adapters/claude-code/.mcp.json) | [Claude Code 接入指南](adapters/claude-code/README.md) |

### 3. 仓库完整性校验与无头 Chrome 截图

```bash
# 校验 Skill frontmatter、UTF-8 编码、JSON 适配器与资源完整性
npm run verify
```

当客户端未启用内置浏览器 MCP 时，可在 Windows 下使用内置的 CDP 截图脚本（规避桌面 Chromium 最小窗口宽度 `500px` 限制，精准测定 `390px` 移动端溢出）：

```powershell
pwsh -File scripts/cdp-screenshot.ps1 -Url "file:///D:/path/to/index.html" -OutPath "desktop.png" -Width 1440 -Height 900
pwsh -File scripts/cdp-screenshot.ps1 -Url "file:///D:/path/to/index.html" -OutPath "mobile.png" -Width 390 -Height 844 -Mobile
```

---

## 反噪点 7 条硬规则摘要

1. 禁止用 emoji 代替正式图标，统一使用 **Lucide** 或 **Iconify** 矢量 SVG。
2. 禁止用 CSS / SVG 硬画复杂插画、角色或背景纹理，必须用真实素材或标准比例占位容器。
3. 每页最多使用 **1 种**装饰特效（渐变 / 玻璃拟态 / 霓虹描边 / 滚动视差），禁止多层堆叠。
4. 所有媒体容器必须设置明确宽高比（`aspect-*`）与 `object-cover` / `object-contain`。
5. 整站最多 2 种字体（代码/HUD 场景可加 1 种等宽字体），严格遵循字阶。
6. 单个项目只锁定 1 套基础组件库外观（如 TDesign / shadcn/ui / Naive UI），禁止跨库拼接。
7. 禁止把按钮文字、导航栏或数据标签烘焙进 AI 生图产物中。

---

## 仓库结构

```text
fufu-atelier/
├── skills/fufu-atelier/         # 通用 Skill 主体（SKILL.md + DESIGN 模板 + QA 清单 + 资源表）
├── adapters/                    # 多客户端适配器（DSH / Codex / Antigravity / Claude Code）
├── examples/                    # 3 类实测基准页面（admin / game / anime）与双端 showcase 截图
├── scripts/                     # install.mjs 安装器、verify.mjs 自检器、cdp-screenshot.ps1
├── docs/                        # 开源资源核实报告与基准测试报告
├── CONTRIBUTING.md
├── CHANGELOG.md
└── LICENSE
```

## 文档索引

- [开源 UI 与 AI 设计资源核实报告（20 个仓库逐项核对）](docs/resource-audit.md)
- [三类风格基准测试报告](docs/benchmark-report.md)
- [贡献指南](CONTRIBUTING.md) · [更新日志](CHANGELOG.md)

## 致谢与开源协议

- 本项目自身代码、Skill 规范与文档采用 **MIT License** 开源（详见 [`LICENSE`](LICENSE)）。
- 上游设计生态致谢：[StyleKit](https://github.com/AnxForever/stylekit)（MIT）、[UI/UX Pro Max Skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（MIT Basic）、[Awwwards MCP](https://github.com/INSANE0777/Awwwards-mcp)（MIT）、[shadcn/ui](https://github.com/shadcn-ui/ui)（MIT）、[TDesign](https://github.com/Tencent/tdesign)（MIT）、[Naive UI](https://github.com/tusen-ai/naive-ui)（MIT）、[Lucide](https://github.com/lucide-icons/lucide)（ISC）。
- **合规提示**：清单中部分备选上游（如 `React Bits` 采用 `MIT + Commons Clause v1.0`）包含商用附加条款，在商业项目中引用第三方组件源码前请自行核对上游许可证。

# 开源 UI 与 AI 设计资源核实报告

> 核实时间：2026-12-18｜核实方式：GitHub 仓库页与提交记录（只读）+ 5 个核心候选仓库 `README.md` / `LICENSE` 原文核对。

## 一、20 个候选仓库核实总表

判定规则：
- 仓库不存在、已归档（`archived=true`）或超过 12 个月未提交 → **不推荐**
- 许可证非 OSI 开源协议（如含 Commons Clause）或缺失根目录 `LICENSE` → **标注有商用风险**
- `stars < 50` → **标注小众，需试用**

| 项目（GitHub 仓库） | 用途层 | Stars | 最近提交 | 许可证（实测） | 结论 |
|---|---|---:|---|---|---|
| [AnxForever/stylekit](https://github.com/AnxForever/stylekit) | 决策 / 风格 | 1,028 | 2026-12-18 | MIT | **采用**（国内首选，154 套风格，支持 MCP / Skill / HTTP API） |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 决策 / 规则 | 165,137 | 2026-12-18 | MIT（Basic 版） | **采用**（80 个可搜索风格/51 启用、194 配色、74 字体；另有付费 Premium 版） |
| [chrislemke/website_designs](https://github.com/chrislemke/website_designs) | 决策 / 风格 | 23 | 2026-03-04 | MIT | **备选**（小众，需试用） |
| [ostaver/Sharp-design](https://github.com/ostaver/Sharp-design) | 决策 / 特色风格 | 21 | 2026-10-16 | MIT | **备选**（小众，需试用） |
| [changemaner/design-taste-frontend](https://github.com/changemaner/design-taste-frontend) | 决策 / QA | 23 | 2026-09-09 | MIT | **备选**（小众，需试用） |
| [dkbnull/hello-design](https://github.com/dkbnull/hello-design) | 决策 / 国内案例 | 5 | 2026-06-09 | MIT | **备选**（小众，需试用） |
| [shanyaohaicuo/design-system](https://github.com/shanyaohaicuo/design-system) | 决策 / 中文规范 | 0 | 2026-06-12 | MIT | **不推荐**（0 Star，社区验证不足） |
| [INSANE0777/Awwwards-mcp](https://github.com/INSANE0777/Awwwards-mcp) | 案例 / 检索 MCP | 1,248 | 2026-12-17 | MIT | **采用**（无 API Key；`1.23.0` 要求 Node ≥ 22.13.0，浏览器分析需同级安装 Playwright 与 ffmpeg-static） |
| [notsointresting/frontend-inspo-mcp](https://github.com/notsointresting/frontend-inspo-mcp) | 组件 / 聚合 MCP | 13 | 2026-10-21 | MIT（仅服务代码） | **备选**（小众，需 Node 22+，89 个上游协议各异） |
| [NerdBaba/Design-MCP](https://github.com/NerdBaba/Design-MCP) | 案例 / 设计系统 | 4 | 2026-09-29 | 根目录无 LICENSE（README 写 MIT） | **备选**（小众，逆向 Refero 公开接口，存在商用与上游风险） |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 组件（通用） | 130,928 | 2026-12-17 | MIT | **采用**（支持官方 `shadcn mcp`） |
| [Tencent/tdesign](https://github.com/Tencent/tdesign) | 组件（国内应用） | 4,154 | 2026-12-17 | MIT | **采用**（国内首选） |
| [arco-design/arco-design](https://github.com/arco-design/arco-design) | 组件（国内应用） | 5,788 | 2026-12-16 | MIT | **备选** |
| [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 组件（国内应用） | 10,850 | 2026-11-24 | MIT | **备选** |
| [tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui) | 组件（Vue 3 国内） | 18,646 | 2026-11-14 | MIT | **采用**（Vue 项目首选） |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | 动效 / 视觉 | 24,287 | 2026-12-15 | MIT | **采用** |
| [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | 动效 / 视觉 | 7,230 | 2026-09-28 | MIT | **采用** |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | 动效 / 视觉 | 54,463 | 2026-12-17 | **MIT + Commons Clause v1.0** | **备选（有商用风险）** |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | 图标 | 26,594 | 2026-12-17 | ISC | **采用** |
| [iconify/iconify](https://github.com/iconify/iconify) | 图标 | 6,452 | 2026-12-05 | MIT | **采用** |

---

## 二、推荐的最终技术栈组合

| 能力层 | 首选（采用） | 备选 | 说明 |
|---|---|---|---|
| **工作流编排（Skill）** | **`fufu-atelier`（Fufu Atelier）** | `ui-ux-pro-max-skill`（Basic 开源规则） | 统一串联选风格、锁 `DESIGN.md`、反噪点规则与双端截图质检 |
| **设计风格与 Token** | **StyleKit**（国内，MIT） | `website_designs` / `Sharp-design` | 覆盖 154 套风格及 `stylekit_lint_code` 静态规则校验 |
| **真实网站案例** | **Awwwards MCP**（MIT，需 Node ≥ 22.13） | `Design-MCP` / `hello-design` | 提供真实站点配色、技术栈与动效结构分析 |
| **基础业务组件** | **shadcn/ui**（React） / **TDesign**（国内多端） | **Naive UI**（Vue 3） / **Arco** / **Semi** | 一个项目仅锁定 1 套基础组件外观，禁止跨库拼接 |
| **动效与视觉增强** | **Magic UI** + **Motion Primitives**（MIT） | `react-bits`（留意 Commons Clause） | 每页最多 1 类主特效，控制视觉噪声 |
| **矢量图标** | **Lucide**（ISC） / **Iconify**（MIT） | — | 禁止用 emoji 或 AI 手绘替代正式图标 |
| **渲染与视觉质检** | 客户端浏览器 MCP / **无头 Chrome CDP 脚本** | — | 在 `1440px` 与 `390px` 验证 `scrollWidth <= clientWidth` 并审图 |

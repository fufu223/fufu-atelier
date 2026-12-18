# 已核实可用开源资源清单

> 本清单源自 `docs/resource-audit.md` 对 20 个候选仓库的核实结果。仅列出结论为 **采用** 或 **备选** 的资源；接入命令摘自各项目 README，涉及商用时请核对对应开源协议。

---

## 一、设计风格与决策层

### 1. StyleKit（采用 · 国内首选）
- **仓库**：[AnxForever/stylekit](https://github.com/AnxForever/stylekit)
- **协议**：MIT
- **用途**：154 套视觉风格、设计 Token、组件配方、Tailwind 约束与 `stylekit_lint_code` 静态规则校验；覆盖现代科技、品牌、复古、日式与动漫、赛博朋克等十大类。
- **多端接入方式**：
  - **远程 MCP（Streamable HTTP，免密钥）**：`https://www.stylekit.top/mcp`（Antigravity 等支持远程 HTTP 的客户端首选）
  - **本地 stdio MCP**：`npx -y stylekit-mcp@latest`（DSH / Codex / Claude Code / Cursor 通用，详见仓库 `adapters/`）
  - **公开 HTTP 接口备用（无需 MCP）**：全部目录 `https://www.stylekit.top/all-styles.md`；单风格规范 `https://www.stylekit.top/api/design/{slug}/design.md?locale=en`
  - **shadcn 主题导入**：`npx shadcn add https://stylekit.top/r/<slug>.json`

### 2. UI/UX Pro Max Skill（采用 · 决策补充）
- **仓库**：[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- **协议**：MIT（仅限开源 Basic 版；官网另有付费 Premium 版，不采用）
- **用途**：80 个可搜索风格（51 启用）、194 类产品配色与反模式规则、74 种字体搭配及 141 条 UX 指南。

### 3. 备选风格与规则库（小众，需试用）
- [chrislemke/website_designs](https://github.com/chrislemke/website_designs)（MIT）：314 种网页风格 HTML/CSS 示例，适合离线查找风格方向。
- [ostaver/Sharp-design](https://github.com/ostaver/Sharp-design)（MIT）：街机/游戏/沉浸式风格设计语言 Skill。
- [changemaner/design-taste-frontend](https://github.com/changemaner/design-taste-frontend)（MIT）：含 Landing Page 静态反套路 QA 检查项。
- [dkbnull/hello-design](https://github.com/dkbnull/hello-design)（MIT）：中国互联网产品官网 `DESIGN.md` 集合，适合国内项目参考。

---

## 二、真实网站案例检索层

### 1. Awwwards MCP（采用 · 需 Node ≥ 22.13.0）
- **仓库**：[INSANE0777/Awwwards-mcp](https://github.com/INSANE0777/Awwwards-mcp)
- **协议**：MIT（无需 API Key；部分统计汇总接口标注限个人非商用参考）
- **用途**：检索真实获奖网站、获取配色/技术栈/元素构成、输出 `create_design_brief`、`verify_build` 结构对比与动效指纹。
- **环境说明**：`awwwards-mcp@1.23.0` 声明 `engines.node >= 22.13.0`；若需启用其中基于浏览器的结构/动效分析工具，需同级安装 `playwright` 与 `ffmpeg-static`：
  ```bash
  npm install -g awwwards-mcp playwright ffmpeg-static
  npm exec --global -- playwright install chromium
  ```

### 2. Design-MCP（备选 · 有商用与上游稳定性风险）
- **仓库**：[NerdBaba/Design-MCP](https://github.com/NerdBaba/Design-MCP)
- **协议与风险**：仓库根目录缺失 `LICENSE` 文件（仅 README 声明 MIT），且通过逆向 Refero 公开接口获取在线页面与截图数据，存在上游接口变更与授权风险，仅作调研参考。

---

## 三、基础业务组件层

### React 生态
- **shadcn/ui（采用）**：[shadcn-ui/ui](https://github.com/shadcn-ui/ui)｜MIT｜现代 SaaS 与通用界面首选，源码可控且与 StyleKit 主题导出兼容。支持官方 MCP：`npx shadcn@latest mcp init`。
- **TDesign（采用 · 国内首选）**：[Tencent/tdesign](https://github.com/Tencent/tdesign)｜MIT｜腾讯完整企业设计体系，支持 React / Vue / 小程序，适合国内 B 端后台与多端产品。
- **Arco Design（备选）**：[arco-design/arco-design](https://github.com/arco-design/arco-design)｜MIT｜字节跳动 React/Vue 组件库，主题定制灵活。
- **Semi Design（备选）**：[DouyinFE/semi-design](https://github.com/DouyinFE/semi-design)｜MIT｜含丰富 Design Token 与现代默认视觉。

### Vue 3 生态
- **Naive UI（采用 · Vue 国内首选）**：[tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui)｜MIT｜国内维护，TypeScript 完备，默认样式克制易覆盖。

### 跨源组件检索聚合（备选）
- **frontend-inspo-mcp（备选 · 需 Node 22+）**：[notsointresting/frontend-inspo-mcp](https://github.com/notsointresting/frontend-inspo-mcp)｜服务代码为 MIT，聚合 89 个上游前端/3D/动效来源，但上游各自协议不同需逐项核查。

---

## 四、动效与视觉增强层

- **Magic UI（采用）**：[magicuidesign/magicui](https://github.com/magicuidesign/magicui)｜MIT｜适合科技感展示、动态数字、品牌滚动条与局部高光组件（每页限量使用）。
- **Motion Primitives（采用）**：[ibelick/motion-primitives](https://github.com/ibelick/motion-primitives)｜MIT｜基于 Motion 的克制微交互与文本/卡片过渡，不易产生视觉噪点。
- **React Bits（备选 · 有商用限制）**：[DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)｜**MIT + Commons Clause v1.0**｜视觉表现力强，但含 Commons Clause 附加限制条款，**商用项目使用前必须核查许可边界**。

---

## 五、矢量图标层

- **Lucide（采用）**：[lucide-icons/lucide](https://github.com/lucide-icons/lucide)｜ISC｜轻量一致的现代线性矢量图标，应用型与现代官网首选。
- **Iconify（采用）**：[iconify/iconify](https://github.com/iconify/iconify)｜MIT｜统一语法聚合 200+ 开源图标集，适合需要特殊风格符号的创意/游戏/动漫网站。

---

## 六、浏览器渲染与质检层

- **跨客户端策略**：
  - 若当前运行环境已启用 **Chrome DevTools MCP** 或 **Playwright MCP**，优先调用其进行真实渲染与截图检查。
  - 若客户端默认未激活浏览器 MCP（例如某些环境下 `chrome-devtools` 插件未附带 MCP 配置），统一使用仓库内置的无头 Chrome CDP 脚本 `scripts/cdp-screenshot.ps1` 完成 `1440px` 与 `390px` 精确视口截图与横向溢出检测。

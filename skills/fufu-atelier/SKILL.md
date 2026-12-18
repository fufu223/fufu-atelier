---
name: fufu-atelier
description: 阿福画室（Fufu Atelier）——兼容 Antigravity、Codex、DSH、Claude Code 与 Cursor 的通用多风格前端设计工作流。适用于管理后台、开发者工具、游戏官网、动漫/二次元、品牌官网、作品集等页面生成；当需要摆脱 AI 老旧后台模板感、消除失真与视觉噪点、或保证多页面组件风格高度一致时触发。
---

# 阿福画室（Fufu Atelier）

> 先定风格与设计契约，再用成熟组件与原生视觉素材实现，最后用真实浏览器在双端宽度下截图验收——彻底告别“凭记忆盲写”的陈旧 AI 前端模板。

本 Skill 的参考资料位于同目录的 `references/` 下：
- `references/DESIGN.template.md`：`DESIGN.md` 设计契约模板
- `references/qa-checklist.md`：桌面端 `1440px` 与移动端 `390px` 截图质检清单
- `references/resources.md`：已核实的免费开源设计资源清单（仅从其中标记为“采用”或“备选”的资源中选择）

---

## 一、10 步标准工作流

1. **识别产品类型与目标受众**
   - 明确项目是什么产品、给谁使用、核心目标是效率操作、品牌叙事还是沉浸体验。
2. **产品归类**
   - 归入以下三类之一，决定信息密度、版式节奏与组件策略：
     - **应用型**：管理后台、数据平台、开发者工具（重信息密度、交互规范、操作效率）
     - **内容型**：品牌官网、SaaS 落地页、个人作品集（重排版层级、留白节奏、转化路径）
     - **沉浸创意型**：游戏官网、动漫/二次元专题、互动展陈（重氛围、视觉焦点、叙事分镜）
3. **选定唯一主风格**
   - 从风格库（首选 **StyleKit**，备选 `ui-ux-pro-max-skill`、`website_designs`、`Sharp-design`）选定**一个**明确的主风格作为视觉锚点。
   - 允许少量参考 1 个辅助风格的局部排版节奏（如杂志分栏），但禁止把多套不兼容的视觉皮肤混拼在一起。
4. **检索 2~3 个真实案例**
   - 若当前环境已接入 **Awwwards MCP**（或备选 `Design-MCP` / `hello-design`），检索 2~3 个真实上线网站拆解首屏构图、配色比例与交互节奏；未接入时，从已选风格库的真实示例页提取参考。
5. **在项目根目录写入 `DESIGN.md` 锁定 Token**
   - 复制并填写 `references/DESIGN.template.md` 到目标项目的 `DESIGN.md`，一次性锁定颜色（含语义色）、字体与字阶、间距、圆角、阴影、动效时长与禁用项。后续所有页面和组件必须严格服从 `DESIGN.md`。
6. **选择兼容的基础组件、动效与素材**
   - 只从 `references/resources.md` 已核实的条目中挑选 1 套主组件库和配套动效/图标（详见下方路由表）。
   - 确认项目目标技术栈（React / Vue / 纯静态 HTML），禁止混搭两套不同外观规范的组件库。
7. **生成页面与真实交互**
   - 严格遵循 `DESIGN.md` 与“反噪点 7 条硬规则”，实现真实的交互状态（hover、focus、筛选、Tab 切换、详情抽屉、弹窗关闭及移动端折叠菜单）。
8. **双端浏览器渲染截图**
   - **优先使用客户端内置浏览器 MCP**：若当前客户端（Antigravity / Codex / DSH / Claude Code）已启用 Chrome DevTools MCP 或 Playwright MCP，优先调用其打开预览页并分别在 **桌面 `1440px`** 和 **移动端 `390px`** 宽度下截图。
   - **无浏览器 MCP 时的通用方案**：使用项目提供的跨端无头 Chrome CDP 脚本 `scripts/cdp-screenshot.ps1`（或本地无头 Chrome）：
     ```powershell
     # 推荐（Windows/跨平台精确 390px 移动端视口 + 自动输出 scrollWidth 溢出检查）：
     pwsh -File scripts/cdp-screenshot.ps1 -Url "file:///.../index.html" -OutPath "screenshots/desktop.png" -Width 1440 -Height 900
     pwsh -File scripts/cdp-screenshot.ps1 -Url "file:///.../index.html" -OutPath "screenshots/mobile.png" -Width 390 -Height 844 -Mobile

     # 基础单命令备用（注意：Windows 桌面 Chrome 最小窗口宽度约 500px，390px 截屏可能触发右侧裁切）：
     & "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=10000 --window-size=1440,3200 --screenshot="desktop.png" "file:///.../index.html"
     ```
9. **对照清单逐项检查**
   - 用图像查看工具读回双端截图，对照 `references/qa-checklist.md` 逐项检查溢出、错位、失真、视觉噪点、Token 一致性与双端响应式表现。
10. **修复与复检闭环**
    - 任一检查项未通过，先修正源码再重新双端截图复检；**最多迭代 3 轮**，3 轮后仍有阻塞项则向用户明确说明剩余问题。

---

## 二、产品类型 → 风格方向 → 推荐资源路由表

> 所有资源均来自 `references/resources.md` 已核实条目；涉及商用时留意各条目的开源协议说明。

| 产品类型 | 归类 | 推荐风格方向（StyleKit / 视觉关键词） | 基础组件首选 | 动效与图标建议 | 案例参考 |
|---|---|---|---|---|---|
| **管理后台 / 业务系统 / 工具** | 应用型 | `linear-style`、`corporate-clean`、`data-dense` | **TDesign** / **shadcn/ui**（Vue 选 **Naive UI**；备选 Arco / Semi） | **Lucide** 或 **Iconify**；动效克制（<=150ms），必要时用 **Motion Primitives** | `hello-design`、`Design-MCP`（备选） |
| **开发者产品 / CLI / API 平台** | 应用型 / 内容型 | `linear-style`、`swiss-style`、`developer-terminal` | **shadcn/ui**（配合 StyleKit 主题导出） | **Motion Primitives**（轻量过渡）+ **Magic UI**（限量亮点）+ **Lucide** | **Awwwards MCP**、`ui-ux-pro-max-skill` |
| **游戏官网 / 赛事专题** | 沉浸创意型 | `cyberpunk-neon`、`sci-fi-hud`、`arcade-crt`、`mecha` | 原生 Tailwind / 切角 HUD 容器 | **Magic UI** / **Motion Primitives**；高冲击力可选 **React Bits**（⚠️ 非纯 MIT，注意 Commons Clause 商用限制）；图标用 **Iconify** / **Lucide** | **Awwwards MCP**、`Sharp-design` |
| **动漫 / 二次元 / 虚拟企划** | 沉浸创意型 / 内容型 | `ghibli-style`、`visual-novel`、`cyber-anime`、`cel-shading` | 原生 Tailwind / **shadcn/ui**（仅弹层骨架） | **Motion Primitives**（章节慢过渡）+ **Lucide** / **Iconify**；立绘与场景必须使用真实素材或标准占位区 | **StyleKit**（日式与动漫分类）、**Awwwards MCP** |
| **品牌官网 / 商业落地页** | 内容型 | `editorial`、`apple-style`、`bento-grid` | **shadcn/ui** / **TDesign**（国内品牌） | **Motion Primitives** + **Magic UI**（每页限 1 处焦点）+ **Lucide** | **Awwwards MCP**、`design-taste-frontend` |
| **个人作品集 / 创意工作室** | 内容型 / 沉浸创意型 | `swiss-poster`、`monochrome`、`oversized-typography` | 原生 Tailwind / **shadcn/ui** 基础交互 | **Motion Primitives**（排版与卡片过渡）+ **Lucide** | **Awwwards MCP**、`website_designs` |

---

## 三、反噪点与防失真 7 条硬规则

生成所有前端页面时必须遵守以下底线，违反即视为质检不通过：

1. **禁止用 emoji 代替正式图标**：所有功能图标、导航图标、状态图标统一使用 **Lucide** 或 **Iconify** 矢量 SVG。
2. **禁止用 CSS / SVG 手绘复杂插画、角色或纹理**：人物立绘、游戏场景、复杂质感背景必须使用真实图片素材或明确标注比例的占位容器，不得用 CSS 渐变拼图或粗糙 SVG 硬画。
3. **特效克制（每页最多 1 种）**：渐变、玻璃拟态、发光描边、粒子动画、大面积模糊背景，**每个页面最多选用 1 种**且必须服务于明确焦点，禁止多层光效叠加产生视觉噪点。
4. **图片严格保持原始比例**：所有 `<img>` 与媒体容器必须设置正确宽高比（`aspect-*`）和 `object-cover` / `object-contain`，禁止拉伸、压扁或低清糊图。
5. **字体最多 2 种，字号按比例阶梯**：整站最多 1 种展示/标题字体 + 1 种正文字体（代码/HUD 场景可加 1 种等宽字体），严格遵守 `DESIGN.md` 的字号阶梯。
6. **不混用多个组件库的视觉风格**：一个项目只锁定 1 套基础组件外观，禁止混用圆角、阴影、控件高度体系冲突的组件库。
7. **不用生图模型生成含文字的界面元素**：按钮、导航、标签、数据卡片和页面文案必须由 HTML/CSS 真实渲染，禁止将文字与 UI 控件烘焙进 AI 生成图片中。

---

## 四、实战经验补充（跨客户端通用）

- **StyleKit 无 MCP 备用入口**：当会话尚未加载 StyleKit MCP 时，可直接通过公开 HTTP 接口拉取全量目录 `https://www.stylekit.top/all-styles.md` 与单风格契约 `https://www.stylekit.top/api/design/{slug}/design.md?locale=en`。
- **Windows 无头 Chrome 390px 坑**：Windows 桌面版 Chromium 的 `--window-size=390,3000` 受系统最小窗口宽度约 `500px` 限制会导致右侧裁切；应通过 CDP `Emulation.setDeviceMetricsOverride`（如 `scripts/cdp-screenshot.ps1`）设置真实移动端宽度并检查 `scrollWidth <= clientWidth`。
- **Hero 叠字双端分离**：桌面端可在 `16:9` 主视觉左侧叠放高对比渐变遮罩与文案；到移动端（`390px`）优先切换为“上图下文”堆叠布局，避免小屏文字压图拥挤。
- **生图去文字与路径核查**：调用生图工具时必须在提示词中严禁文字、Logo 与 HUD 边框；若生图工具将图片输出到会话临时目录，需复制至项目的 `assets/` 并读图确认画面纯净。

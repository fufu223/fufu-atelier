# 三类风格基准测试报告

> 测试时间：2026-12-18｜示例源码：`examples/admin/`、`examples/game/`、`examples/anime/`

---

## 一、测试方法与环境说明

- **风格数据来源**：通过 StyleKit 公开 HTTP 接口（`all-styles.md` 与 `/api/design/{slug}/design.md?locale=en`）拉取原始设计规范，并在每个示例目录写入 `style-source.md` 与 `DESIGN.md`。
- **双端渲染与溢出检查**：使用本机无头 Chrome 配合 [`scripts/cdp-screenshot.ps1`](../scripts/cdp-screenshot.ps1)（CDP `Emulation.setDeviceMetricsOverride`）分别在 `1440px` 桌面端与 `390px` 移动端测定 `scrollWidth <= clientWidth` 并导出全页截图。
- **Awwwards MCP 环境说明**：核验 `awwwards-mcp@1.23.0` 要求 `node >= 22.13.0`，验证主机为 Node `v20.20.2`，故本轮基准测试未安装该可选依赖。

---

## 二、3 类基准页面实测结果

### 1. 管理后台（[`examples/admin/`](../examples/admin/index.html)）：PulseDiff 分布式配置差异比对平台
- **选定 StyleKit Slug**：`linear-style`
- **选型理由**：采用近黑画布 `#0a0a0b`、1px `10%` 透明白线分层、`3% -> 6%` 极简面板明暗切换，以及全局唯一靛蓝至紫渐变主按钮，彻底摆脱传统企业后台模板感。
- **溢出实测**：桌面 `1440px`（`iw=1440, cw=1440, sw=1440`）、移动 `390px`（`iw=390, cw=390, sw=390`），零横向溢出。

| 桌面端（`1440px`） | 移动端（`390px`） |
|---|---|
| ![admin-desktop](../examples/showcase/admin-desktop.png) | ![admin-mobile](../examples/showcase/admin-mobile.png) |

---

### 2. 游戏官网（[`examples/game/`](../examples/game/index.html)）：《ZERO://PROTOCOL 零号协议》
- **选定 StyleKit Slug**：`cyberpunk-neon`
- **选型理由**：使用 `#0a0a0f` 蓝黑夜色底盘、青色 `#00ffff` 主骨架与品红 `#ff00ff` 对抗强调色，搭配 `clip-path` 切角 HUD 面板与无文字 16:9 赛博剑客主视觉，避免普通黑色投影与 CSS 硬画人物的廉价感。
- **溢出实测**：桌面 `1440px`（`iw=1440, cw=1425, sw=1425`）、移动 `390px`（`iw=390, cw=390, sw=390`），零横向溢出。

| 桌面端（`1440px`） | 移动端（`390px`） |
|---|---|
| ![game-desktop](../examples/showcase/game-desktop.png) | ![game-mobile](../examples/showcase/game-mobile.png) |

---

### 3. 动漫专题站（[`examples/anime/`](../examples/anime/index.html)）：《风寄站台》
- **选定 StyleKit Slug**：`ghibli-style`（辅以杂志式分栏排版节奏）
- **选型理由**：采用阳光奶油纸底色 `#faf6ea`、暖棕 `#5a4a3a` 墨色与鼠尾草绿胶囊按钮，配合手绘水彩主视觉及 3 张 `3:4` 角色立绘；融入首字下沉、刊头信息栏与可切换角色档案卡片。
- **溢出实测**：桌面 `1440px`（`iw=1440, cw=1425, sw=1425`）、移动 `390px`（`iw=390, cw=390, sw=390`），零横向溢出。

| 桌面端（`1440px`） | 移动端（`390px`） |
|---|---|
| ![anime-desktop](../examples/showcase/anime-desktop.png) | ![anime-mobile](../examples/showcase/anime-mobile.png) |

---

## 三、四维评分表（1~5 分）

| 页面 | 主风格 | 审美表现 | 组件一致性 | 失真与噪点控制 | 规范还原度 | 综合说明 |
|---|---|---:|---:|---:|---:|---|
| **`admin`** | `linear-style` | 4.5 | 5.0 | 5.0 | 5.0 | 层级极克制，无传统后台拼接感，指标文案与数据条数自洽 |
| **`game`** | `cyberpunk-neon` | 4.5 | 4.5 | 4.5 | 4.5 | 切角面板、双色霓虹与主视觉融合自然；文字对比清晰 |
| **`anime`** | `ghibli-style` | 5.0 | 4.5 | 5.0 | 4.5 | 4 张原生手绘素材无文字水印、无拉伸，与暖纸色 Token 高度统一 |

---

## 四、沉淀到工作流的实测经验

1. **Windows 无头 Chrome 390px 窗口宽度坑**：直接传 `--window-size=390,3000` 会受桌面 Chromium 最小窗口宽度（约 `500px`）限制导致截图右侧裁切；应统一采用 [`scripts/cdp-screenshot.ps1`](../scripts/cdp-screenshot.ps1) 的 CDP `Emulation.setDeviceMetricsOverride` 方案。
2. **Hero 移动端“上图下文”分离**：桌面端 16:9 主视觉适合左侧叠放渐变遮罩与文案，移动端（`390px`）应切换为图片在上、文案卡片在下的堆叠结构。
3. **动态交互复检边界**：本轮验证了首屏渲染、图标/CDN 加载及双端溢出；详情抽屉展开、Tab 切换及移动端折叠菜单已实现于页面源码中，后续可扩展自动化点击态截图。

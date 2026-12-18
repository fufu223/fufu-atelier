# DESIGN.md — 动漫专题站（`anime`）

## 1. 风格定位与来源
- **产品名称与类型**：《风寄站台 / Kaze no Eki》— 原创治愈系动画剧场版专题官网
- **归类**：内容型 / 沉浸创意型
- **主风格名称**：Ghibli Style
- **主风格来源**：StyleKit `ghibli-style`（`https://www.stylekit.top/api/design/ghibli-style/design.md?locale=en`）
- **辅助参考**：StyleKit `editorial`（仅借鉴杂志式分栏图文排版节奏，色调与圆角完全服从 Ghibli Style）

## 2. 颜色 Token（含语义色）
> 所有深色文字使用暖棕 `#5a4a3a`，禁用纯黑 `#000000`。

| 角色 | Token 名 | 值 | 用途说明 |
|---|---|---|---|
| 主背景 | `--bg-canvas` | `#faf6ea` | 阳光奶白纸感画布 |
| 表面容器 | `--bg-surface` | `#f4e4bc` | 奶油色卡片与杂志专栏底色 |
| 次级表面 | `--bg-subtle` | `rgba(244,228,188,0.55)` | 剧集列表行、切换未选中态 |
| 主文字 | `--text-primary` | `#5a4a3a` | 暖棕标题与正文字体 |
| 次要文字 | `--text-secondary` | `#7b6956` | 副标题、声优名、集数时长 |
| 边框 | `--border-default` | `rgba(212,196,154,0.55)` | 1~2px 柔和暖棕边框 |
| 品牌主色 | `--accent-primary` | `#7cb9a8` | 鼠尾草绿主按钮与焦点激活态 |
| 天空辅色 | `--accent-sky` | `#85cdca` | 天青辅助渐变与标签底 |
| 强调反色 | `--accent-foreground` | `#ffffff` | 主按钮文字 |
| **语义色：暖强调** | `--status-coral` | `#e8a87c` | 剧集新番徽章、开播日期亮点 |
| **语义色：情感** | `--status-rose` | `#c38d94` | 角色性格标签、引言装饰线 |
| **语义色：成功** | `--status-success` | `#7cb9a8` | 已放送剧集状态 |
| **语义色：信息** | `--status-info` | `#85cdca` | 播放平台提示 |

## 3. 字体与字号阶梯
> 杂志式排版：人文衬线体主标题 + 温润无衬线正文（最多 2 种字体族）。

- **标题字体**：`'Noto Serif SC', 'Songti SC', Georgia, serif`
- **正文字体**：`'Quicksand', 'PingFang SC', 'Hiragino Maru Gothic ProN', 'Microsoft YaHei', sans-serif`

| 层级 | 字号 / 行高 | 字重 | 字距 | 适用场景 |
|---|---|---|---|---|
| `display` | `48px / 1.15` | `600` | `-0.01em` | 首屏作品主标题 |
| `h1` | `32px / 1.25` | `600` | `0` | 章节标题（剧情 / 角色 / 剧集） |
| `h2` | `24px / 1.35` | `500` | `0` | 角色全名 / 杂志专栏副标题 |
| `h3` | `18px / 1.4` | `500` | `0` | 剧集标题 |
| `body` | `15px / 1.75` | `400` | `0.01em` | 剧情简介、角色档案正文 |
| `caption` | `13px / 1.5` | `500` | `0.06em` | 栏目编号、声优/制作人员标签 |

## 4. 间距、圆角与阴影
- **基础间距基准**：`8px`（`8 / 16 / 24 / 32 / 48 / 64 / 96px`）
- **内容最大宽度**：`1120px`
- **圆角体系**：
  - `radius-sm` / `radius-md`（输入框 / 剧集行）：`16px`
  - `radius-lg`（角色卡 / 杂志面板）：`24px`
  - `pills`（CTA 按钮 / 徽章）：`999px`
- **阴影体系**：克制暖棕微影 `0 8px 30px rgba(90,74,58,0.06)`，Hover 升至 `0 16px 40px rgba(124,185,168,0.18)`。

## 5. 动效时长与缓动
- **卡片与按钮 Hover**：`500ms`，`ease-in-out`（轻微上浮 4px + `0.8deg` 手作倾斜，尊重 `prefers-reduced-motion`）
- **角色详情切换**：`300ms`，`ease-in-out`
- **本页唯一允许的特效类型**：柔和日光渐变（`linear-gradient` 仅用于主 CTA 按钮与首屏天空过渡遮罩，禁用霓虹/玻璃模糊/粒子）

## 6. 组件与图标选型
- **基础组件库**：原生 Tailwind + 杂志分栏排版容器
- **动效组件库**：无（CSS 慢节奏缓动实现）
- **图标库**：Lucide（`lucide@latest`）

## 7. 本项目禁用项（Anti-Patterns）
- 禁止使用纯黑 `#000000` 或高饱和荧光色
- 禁止锐利直角（卡片圆角不少于 `16px`）
- 禁止快节奏闪烁动画（过渡不低于 `250ms`）
- 禁止用 CSS 硬画人物立绘或风景，必须使用 `assets/hero.png` 与 `assets/char-1..3.png`
- 禁止用 emoji 代替正式图标

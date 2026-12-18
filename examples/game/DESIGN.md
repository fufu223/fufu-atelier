# DESIGN.md — 游戏官网（`game`）

## 1. 风格定位与来源
- **产品名称与类型**：ZERO://PROTOCOL（零号协议）— 近未来赛博动作竞技游戏官网
- **归类**：沉浸创意型
- **主风格名称**：Cyberpunk Neon
- **主风格来源**：StyleKit `cyberpunk-neon`（`https://www.stylekit.top/api/design/cyberpunk-neon/design.md?locale=en`）
- **辅助参考**：无（严格单风格实现）

## 2. 颜色 Token（含语义色）
> 深度通过霓虹发光表达，严禁普通投影。

| 角色 | Token 名 | 值 | 用途说明 |
|---|---|---|---|
| 主背景 | `--bg-canvas` | `#0a0a0f` | 深蓝近黑页面底色 |
| 表面容器 | `--bg-surface` | `rgba(0,255,255,0.04)` | 数据面板、角色卡片、新闻列表底色 |
| 次级表面 | `--bg-subtle` | `rgba(0,255,255,0.08)` | Hover 面板高亮底色 |
| 主文字 | `--text-primary` | `#e0ffff` | 主正文与高亮标题 |
| 次要文字 | `--text-secondary` | `rgba(224,255,255,0.70)` | 简介文本、日期、参数说明 |
| 边框 | `--border-default` | `rgba(0,255,255,0.30)` | HUD 细框线（Hover 升至 `0.60`） |
| 品牌主色 | `--accent-primary` | `#00ffff` | 主按钮边框与文字、主骨架高亮 |
| 对抗强调色 | `--accent-magenta` | `#ff00ff` | 敌对/第二阵营标签、限定活动徽章 |
| 强调反色 | `--accent-foreground` | `#0a0a0f` | 实心激活态文字 |
| **语义色：成功** | `--status-success` | `#00ff00` | 服务器在线 / 版本就绪状态 |
| **语义色：警告** | `--status-warning` | `#ffff00` | 数据高亮、活动提醒 |
| **语义色：错误** | `--status-error` | `#ff0506` | 高危预警、过载标签 |
| **语义色：信息** | `--status-info` | `#00ffff` | 常规系统通知 |

## 3. 字体与字号阶梯
> 机械 HUD 识别度：等宽字体为主导，中文搭配无衬线保证可读性。

- **标题字体**：`'JetBrains Mono', ui-monospace, 'PingFang SC', 'Microsoft YaHei', sans-serif`
- **正文字体**：`'Inter', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif`
- **等宽标签字体**：`'JetBrains Mono', ui-monospace, Consolas, monospace`

| 层级 | 字号 / 行高 | 字重 | 字距 | 适用场景 |
|---|---|---|---|---|
| `display` | `48px / 1.1` | `700` | `0.05em` | 首屏游戏主标题 |
| `h1` | `32px / 1.2` | `700` | `0.05em` | 章节主标题 |
| `h2` | `24px / 1.25` | `700` | `0.04em` | 角色名称 / 模块头 |
| `h3` | `18px / 1.3` | `600` | `0.03em` | 新闻与数据面板标题 |
| `body` | `14px / 1.6` | `400` | `0.02em` | 世界观、技能描述 |
| `caption` | `11px / 1.4` | `700` | `0.14em` | 全大写英文标签、HUD 编号 |

## 4. 间距、圆角与阴影
- **基础间距基准**：`4px`（`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px`）
- **内容最大宽度**：`1280px`
- **圆角体系**（全站不超过 `8px`，保持刚性霓虹管线感）：
  - `radius-sm`（按钮 / 输入框）：`2px`
  - `radius-md`（卡片）：`4px`
  - `radius-lg`（大面板）：`8px`
- **发光体系（替代传统阴影）**：
  - `glow-cyan`：`0 0 16px rgba(0,255,255,0.45)`
  - `glow-magenta`：`0 0 16px rgba(255,0,255,0.40)`

## 5. 动效时长与缓动
- **微交互（Hover / Tab 切换）**：`150ms`，`ease-out`
- **移动端抽屉菜单**：`240ms`，`cubic-bezier(0.16, 1, 0.3, 1)`
- **本页唯一允许的特效类型**：克制的霓虹边框微光（搭配极浅 `4px` 间隔 `4%` 透明度扫描线纹理覆盖，不加粒子、玻璃模糊或高频闪烁，避免视觉噪点）

## 6. 组件与图标选型
- **基础组件库**：原生 Tailwind + 切角数据面板（`clip-path` 8px 左上切角）
- **动效组件库**：无（CSS 过渡实现）
- **图标库**：Lucide（`lucide@latest`）

## 7. 本项目禁用项（Anti-Patterns）
- 禁止浅色/白色画布或柔和圆角卡片（圆角严禁大于 `8px`）
- 禁止普通黑色投影（如 `shadow-md`）
- 禁止用 CSS 硬画赛博角色或城市插画，主视觉必须使用 `assets/hero.png`
- 禁止全屏高频闪烁、粒子叠加或多层玻璃模糊
- 禁止用 emoji 代替 HUD 图标

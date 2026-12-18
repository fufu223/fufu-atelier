# Cyberpunk Neon — Style Reference

> Neon tubing on near-black: everything glows, nothing casts a shadow.

**Theme:** dark

The first rule of Cyberpunk Neon is that ordinary shadows are forbidden. All depth is expressed as glow — a 0 0 20px colored bloom instead of a cast shadow. The ground is near black (#0a0a0f) with a 4px scanline overlay implying a CRT. Colors are saturated cyan, magenta, yellow and green, with cyan carrying the interface skeleton and magenta reserved for adversarial emphasis. Radius stays small, at 8px or less, because neon tubing is rigid. Type runs monospace and uppercase, like terminal output.

## Colors

| Name | Value | Token | Role |
|---|---|---|---|
| Near Black | `#0a0a0f` | `--color-near-black` | Page ground — a very deep blue-black so cyan reads as emitting rather than reflecting. |
| Neon Cyan | `#00ffff` | `--color-neon-cyan` | Primary: borders, primary buttons and headline glow — it traces the interface skeleton. |
| Neon Magenta | `#ff00ff` | `--color-neon-magenta` | Adversarial emphasis: danger, hostility and the second tier, set against cyan. |
| Neon Yellow | `#ffff00` | `--color-neon-yellow` | Warnings and data highlights — anything that must cut through the dark. |
| Neon Green | `#00ff00` | `--color-neon-green` | Terminal success and presence, like an old phosphor screen. |
| Alarm Red | `#ff0506` | `--color-alarm-red` | Errors and overload — the only warm tone permitted. |

## Typography

### JetBrains Mono — The only face, uppercase and widely tracked — the monospace is the first signal that this is a machine interface.

- **Substitute:** ui-monospace, 'Courier New', monospace
- **Weights:** 400, 700
- **Sizes:** 11, 12, 14, 18, 24, 40
- **Line height:** 1.1 (display), 1.2 (headings), 1.6 (body)
- **Letter spacing:** 0.05em on display, 0.14em on uppercase labels

### Type Scale

| Role | Family | Weight | Size | Line Height | Letter Spacing | Token |
|---|---|---|---|---|---|---|
| display | — | 700 | 40px | 1.1 | 0.05em | `--text-display` |
| heading | — | 700 | 24px | 1.2 | 0.05em | `--text-heading` |
| subheading | — | 400 | 18px | 1.3 | 0.05em | `--text-subheading` |
| body | — | 400 | 14px | 1.6 | 0.02em | `--text-body` |
| body-sm | — | 400 | 12px | 1.55 | — | `--text-body-sm` |
| label | — | 700 | 11px | 1.4 | 0.14em | `--text-label` |

## Spacing & Layout

**Base unit:** 4px
**Density:** compact

### Spacing Scale

| Name | Value | Token |
|---|---|---|
| 4 | 4px | `--spacing-4` |
| 8 | 8px | `--spacing-8` |
| 12 | 12px | `--spacing-12` |
| 16 | 16px | `--spacing-16` |
| 24 | 24px | `--spacing-24` |
| 32 | 32px | `--spacing-32` |
| 48 | 48px | `--spacing-48` |
| 64 | 64px | `--spacing-64` |

### Border Radius

| Element | Value |
|---|---|
| cards | 4px |
| buttons | 2px |
| inputs | 2px |
| panels | 8px |

- **Page max-width:** 1280px
- **Section gap:** 64px
- **Card padding:** 20px
- **Element gap:** 12px

## Components

### Neon Button

**Role:** Primary action

Transparent fill, a 2px cyan border, 2px radius, no solid shadow. 12px type at weight 700, uppercase, 0.14em tracking, 10px 24px padding, colored cyan. At rest it carries a 0 0 12px cyan glow. Hover fills 12% cyan and widens the glow to 24px; press pulls the glow back to 6px and raises the fill to 20%. 150ms.

- **Sizes:** padding 10px 24px; label 12px
- **States:** hover: fill 12%, glow 24px; active: glow 6px, fill 20%

### Data Panel

**Role:** Cards and data panels

4% cyan fill, a 1px cyan border at 30%, 4px radius, 20px padding, no shadow. Titles at 18px cyan with a 0 0 8px text glow, body at 14px in 70% white. An 8px corner chamfer via clip-path may sit top-left for a hardware feel. Hover raises the border to 60%, the fill to 8% and adds a 0 0 16px glow.

- **States:** hover: border 60%, fill 8%, glow 16px

### Terminal Input

**Role:** Input and command line

Near-black fill, a 1px cyan border at 40%, 2px radius, 8px 12px padding at 14px monospace. A blinking 1Hz cyan block cursor with step easing sits on the left. Focus takes the border to 100% and adds a 0 0 12px glow.

### Scanline Overlay

**Role:** Full-screen CRT texture

A fixed overlay whose repeating gradient draws a 1px cyan line at 4% every 4px, with pointer-events none. It may sit above or below content as long as clicks pass through, and the whole layer runs at 60% opacity.

### Glitch Heading

**Role:** Glitch headline

Cyan headline text with two pseudo-element copies: one offset -2px in red, one offset 2px in cyan, blended with screen at 70% opacity. They jitter for 60ms on hover or once every six seconds, and stay still otherwise.

## Do's and Don'ts

### Do

- Express depth as glow; ordinary shadows are banned
- Ground in near black, not pure black
- Radius stays at 8px or below
- Cyan leads, magenta opposes
- Layer a 4px scanline overlay
- Uppercase monospace on wide tracking

### Don't

- No light or white grounds
- No desaturated color
- No ordinary shadows such as shadow-md
- No warm tones beyond alarm red
- No large radii
- No soft or warm design language

## Surfaces

| Level | Name | Value | Purpose |
|---|---|---|---|
| 0 | Near Black | `#0a0a0f` | 页面底 |
| 1 | Panel | `rgba(0,255,255,0.04)` | 卡片与面板（青色调） |
| 2 | Scanline Overlay | `repeating-linear-gradient(0deg, rgba(0,255,255,0.04) 0 1px, transparent 1px 4px)` | 全屏扫描线 |

## Elevation

- **Cyan glow:** `0 0 20px rgba(0,255,255,0.50)`
- **Magenta glow:** `0 0 20px rgba(255,0,255,0.45)`
- **Text glow:** `0 0 8px rgba(0,255,255,0.60)`

## Imagery

Night cityscapes, circuit textures, scanlines and holograms. A photo may be flattened to a high-contrast duotone and overlaid with cyan glow. No daylight photography, soft gradients or warm illustration.

## Layout

Capped at 1280px with 16px padding, sections 64px apart. Full-width data strips and bordered grids are welcome — 1px lines at 20% cyan cut the page into HUD-style zones. Density approaches a heads-up display; information may crowd as long as every block has a glow level.

## Agent Prompt Guide

### Implementation Contract

- Use the requested page, user task and real content as the brief. Implement only the requested scope; identify missing business information instead of inventing data or capabilities.
- Inspect the current project, stack and components first. Reuse its structure, routes, dependencies and components; do not rebuild unrelated pages or features.
- Use the project's breakpoints to adapt columns and spacing for narrow and desktop screens. Preserve hierarchy and prevent accidental horizontal overflow.
- For interactions in scope, support keyboard focus and reduced motion, with applicable disabled, loading, empty and error states.
- Run the project's existing checks after implementation. Report only tests and visual checks actually run, and list unverified behavior.

QUICK COLOR REFERENCE:

- text: `#e0ffff`
- background: `#0a0a0f`
- cyan: `#00ffff`
- magenta: `#ff00ff`
- yellow: `#ffff00`
- border: `rgba(0,255,255,0.30)`

EXAMPLE COMPONENT PROMPTS:

1. Build a neon button: transparent fill, a 2px solid #00ffff border, border-radius 2px, 12px weight 700 uppercase at 0.14em tracking, 10px 24px padding, #00ffff text and box-shadow 0 0 12px rgba(0,255,255,0.5). Hover fills rgba(0,255,255,0.12) and widens the glow to 0 0 24px; active pulls it back to 0 0 6px. The page ground is #0a0a0f with a 4px-spaced cyan scanline layer at 4%.

## Similar Brands

- **Neon Tokyo** — Also neon, though closer to city signage and Japanese typesetting
- **Sci-Fi HUD** — Same machine-interface feel, though that one uses hairlines and data density instead of glow

## Quick Start

```css

:root {
  /* Colors */
  --color-near-black: #0a0a0f;
  --color-neon-cyan: #00ffff;
  --color-neon-magenta: #ff00ff;
  --color-neon-yellow: #ffff00;
  --color-neon-green: #00ff00;
  --color-alarm-red: #ff0506;

  /* Typography — Font Families */
  --font-mono: 'JetBrains Mono', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* Typography — Scale */
  --text-display: 40px;
  --leading-display: 1.1;
  --tracking-display: 0.05em;
  --text-heading: 24px;
  --leading-heading: 1.2;
  --tracking-heading: 0.05em;
  --text-subheading: 18px;
  --leading-subheading: 1.3;
  --tracking-subheading: 0.05em;
  --text-body: 14px;
  --leading-body: 1.6;
  --tracking-body: 0.02em;
  --text-body-sm: 12px;
  --leading-body-sm: 1.55;
  --text-label: 11px;
  --leading-label: 1.4;
  --tracking-label: 0.14em;

  /* Typography — Weights */
  --font-weight-regular: 400;
  --font-weight-bold: 700;

  /* Spacing */
  --spacing-unit: 4px;
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-12: 12px;
  --spacing-16: 16px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-48: 48px;
  --spacing-64: 64px;

  /* Layout */
  --page-max-width: 1280px;
  --section-gap: 64px;
  --card-padding: 20px;
  --element-gap: 12px;
  --density: compact;

  /* Border Radius */
  --radius-cards: 4px;
  --radius-buttons: 2px;
  --radius-inputs: 2px;
  --radius-panels: 8px;

  /* Surfaces */
  --surface-near-black: #0a0a0f;
  --surface-panel: rgba(0,255,255,0.04);
  --surface-scanline-overlay: repeating-linear-gradient(0deg, rgba(0,255,255,0.04) 0 1px, transparent 1px 4px);
}

```

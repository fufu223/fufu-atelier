# Ghibli Style — Style Reference

> A hand-painted sky and meadow in warm green, where everything moves half a beat slower.

**Theme:** light

Ghibli Style comes from animation background art: a sky that fades from pale blue into cream, clouds as a few blurred white shapes, and ground in textured sage. Its core is not color but the trace of the hand — radii run large, edges carry a 2px semi-transparent border, and cards and buttons tilt about 0.8 degrees on hover as if lifted for a look. Every color is warm and low-saturation, and the darkest text is a warm brown (#5a4a3a) rather than black. Motion is slow at 500 to 700ms on an ease-in-out curve, and it allows scale and rotation — organic movement rather than mechanical translation.

## Colors

| Name | Value | Token | Role |
|---|---|---|---|
| Sage | `#7cb9a8` | `--color-sage` | Primary actions and natural semantics — the meadow green that anchors the system. |
| Cream | `#f4e4bc` | `--color-cream` | Cards and horizon, giving the frame a sunlit warmth. |
| Warm Brown | `#5a4a3a` | `--color-warm-brown` | All text and headings — the warm replacement for black. |
| Coral | `#e8a87c` | `--color-coral` | Sunset warmth for badges, prices and highlights. |
| Sky Teal | `#85cdca` | `--color-sky-teal` | Sky and water — the upper half of every gradient. |
| Rose Grey | `#c38d94` | `--color-rose-grey` | Emotional emphasis and character tones, kept to small areas. |

## Typography

### Quicksand — The only face: a rounded sans with loose leading (1.75) so text reads like narration over the image.

- **Substitute:** 'Hiragino Maru Gothic ProN', 'Segoe UI', system-ui, sans-serif
- **Weights:** 400, 500, 600
- **Sizes:** 13, 15, 18, 24, 32, 48
- **Line height:** 1.15 (display), 1.3 (headings), 1.75 (body)
- **Letter spacing:** -0.01em on display, 0.08em on uppercase labels

### Type Scale

| Role | Family | Weight | Size | Line Height | Letter Spacing | Token |
|---|---|---|---|---|---|---|
| display | — | 600 | 48px | 1.15 | -0.01em | `--text-display` |
| heading | — | 600 | 32px | 1.25 | — | `--text-heading` |
| subheading | — | 500 | 24px | 1.35 | — | `--text-subheading` |
| body-lg | — | 400 | 18px | 1.75 | — | `--text-body-lg` |
| body | — | 400 | 15px | 1.75 | — | `--text-body` |
| label | — | 500 | 13px | 1.5 | 0.08em | `--text-label` |

## Spacing & Layout

**Base unit:** 8px
**Density:** airy

### Spacing Scale

| Name | Value | Token |
|---|---|---|
| 8 | 8px | `--spacing-8` |
| 16 | 16px | `--spacing-16` |
| 24 | 24px | `--spacing-24` |
| 32 | 32px | `--spacing-32` |
| 48 | 48px | `--spacing-48` |
| 64 | 64px | `--spacing-64` |
| 96 | 96px | `--spacing-96` |
| 128 | 128px | `--spacing-128` |

### Border Radius

| Element | Value |
|---|---|
| cards | 24px |
| buttons | 999px |
| inputs | 16px |
| icons | 999px |

- **Page max-width:** 1120px
- **Section gap:** 112px
- **Card padding:** 32px
- **Element gap:** 24px

## Components

### Journey Button

**Role:** Primary action

A vertical teal-to-sage gradient, white text, fully rounded at 999px, with a 2px border at 25% primary. 18px type at weight 500, 16px 32px padding, shadow 0 8px 20px at 30% green. Hover lifts 4px, scales 1.01, rotates 0.8 degrees and widens the shadow to 30px; press scales 0.98 and returns the angle to zero. 500ms ease-in-out.

- **Sizes:** padding 16px 32px; label 18px
- **States:** hover: lift 4px, scale 1.01, rotate 0.8deg; active: scale 0.98, rotate 0

### Story Card

**Role:** Content and scene card

A cream-to-amber diagonal gradient at 90% opacity, 24px radius, a 1px border at 45% #d4c49a, 32px padding, 10px blur. The icon tile is a 64px circle on a teal-to-sage gradient with an inner shadow. Hover lifts 6px, rotates the opposite way by 0.8 degrees, scales 1.01 and turns the shadow to 18% green, while the icon scales 1.05 and rotates 6 degrees. 700ms ease-in-out.

### Story Input

**Role:** Forms and writing input

Cream at 60% fill, a 2px border at 40% #d4c49a, 16px radius, 16px 20px padding at 15px in warm brown. Focus turns the border sage and the fill to 80%, over 300ms.

### Cloud Layer

**Role:** Hero clouds and background decoration

Three to five white ellipses at 40% to 60% (2:1 ratio) with a 4px blur, spread across the upper third of the sky gradient without overlapping. No animation, or a very slow drift of 60 seconds or more per cycle.

## Do's and Don'ts

### Do

- Use warm brown instead of black for text
- Ran large: pills for buttons, 24px cards
- Allow 0.8-degree rotation and 1.01 scale on hover
- Motion runs 500 to 700ms on ease-in-out
- Build the scene with a sky gradient and cloud layers
- Body leading at 1.75 so text reads as narration

### Don't

- No pure black and no saturated color
- No sharp corners
- No fast transitions or linear easing
- Never let the clouds merge into one mass
- No tech-flavored elements in the scene
- Do not rely on shadow as the main layering device

## Surfaces

| Level | Name | Value | Purpose |
|---|---|---|---|
| 0 | Sky to Cream | `linear-gradient(#87ceeb, #b4e4f5, #f4e4bc)` | 首屏天空 |
| 1 | Cream Card | `#f4e4bc` | 卡片与面板 |

## Elevation

- **Card:** `0 8px 30px rgba(90,74,58,0.06)`
- **Card hover:** `0 16px 40px rgba(124,185,168,0.18)`
- **Button:** `0 8px 20px rgba(124,185,168,0.30)`

## Imagery

Hand-drawn illustration and animation background art: sky, meadow, cottage, clouds. A 5% to 10% paper or watercolor grain may overlay. No sharp photography, 3D renders or saturated blocks.

## Layout

Capped at 1120px with 24px padding, sections 112px apart. The hero is a full-bleed sky gradient with the headline sitting high and open sky below it. Content runs two or three cards wide, with up to 8px of vertical offset for a handmade feel.

## Agent Prompt Guide

### Implementation Contract

- Use the requested page, user task and real content as the brief. Implement only the requested scope; identify missing business information instead of inventing data or capabilities.
- Inspect the current project, stack and components first. Reuse its structure, routes, dependencies and components; do not rebuild unrelated pages or features.
- Use the project's breakpoints to adapt columns and spacing for narrow and desktop screens. Preserve hierarchy and prevent accidental horizontal overflow.
- For interactions in scope, support keyboard focus and reduced motion, with applicable disabled, loading, empty and error states.
- Run the project's existing checks after implementation. Report only tests and visual checks actually run, and list unverified behavior.

QUICK COLOR REFERENCE:

- text: `#5a4a3a`
- background: `#f4e4bc`
- card: `rgba(244,228,188,0.9)`
- primary: `#7cb9a8`
- sky: `#85cdca`
- accent: `#e8a87c`

EXAMPLE COMPONENT PROMPTS:

1. Build a Ghibli-style card: cream-to-amber 135-degree gradient at 90% opacity, 24px radius, 1px rgba(212,196,154,0.45) border, 32px padding, backdrop-blur 10px, shadow 0 8px 30px rgba(90,74,58,0.06). A 64px circular icon tile in a teal-to-sage gradient sits top-left. Hover applies translateY(-6px) rotate(-0.8deg) scale(1.01) and shifts the shadow to rgba(124,185,168,0.18), over 700ms ease-in-out.

## Similar Brands

- **Natural Organic** — Also warm and handmade, though Ghibli leans into illustration and narrative
- **Cottagecore** — Same pastoral semantics, more nostalgic and more ornamented

## Quick Start

```css

:root {
  /* Colors */
  --color-sage: #7cb9a8;
  --color-cream: #f4e4bc;
  --color-warm-brown: #5a4a3a;
  --color-coral: #e8a87c;
  --color-sky-teal: #85cdca;
  --color-rose-grey: #c38d94;

  /* Typography — Font Families */
  --font-sans: 'Quicksand', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* Typography — Scale */
  --text-display: 48px;
  --leading-display: 1.15;
  --tracking-display: -0.01em;
  --text-heading: 32px;
  --leading-heading: 1.25;
  --text-subheading: 24px;
  --leading-subheading: 1.35;
  --text-body-lg: 18px;
  --leading-body-lg: 1.75;
  --text-body: 15px;
  --leading-body: 1.75;
  --text-label: 13px;
  --leading-label: 1.5;
  --tracking-label: 0.08em;

  /* Typography — Weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;

  /* Spacing */
  --spacing-unit: 8px;
  --spacing-8: 8px;
  --spacing-16: 16px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-48: 48px;
  --spacing-64: 64px;
  --spacing-96: 96px;
  --spacing-128: 128px;

  /* Layout */
  --page-max-width: 1120px;
  --section-gap: 112px;
  --card-padding: 32px;
  --element-gap: 24px;
  --density: airy;

  /* Border Radius */
  --radius-cards: 24px;
  --radius-buttons: 999px;
  --radius-inputs: 16px;
  --radius-icons: 999px;

  /* Surfaces */
  --surface-sky-to-cream: linear-gradient(#87ceeb, #b4e4f5, #f4e4bc);
  --surface-cream-card: #f4e4bc;
}

```

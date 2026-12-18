# Fufu Atelier

![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Skill Standard](https://img.shields.io/badge/Agent_Skill-fufu--atelier-6366f1?style=flat-square)
![Clients](https://img.shields.io/badge/Clients-DSH_%7C_Codex_%7C_Antigravity_%7C_Claude_Code-0ea5e9?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.1.0-f59e0b?style=flat-square)

[简体中文](README.md) · **English**

**Fufu Atelier** is a cross-client AI frontend design workflow (`Agent Skill` + multi-client MCP adapters + desktop/mobile headless browser QA). Instead of letting coding agents improvise dated admin templates from memory, it enforces a disciplined loop: **pick one primary style → lock tokens in `DESIGN.md` → build with audited open-source resources → inspect real `1440px` and `390px` screenshots**.

## Key Capabilities

- **Multi-Style Design Routing**: Covers SaaS dashboards, developer tools, cyberpunk game sites, anime/editorial portals, brand landing pages, and portfolios via [StyleKit](https://github.com/AnxForever/stylekit) (154 curated styles) and real-world references.
- **7 Hard Anti-Noise Rules**: Bans emoji-as-icons (uses Lucide / Iconify), bans CSS-drawn fake illustrations, caps decorative effects at 1 per page, enforces aspect-ratio preservation, and forbids mixing incompatible component libraries.
- **Cross-Client Compatibility**: Ships ready-to-use adapters and a zero-dependency installer for **DSH, Codex, Antigravity, Claude Code, and Cursor**.
- **True `390px` Mobile CDP Verification**: Includes [`scripts/cdp-screenshot.ps1`](scripts/cdp-screenshot.ps1) using Chrome DevTools Protocol (`Emulation.setDeviceMetricsOverride`) to bypass the ~500px Win32 Chromium minimum window width and verify `scrollWidth <= clientWidth`.

## Dynamic Redesign Tiering (`L1 / L2 / L3`)

To prevent legacy page refactors from collapsing into shallow CSS-only re-skinning, `fufu-atelier` dynamically selects a tier based on user intent (never hardcoded):

| Tier | Trigger Intent | Weights (IA / Interaction / Tokens / Cleanup) | Rule |
|---|---|---|---|
| **`L1 · Re-skin / Light Fix`** | Explicit simple fix, "keep layout", palette/dark-mode swap, or `L1` | `10% / 30% / 60%` | **Routes to L1**: preserves existing DOM skeleton and fixes visual tokens or noise |
| **`L2 · Redesign`** *(default for refactors)* | "Redesign / modernize this old page" without layout lock | **`45% / 25% / 20% / 10%`** | Overrides upstream "reuse structure" hints, diagnoses 3+ structural flaws first, refactors at least 3 of 4 structural areas, and passes a grayscale wireframe diff check |
| **`L3 · Re-architect`** | "Rebuild flows / merge or split pages" or `L3` | `50% / 30% / 15% / 5%` | Full information-architecture and workflow restructuring |

## Benchmark Showcase

| Example | StyleKit Slug | Desktop (`1440px`) | Mobile (`390px`) |
|---|---|---|---|
| **PulseDiff Admin** ([`examples/admin/`](examples/admin/index.html)) | `linear-style` | ![admin-desktop](examples/showcase/admin-desktop.png) | ![admin-mobile](examples/showcase/admin-mobile.png) |
| **ZERO://PROTOCOL Game** ([`examples/game/`](examples/game/index.html)) | `cyberpunk-neon` | ![game-desktop](examples/showcase/game-desktop.png) | ![game-mobile](examples/showcase/game-mobile.png) |
| **Kaze no Eki Anime** ([`examples/anime/`](examples/anime/index.html)) | `ghibli-style` | ![anime-desktop](examples/showcase/anime-desktop.png) | ![anime-mobile](examples/showcase/anime-mobile.png) |

## Quick Start

```bash
git clone https://github.com/fufu223/fufu-atelier.git
cd fufu-atelier

# Install the Skill into ~/.agents/skills, ~/.codex/skills, and ~/.claude/skills
node scripts/install.mjs --target=all

# Verify repository integrity
npm run verify
```

Client-specific MCP setup guides live in [`adapters/`](adapters/):
- **DSH**: [`adapters/dsh/README.md`](adapters/dsh/README.md) (`cordis.patch.yml`)
- **Codex**: [`adapters/codex/README.md`](adapters/codex/README.md) (`config.mcp.toml`)
- **Antigravity**: [`adapters/antigravity/README.md`](adapters/antigravity/README.md) (`mcp_config.json`)
- **Claude Code / Cursor**: [`adapters/claude-code/README.md`](adapters/claude-code/README.md) (`.mcp.json`)

## Documentation & License

- [Open-Source Resource Audit (20 Repositories)](docs/resource-audit.md)
- [3-Page Benchmark Report](docs/benchmark-report.md)
- [Contributing Guide](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)
- Licensed under the [MIT License](LICENSE). Third-party libraries referenced in `docs/resource-audit.md` remain under their respective licenses (e.g., check Commons Clause restrictions on optional resources before commercial reuse).

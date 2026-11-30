# Design System and UI Specification

## Direction

High-trust dark fintech analytics: deep navy canvas, restrained emerald signal color, crisp translucent borders, compact spacing and layered cards. The implementation uses Tailwind utility classes with custom tokens in `src/app/globals.css`.

## Color tokens

| Role | CSS token | Value |
| --- | --- | --- |
| Main canvas | `--canvas` | `#070d1d` |
| Card surface | `--surface` | `#0f172a` |
| Raised surface | `--surface-raised` | `#131e3a` |
| Default subtle border | `--border` | `rgba(148, 163, 184, 0.12)` |
| Primary / SAFE accent | `--accent` | `#10b981` |
| Accent hover | `--accent-hover` | `#059669` |
| RISKY / amber | `--risk` | `#f59e0b` |
| TRAP / rose | `--trap` | `#f43f5e` |
| Primary text | `--text` | `#f8fafc` |
| Muted text | `--muted` | `#94a3b8` |
| Subtle text | `--subtle` | `#64748b` |

The theme maps these through Tailwind names such as `bg-canvas`, `bg-surface`, `text-accent`, `text-muted` and `text-trap`. Components also use `border-white/10` and the exact canvas/surface hex values for glass and inset panels.

## Typography and numeric readouts

`src/app/layout.tsx` loads Plus Jakarta Sans into `--font-sans` and JetBrains Mono into `--font-mono` through `next/font/google`. Use Jakarta for headings/body. Use `font-mono tabular-nums` for every currency amount, percentage, order count and financial metric so columns remain aligned during slider changes. `formatINR` in `src/lib/utils.ts` formats rupee amounts in the Indian numbering system.

## Component patterns

- **Navbar:** sticky, translucent navy, blur, bottom border; compact SVG drop/profit mark, desktop anchor links and emerald CTA.
- **Hero:** small emerald pill, concise heading/subtitle and radial emerald/indigo ambient glow; calculator follows immediately.
- **Calculator:** 12-column grid from `lg`, input console spans 5 columns and dashboard 7. Stacks on smaller screens. Category pills, 2×2 core input grid, custom RTO slider and inset three-column logistics controls.
- **Slider:** slim dark track with emerald glowing thumb; WebKit and Firefox thumb/track selectors and visible keyboard focus treatment are in `globals.css`.
- **Verdict/dashboard:** SAFE emerald, RISKY amber and TRAP rose; hero net profit, delivered/RTO cards, per-delivered profit, single-RTO bleed, break-even RTO/CPA and revenue/cost rows. Current code uses cards and rows, not a stacked cost bar.
- **Vault:** emerald outlined free sample with monospaced public stats and PDF/calculator actions; four separate dark locked cards with public teaser metrics and dummy redaction bars.
- **Pricing:** one plan only; deliverables beside a bordered Telegram/checkout card on desktop, stacked on mobile.
- **FAQ/footer/confirmation:** bordered accordion with rotating chevron, concise anchor footer, and centered single-column payment follow-up card.

## Responsive behavior

The page uses Tailwind `sm`, `md`, `lg` and `xl` breakpoints. Main navigation is hidden below `md`; the calculator changes from stacked panels to `lg:grid-cols-12`; product teasers expand from one column to two and then four locked-card columns. Keep the two-column core inputs and compact controls usable at 375px, and preserve calculator visibility directly below the hero on laptop viewports.

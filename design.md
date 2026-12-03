# Design System and UI Specification

## Direction

Margin Drops opens in Light Mode with a slate canvas, white cards and restrained emerald accents. Dark Mode uses deep navy surfaces and brighter status colors. The theme toggle sits beside Join VIP in the navbar and is also available on the payment confirmation page. It saves the choice in `localStorage` under `margindrops-theme`. An inline script applies a saved Dark Mode choice before rendering either static page. The operating system theme has no effect on the default.

## Color tokens

| Role | CSS token | Light Mode | Dark Mode |
| --- | --- | --- | --- |
| Page canvas | `--canvas` | `#F8FAFC` | `#090D16` |
| Card surface | `--surface` | `#FFFFFF` | `#111827` |
| Inset panel | `--inset` | `#F1F5F9` | `#0B0F17` |
| Card border | `--line` | `#E2E8F0` | `rgba(255, 255, 255, 0.08)` |
| Card shadow | `--card-shadow` | `0 1px 3px rgba(15, 23, 42, 0.05)` | `0 16px 50px rgba(0, 0, 0, 0.2)` |
| Primary text | `--text` | `#0F172A` | `#F8FAFC` |
| Secondary text | `--secondary` | `#475569` | `#CBD5E1` |
| Muted text | `--muted` | `#64748B` | `#94A3B8` |
| Primary / SAFE accent and hover | `--accent`, `--accent-hover` | `#059669`, `#047857` | `#10B981`, `#34D399` |
| SAFE badge text, background and border | `--accent-ink`, `--accent-soft`, `--accent-line` | `#047857`, `#ECFDF5`, `#A7F3D0` | `#6EE7B7`, emerald tint, translucent emerald border |
| RISKY accent | `--risk` | `#D97706` | `#F59E0B` |
| RISKY badge text, background and border | `--risk-ink`, `--risk-soft`, `--risk-line` | `#92400E`, `#FFFBEB`, `#FDE68A` | `#FCD34D`, amber tint, translucent amber border |
| TRAP accent | `--trap` | `#E11D48` | `#F43F5E` |
| TRAP badge text, background and border | `--trap-ink`, `--trap-soft`, `--trap-line` | `#BE123C`, `#FFF1F2`, `#FECDD3` | `#FDA4AF`, rose tint, translucent rose border |
| Slider track | `--range-track` | `#CBD5E1` | `#1E293B` |

Tailwind v4 maps the tokens in `src/app/globals.css` to utilities such as `bg-canvas`, `bg-surface`, `border-line`, `text-accent-ink` and `shadow-card`. The `dark:` variant follows the `.dark` class on the root element.

## Typography and numeric readouts

`src/app/layout.tsx` loads Plus Jakarta Sans into `--font-sans` and JetBrains Mono into `--font-mono` through `next/font/google`. Use Jakarta for headings/body. Use `font-mono tabular-nums` for every currency amount, percentage, order count and financial metric so columns remain aligned during slider changes. `formatINR` in `src/lib/utils.ts` formats rupee amounts in the Indian numbering system.

## Component patterns

- **Navbar.** The sticky backdrop uses translucent white in Light Mode and navy in Dark Mode. The toggle shows a Moon in Light Mode and a Sun in Dark Mode.
- **Hero.** A small emerald pill sits above the heading and subtitle, with a radial emerald and indigo glow behind the section.
- **Calculator:** 12-column grid from `lg`, input console spans 5 columns and dashboard 7. Stacks on smaller screens. Category pills, 2×2 core input grid, custom RTO slider and inset three-column logistics controls.
- **Slider.** The themed track and emerald thumb use WebKit and Firefox selectors with hover and keyboard focus rings.
- **Verdict and dashboard.** Emerald, amber and rose distinguish SAFE, RISKY and TRAP. A stacked bar and labeled amounts show product cost, ad spend, forward shipping and packaging, and reverse shipping using the existing calculator totals.
- **Vault.** An emerald-bordered free sample includes monospaced public stats and PDF and calculator actions. Four locked cards show public teaser metrics and redacted placeholders.
- **Pricing.** The plan deliverables sit beside the Telegram checkout card on desktop and stack on mobile.
- **FAQ/footer/confirmation:** bordered accordion with rotating chevron, concise anchor footer, and centered single-column payment follow-up card.

## Responsive behavior

The page uses Tailwind `sm`, `md`, `lg` and `xl` breakpoints. Main navigation is hidden below `md`; the calculator changes from stacked panels to `lg:grid-cols-12`; product teasers expand from one column to two and then four locked-card columns. Keep the two-column core inputs and compact controls usable at 375px, and preserve calculator visibility directly below the hero on laptop viewports.

# Engineering, Security and AI-Agent Rules

## Architecture guardrails

- Keep v1 a static export: `output: "export"`. Do not add server actions, API routes, middleware/proxy behavior, runtime Node services or backend dependencies without an explicit v2 decision.
- Preserve App Router structure and `images.unoptimized: true` for static hosting.
- Any `useSearchParams()` call must remain under a React `<Suspense>` boundary. The current `SearchParamBridge` boundary is inside `src/components/CodCalculator.tsx`.
- Read the Next.js guidance in `node_modules/next/dist/docs/` before changing Next APIs/config. Preserve the instructions in `AGENTS.md`.

## Security and privacy

- Never place real IndiaMART supplier names, phone numbers, WhatsApp numbers or private Meta Ad Library URLs in `src/data/products.json`, client components, static HTML, public assets or hidden/blurred UI.
- Treat every value in `src/data/products.json`, `public/` and rendered HTML as public. CSS blur, opacity, conditional styling or hidden DOM are not access control.
- Keep only safe teaser details and numeric calculator presets in the client bundle. Paid dossiers belong in the private Telegram delivery flow, not the static export.
- The static `/thank-you` page is not proof of payment. Do not build entitlement decisions around visiting it.

## Math, config and UI integrity

- Do not change formulas in `src/lib/codMath.ts` without checking the 3-in-1 Red Light Scalp Massager regression anchor in `memory.md` and zero-delivery, non-finite, clamp and empty-field behavior.
- Keep brand, price, Razorpay URL, Telegram handle/DM URL and sample PDF path in `src/lib/config.ts`; UI components should consume those exports rather than duplicate live external URLs.
- Render financial amounts through `formatINR` where appropriate. Currency, percentages and order counts must use `font-mono tabular-nums`.
- Preserve accessible labels, keyboard focus, `aria-expanded`/`aria-controls` on the FAQ and the calculator’s usable 375px layout.

## Workflow and verification

- Keep documentation aligned with actual files and behavior. Update `memory.md` and `tracker.md` when decisions or milestones change.
- After application-code changes, run `npm run lint` and `npm run build`; verify `out/index.html`, `out/thank-you.html` and public sample assets are generated.
- After product-data changes, scan both JSON and rendered output for supplier/contact details and private ad URLs.
- For documentation-only changes, do not modify `src/`, `public/`, `next.config.ts` or `package.json` unless separately requested.

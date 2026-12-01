# System and Code Architecture

## Runtime shape

```text
GitHub repository
      │  npm run build
      ▼
Next.js static export: out/
      │  deploy static files
      ▼
Cloudflare Pages ─────── Browser
                           ├─ static HTML/CSS/JS and public assets
                           ├─ calculator math and query-string sharing
                           └─ links out to Razorpay and Telegram
                                  │
                 Razorpay Payment Page → /thank-you → manual Telegram invite
```

The exported site has no application server. `/thank-you` is a public static route; it does not prove that a payment occurred. The payment and invite process is external/manual until a future backend is deliberately added.

## Stack and commands

`package.json` identifies `margin-drops` v0.1.0, with Next.js 16.4.6, React/React DOM 19.3.0, `lucide-react` ^1.84.0, `clsx` ^2.1.1 and `tailwind-merge` ^3.7.1. Dev dependencies: `@tailwindcss/turbopack` 4.3.3, Tailwind CSS 4.3.3, ESLint ^9, `eslint-config-next` 16.4.6, TypeScript ^5, `@types/node` ^20 and React type packages ^19.

- `npm run dev` — local Next.js development server.
- `npm run lint` — ESLint.
- `npm run build` — type-check and static export to `out/`.
- `npm start` — Next.js server mode; it is not the static deployment path.

`next.config.ts` sets `output: "export"`, `images.unoptimized: true`, and the CSS transform rule for `@tailwindcss/turbopack`.

## Repository map

### `src/`

```text
src/
├─ app/
│  ├─ favicon.ico                 App favicon
│  ├─ globals.css                 Tailwind import, design tokens, range slider and global styles
│  ├─ layout.tsx                  Root layout, fonts and SEO/social metadata
│  ├─ page.tsx                    Home page composition and compact hero
│  └─ thank-you/
│     └─ page.tsx                 Static post-payment instructions; noindex metadata
├─ components/
│  ├─ CodCalculator.tsx           Calculator state, query sync, math dashboard and share actions
│  ├─ FaqSection.tsx              Client-side accessible FAQ accordion
│  ├─ Footer.tsx                  Footer navigation, brand mark and disclaimer
│  ├─ Navbar.tsx                  Sticky navigation and pricing anchor CTA
│  ├─ PricingSection.tsx          Single-plan ₹499 checkout and deliverables
│  └─ ProductTeasers.tsx          Free sample, four redacted teasers and preset event
├─ data/
│  └─ products.json               Public teaser data and numeric calculator presets
├─ lib/
│  ├─ codMath.ts                  Pure COD/RTO calculations and URL/share helpers
│  ├─ config.ts                   Brand, price, payment, Telegram and sample-PDF settings
│  └─ utils.ts                    `cn` and INR formatting helpers
└─ types/
   └─ product.ts                  Product JSON TypeScript shape
```

### `public/`

```text
public/
├─ file.svg, globe.svg, next.svg, vercel.svg, window.svg   Starter assets; not used by current page composition
└─ samples/
   ├─ README.md                     Identifies the current sample PDF
   ├─ air-blower-dossier.pdf         Archived sample PDF
   └─ red-light-scalp-massager.pdf   Current public one-page sample
```

## COD math module

`src/lib/codMath.ts` exports `CodInputs`, `CodMetrics`, `DEFAULT_COD_INPUTS`, `CATEGORY_RTO_PRESETS`, `calculateCodMetrics`, `serializeInputsToQuery`, `parseInputsFromQuery` and `buildShareSummaryText`.

The 3-in-1 Red Light Scalp Massager defaults use ₹950 sourcing, ₹2,849 selling price, ₹250 CPA, ₹80 forward shipping, ₹75 reverse shipping, ₹20 packaging, 25% RTO and 100 orders. See `memory.md` for the expected results. Non-finite numeric inputs fall back to defaults; RTO is clamped to 0–80 and total orders have a minimum of 1.

With `r = rtoPercent / 100`:

```text
deliveredOrders        = totalOrders × (1 − r)
rtoOrders              = totalOrders × r
totalRevenue           = deliveredOrders × sellingPrice
totalCogs              = deliveredOrders × sourcingCost
totalAdSpend           = totalOrders × adCpa
totalForwardAndPack    = totalOrders × (forwardShipping + packagingCost)
totalReverseShipping   = rtoOrders × reverseShipping
totalCosts             = totalCogs + totalAdSpend + totalForwardAndPack + totalReverseShipping
totalNetProfit         = totalRevenue − totalCosts
netProfitPerDelivered  = totalNetProfit / deliveredOrders, or 0 when deliveredOrders is 0
profitMarginPercent    = totalNetProfit / totalRevenue × 100, or 0 when totalRevenue is 0
singleRtoBleed         = adCpa + forwardShipping + packagingCost + reverseShipping
deliveredContribution  = sellingPrice − sourcingCost − adCpa − forwardShipping − packagingCost
ordersToRecoverOneRto  = singleRtoBleed / deliveredContribution when contribution > 0, else null
```

Break-even RTO is 0 when `sellingPrice − sourcingCost + reverseShipping <= 0`; otherwise it is the 0–100 clamp of `(sellingPrice − sourcingCost − adCpa − forwardShipping − packagingCost) / (sellingPrice − sourcingCost + reverseShipping) × 100`. Break-even CPA is `(1 − r) × (sellingPrice − sourcingCost) − forwardShipping − packagingCost − r × reverseShipping`.

Verdict: SAFE when net profit per delivered order is at least 250 and break-even RTO exceeds current RTO by at least 8 percentage points; otherwise RISKY when profit per delivered order is positive; otherwise TRAP.

Query keys, in serialization order: `cost`, `sell`, `cpa`, `fwd`, `rev`, `pkg`, `rto`, `orders`. Missing/invalid values use defaults; normalized input values are serialized. The summary helper builds plain text for sharing with the supplied URL.

## Client communication and static requirements

- `ProductTeasers.tsx` dispatches `window.dispatchEvent(new CustomEvent("margin-drops:load-preset", { detail: product.calcPreset }))` for the unlocked sample.
- `CodCalculator.tsx` listens for that typed event, merges the preset into current inputs, updates the URL, then scrolls to `#calculator`.
- `SearchParamBridge` reads `useSearchParams()` inside a local `<Suspense fallback={null}>` boundary, parses query inputs, syncs the calculator and canonicalizes the query with `router.replace`.
- Keep `/thank-you` static. Its page metadata sets `robots: { index: false, follow: false }`.

## Security and zero-leak model

`src/data/products.json` is shipped to browsers. It contains public product names, teaser ranges, ad-age labels, estimated margins, generic notes and numeric presets only. It must never contain real supplier names/contact details or private Meta Ad Library URLs. Locked teasers use placeholder bullets in the UI; CSS blur or hidden DOM content is not protection because static bundles and HTML are inspectable. The free PDF under `public/` is also publicly downloadable.

## Deployment target

Planned path: GitHub → Cloudflare Pages, build command `npm run build`, output directory `out`, then attach the purchased domain and configure DNS/HTTPS. Cloudflare’s current Pages pricing docs state static asset requests are free and unlimited: [Pages pricing](https://developers.cloudflare.com/pages/functions/pricing/). Vercel documents Hobby as personal/non-commercial only: [Hobby plan](https://vercel.com/docs/plans/hobby). Pricing and terms can change; verify Cloudflare commercial eligibility and current limits before launch. No deployment is configured in this repository yet.

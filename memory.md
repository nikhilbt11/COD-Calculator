# Margin Drops — Project Memory

## Brand and operating snapshot

- Brand: **Margin Drops**. Current in-app price: **₹499/month**.
- Intended delivery: private Telegram channel. The owner reports that Restrict Saving Content is enabled; the setting is external to this repo.
- The owner reports that the custom domain has been purchased. DNS, live deployment and HTTPS are not represented in app code.
- Current config: `RAZORPAY_PAYMENT_URL = "https://rzp.io/l/YOUR_PAYMENT_LINK"` (still a placeholder); `TELEGRAM_HANDLE = "@nikhil_cod"`; `TELEGRAM_DM_URL = "https://t.me/nikhil_cod"`; `FREE_SAMPLE_PDF_PATH = "/samples/red-light-scalp-massager.pdf"`.
- The sample PDF currently exists at `public/samples/red-light-scalp-massager.pdf` and is copied to `out/samples/red-light-scalp-massager.pdf` on build.

## Decisions and rationale

1. **Static Next.js for v1:** The lead magnet and calculator need no login, stored data or server computation. Static export keeps the runtime small and avoids operating a backend before subscriber demand justifies it. Keep the formulas in the browser and share inputs in the URL.
2. **Cloudflare Pages target:** The project emits static `out/` files. Cloudflare currently documents static asset requests as free and unlimited; this is the cost rationale for the intended ₹0/month static-hosting setup, excluding domain registration and optional services. The current Vercel Hobby terms restrict that plan to personal/non-commercial use. The Cloudflare Pages docs reviewed do not explicitly establish commercial eligibility, so verify current terms before launch rather than treating that as confirmed. Sources: [Cloudflare Pages pricing](https://developers.cloudflare.com/pages/functions/pricing/) · [Vercel Hobby plan](https://vercel.com/docs/plans/hobby).
3. **Razorpay Payment Page for v1:** Use a hosted Payment Page, configured externally to collect the buyer’s Telegram username and redirect to `/thank-you`. This avoids custom checkout code and webhooks. The site itself does not verify payment; access is completed manually over Telegram.
4. **Public teaser data only:** `src/data/products.json` is bundled into the static client. Keep only public fields and numeric presets there; never put actual supplier/contact details or private ad proof into data, markup or hidden/blurred elements.

## Verified regression anchor

The 3-in-1 Red Light Scalp Massager defaults use ₹950 sourcing, ₹2,849 selling price, ₹250 CPA, ₹80 forward shipping, ₹75 reverse shipping, ₹20 packaging, 25% RTO and 100 orders.

Expected results are 75 delivered orders, 25 RTO orders, ₹2,13,675 revenue, ₹1,05,550 net profit, ₹1,407.33 net profit per delivered order, 49.4% net margin, ₹425 single RTO bleed, 78.47% break-even RTO and a `SAFE` verdict. Preserve this benchmark when changing `src/lib/codMath.ts`.

## Current documentation and repo notes

- `README.md` is still the generic create-next-app starter and mentions Geist; actual app fonts are Plus Jakarta Sans and JetBrains Mono.
- `AGENTS.md` says to read the installed Next.js docs under `node_modules/next/dist/docs/` before editing Next.js APIs/configuration.
- V2 is a proposal gated on 15+ paid subscribers; current subscriber count is not recorded here.

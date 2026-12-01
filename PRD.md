# Margin Drops — Product Requirements

## Product summary

Margin Drops is a ₹499/month subscription to human-verified Indian COD product dossiers delivered through a private Telegram channel. A free, client-side COD and RTO calculator is the lead magnet. The static website previews one unlocked 3-in-1 Red Light Scalp Massager sample and four redacted product teasers.

## Audience and problem

Indian COD dropshippers can lose ad spend, shipping and packaging costs on products whose 22–40% return-to-origin rates erase their margins. Generic spy tools often focus on US or AliExpress products; AI-generated supplier and margin claims may be guesses rather than verified Indian research.

## Conversion funnel

```text
Groups / Telegram / Reels / SEO
  → Free COD & RTO calculator
  → Unlocked 1-page 3-in-1 Red Light Scalp Massager sample + 4 redacted teasers
  → Razorpay Payment Page (₹499/month; configure Telegram username capture)
  → Static /thank-you page
  → Manual Telegram follow-up and single-use private-channel invite
```

The web app does not verify payments or issue invites. The payment link is still a placeholder in `src/lib/config.ts`; the funnel describes the intended launch flow.

## v1 scope — implemented

- Free calculator inputs: sourcing cost, selling price, Meta ad CPA, forward shipping, reverse shipping, packaging, expected RTO percentage and monthly orders.
- Category RTO presets: Gadgets 25%, Beauty & Health 28%, Home & Kitchen 33%, Fashion 40%.
- Live SAFE / RISKY / TRAP verdict, profit and RTO metrics, break-even RTO/CPA, and revenue/cost totals.
- Query-string input sync, copyable share link and WhatsApp-ready summary.
- Product Vault with one unlocked 3-in-1 Red Light Scalp Massager sample, four public-metric teasers, redacted supplier/ad proof and sample-to-calculator preset loading.
- One ₹499/month pricing plan, Telegram links, five-question accordion FAQ, footer and static `/thank-you` route.
- Static Next.js export in `out/`; no account or login is required to use the calculator.

## v1 non-goals

- Backend, database, user authentication or subscriber dashboard.
- Third-party product scraping or runtime APIs.
- Payment verification, webhook processing or automatic Telegram invites.
- Hosting paywalled dossiers in the public web bundle. The free sample PDF is public; paid dossier delivery is intended for Telegram.

## v2 roadmap

**Trigger:** 15+ paid subscribers. Consider an optional backend, MongoDB or PostgreSQL product vault, Razorpay webhooks, watermarked PDFs in R2, and a web-native subscriber dashboard. These are proposals, not current features.

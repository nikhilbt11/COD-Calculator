# Milestones and Launch Tracker

## Completed

- [x] **Part 1:** Next.js static-export scaffold, dark fintech tokens, centralized config, COD/RTO math engine and safe teaser JSON.
- [x] **Part 2:** Sticky navbar, compact hero, interactive calculator, URL sync, share-link and WhatsApp-summary actions.
- [x] **Part 3:** Product Vault, single-plan pricing, FAQ accordion, footer, static `/thank-you` route and SEO metadata.
- [x] Domain purchased (owner-reported; DNS still pending).
- [x] 3-in-1 Red Light Scalp Massager PDF is present at `public/samples/red-light-scalp-massager.pdf` and configured for the free sample download.
- [x] Project documentation suite: `PRD.md`, `architecture.md`, `design.md`, `memory.md`, `rules.md`, `tracker.md`.
- [x] `npm run build` passed after this documentation milestone; exported `/` and `/thank-you` as static routes.

## Pre-launch — next, in order

- [ ] Test the PDF download in a browser on the exported site; confirm the final PDF content is approved for public distribution.
- [ ] Push the repository to GitHub and deploy `npm run build` output (`out/`) on Cloudflare Pages.
- [ ] Confirm Cloudflare Pages commercial eligibility and current free-plan terms; connect custom-domain DNS and verify HTTPS on `/` and `/thank-you`.
- [ ] Create the live Razorpay Payment Page at ₹499/month, add a mandatory Telegram username field, and configure redirect to `https://<domain>/thank-you`.
- [ ] Replace `RAZORPAY_PAYMENT_URL` in `src/lib/config.ts`; verify `@nikhil_cod` and its DM link are the intended production Telegram account.
- [ ] Rebuild and redeploy after live config changes.
- [ ] Run desktop/mobile smoke checks: calculator presets, shared query URL, both copy actions, sample PDF download, Razorpay redirect and `/thank-you` links.

## Post-launch growth

- [ ] Enable Cloudflare Web Analytics.
- [ ] Submit the domain to Google Search Console.
- [ ] Publish organic Reels/Shorts and useful dropshipping-group replies linking to the free calculator.

## Later / scale gate

- [ ] Revisit v2 only after 15+ paid subscribers: optional backend, MongoDB/PostgreSQL vault, Razorpay webhooks, watermarked R2 PDFs and subscriber dashboard.

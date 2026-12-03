import { ArrowUpRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { PRICE_INR, RAZORPAY_PAYMENT_URL, TELEGRAM_DM_URL, TELEGRAM_HANDLE } from "@/lib/config";

const deliverables = [
  "5 human-verified 1-page Indian COD product dossiers (PDF)",
  "Active Meta Ad Library proof (running 10+ days in India)",
  "Verified IndiaMART TrustSEAL suppliers & real sourcing cost",
  "Pre-calculated 25% RTO & break-even CPA math",
  "3-second Hinglish video ad hooks & Amazon 1-star defect warnings",
];

export function PricingSection() {
  return (
    <section id="pricing" tabIndex={-1} aria-labelledby="pricing-heading" className="scroll-mt-24 border-t border-line bg-canvas px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-ink">One focused membership</p>
          <h2 id="pricing-heading" className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Stop Burning Ad Spend on RTO Traps</h2>
          <p className="mt-3 text-sm leading-6 text-muted">Get practical, India-specific product research and the numbers to judge each opportunity before you spend on ads.</p>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-2xl border border-line bg-surface shadow-card lg:grid-cols-[1.2fr_.8fr]">
          <div className="p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary">What You Get Every Month</p>
            <ul className="mt-5 space-y-4">
              {deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-5 text-secondary">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent-line bg-accent-soft text-accent-ink">
                    <Check aria-hidden="true" className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-line bg-inset p-5 sm:p-8 lg:border-l lg:border-t-0">
            <div className="rounded-2xl border border-accent-line bg-gradient-to-b from-accent-soft to-transparent p-5 sm:p-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-inset px-3 py-1.5 text-[10px] font-medium text-secondary">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-accent-ink" /> Private Telegram Channel
              </span>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono tabular-nums text-4xl font-semibold tracking-tight text-foreground">₹{PRICE_INR}</span>
                <span className="text-sm text-secondary">/ month</span>
              </div>
              <p className="mt-2 text-xs text-secondary">Costs less than the loss of <span className="font-mono tabular-nums">2</span> returned COD parcels.</p>

              <a
                href={RAZORPAY_PAYMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg primary-action px-4 py-3 text-sm font-semibold transition"
              >
                Join Margin Drops — <span className="font-mono tabular-nums">₹{PRICE_INR}/mo</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>

              <a
                href={TELEGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-xs text-secondary transition hover:border-accent-line hover:text-foreground"
              >
                <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" /> Have a question? DM on Telegram <span className="font-mono tabular-nums">{TELEGRAM_HANDLE}</span>
              </a>
              <p className="mt-4 text-center text-[10px] leading-5 text-secondary">
                Instant single-use Telegram invite after payment • Cancel anytime • No generic AI lists
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
    <section id="pricing" tabIndex={-1} aria-labelledby="pricing-heading" className="scroll-mt-24 border-t border-white/[0.07] bg-[#070D1D] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">One focused membership</p>
          <h2 id="pricing-heading" className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Stop Burning Ad Spend on RTO Traps</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">Get practical, India-specific product research and the numbers to judge each opportunity before you spend on ads.</p>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_24px_80px_rgba(0,0,0,.28)] lg:grid-cols-[1.2fr_.8fr]">
          <div className="p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">What You Get Every Month</p>
            <ul className="mt-5 space-y-4">
              {deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-5 text-slate-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300">
                    <Check aria-hidden="true" className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/[0.08] bg-[#0B1428] p-5 sm:p-8 lg:border-l lg:border-t-0">
            <div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-b from-emerald-400/[0.07] to-transparent p-5 sm:p-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium text-slate-300">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-300" /> Private Telegram Channel
              </span>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono tabular-nums text-4xl font-semibold tracking-tight text-white">₹{PRICE_INR}</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <p className="mt-2 text-xs text-slate-400">Costs less than the loss of <span className="font-mono tabular-nums">2</span> returned COD parcels.</p>

              <a
                href={RAZORPAY_PAYMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
              >
                Join Margin Drops — <span className="font-mono tabular-nums">₹{PRICE_INR}/mo</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>

              <a
                href={TELEGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] px-4 py-2.5 text-xs text-slate-300 transition hover:border-white/20 hover:text-white"
              >
                <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" /> Have a question? DM on Telegram <span className="font-mono tabular-nums text-slate-400">{TELEGRAM_HANDLE}</span>
              </a>
              <p className="mt-4 text-center text-[10px] leading-5 text-slate-500">
                Instant single-use Telegram invite after payment <span className="text-slate-700">•</span> Cancel anytime <span className="text-slate-700">•</span> No generic AI lists
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

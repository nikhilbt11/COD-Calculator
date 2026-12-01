import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2 } from "lucide-react";
import { BRAND_NAME, TELEGRAM_DM_URL, TELEGRAM_HANDLE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Payment Received — Claim Your Access | Margin Drops",
  robots: { index: false, follow: false },
};

const steps = [
  {
    title: "Save Your Receipt",
    body: "Take a screenshot of your Razorpay or UPI payment confirmation.",
  },
  {
    title: "Message on Telegram",
    body: <>Send your payment receipt screenshot to <strong className="font-semibold text-slate-200">{TELEGRAM_HANDLE}</strong> using the button below.</>,
    note: "New to Telegram or don't have a @username? Download the free Telegram app, sign up with your mobile number in 30 seconds, and tap the button below—no @username required.",
  },
  {
    title: "Unlock the Private Channel",
    body: <>We’ll send you a single-use invite to the <strong className="font-semibold text-slate-200">{BRAND_NAME}</strong> Telegram channel with this month’s <span className="font-mono tabular-nums">5</span> verified dossiers.</>,
  },
];

export default function ThankYouPage() {
  return (
    <main className="hero-glow flex min-h-screen flex-col bg-canvas px-4 py-6 sm:px-6 sm:py-8">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-tight text-white">{BRAND_NAME}</Link>
        <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.05] px-3 py-1 text-[10px] font-medium text-emerald-200">Secure checkout follow-up</span>
      </header>

      <div className="flex flex-1 items-center justify-center py-10">
        <section className="w-full max-w-xl rounded-2xl border border-white/10 bg-surface p-5 shadow-[0_24px_80px_rgba(0,0,0,.32)] sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.09] text-emerald-300">
            <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
          </div>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">Payment received</p>
          <h1 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">Payment Received! Claim Your Margin Drops Access</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Complete these quick steps and we’ll connect your payment to your private channel invite.</p>

          <ol className="mt-6 space-y-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3 rounded-xl border border-white/[0.07] bg-[#0B1325] p-3.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300">
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-200"><span className="mr-1.5 font-mono tabular-nums text-emerald-400">0{index + 1}</span>{step.title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{step.body}</p>
                  {step.note && (
                    <p className="mt-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs leading-5 text-slate-300">
                      {step.note}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <a
            href={TELEGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          >
            DM on Telegram to Claim Access <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <p className="mt-2 text-center font-mono tabular-nums text-xs text-slate-500">{TELEGRAM_HANDLE}</p>

          <div className="mt-5 border-t border-white/[0.07] pt-4">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white">
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Back to COD & RTO Calculator
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

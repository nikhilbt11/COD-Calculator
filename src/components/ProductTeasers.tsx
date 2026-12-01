"use client";

import { ArrowRight, Calculator, Download, LockKeyhole, ShieldCheck } from "lucide-react";
import { PricingLink } from "@/components/PricingLink";
import productData from "@/data/products.json";
import { FREE_SAMPLE_PDF_PATH } from "@/lib/config";
import type { Product } from "@/types/product";

const products = productData as Product[];
const sampleProduct = products.find((product) => product.isUnlocked);
const lockedProducts = products.filter((product) => !product.isUnlocked);

function loadPreset(product: Product) {
  if (!product.calcPreset) return;
  window.dispatchEvent(
    new CustomEvent<Partial<NonNullable<Product["calcPreset"]>>>("margin-drops:load-preset", {
      detail: product.calcPreset,
    }),
  );
}

function LockedProductCard({ product }: { product: Product }) {
  return (
    <article className="flex min-h-full flex-col rounded-2xl border border-white/[0.09] bg-surface p-4 shadow-[0_12px_36px_rgba(0,0,0,.16)] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[9px] font-medium text-slate-400">
          {product.category}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-rose-400/15 bg-rose-400/[0.05] px-2 py-1 text-[9px] font-semibold text-rose-200/90">
          <LockKeyhole aria-hidden="true" className="h-2.5 w-2.5" /> Telegram VIP Only
        </span>
      </div>

      <h3 className="mt-3 min-h-10 text-sm font-semibold leading-5 text-white">{product.name}</h3>
      <dl className="mt-3 space-y-2 border-t border-white/[0.06] pt-3">
        <PublicMetric label="Active Meta Ads" value={product.activeMetaAds} />
        <PublicMetric label="Sourcing range" value={product.sourcingRange ?? "—"} />
        <PublicMetric label="Selling price" value={product.sellingPrice} />
        {product.estimatedNetProfit && (
          <PublicMetric label="Est. net profit" value={product.estimatedNetProfit} accent />
        )}
      </dl>

      <div className="mt-4 space-y-2 rounded-lg border border-white/[0.06] bg-[#090F1E] p-3" aria-label="VIP supplier and ad proof redacted">
        <p className="truncate text-[9px] text-slate-600">
          IndiaMART Supplier: <span className="font-mono tracking-[0.18em] text-slate-500">••••••••••••</span> (TrustSEAL)
        </p>
        <p className="truncate text-[9px] text-slate-600">
          Meta Ad Library Proof: <span className="font-mono tracking-[0.18em] text-slate-500">••••••••••</span>
        </p>
      </div>

      <PricingLink
        className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-3 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
      >
        Unlock in VIP — ₹499/mo <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
      </PricingLink>
    </article>
  );
}

function PublicMetric({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-3 text-[10px]">
      <dt className="text-slate-500">{label}</dt>
      <dd className={`text-right font-mono tabular-nums ${accent ? "text-emerald-300" : "text-slate-300"}`}>{value}</dd>
    </div>
  );
}

export function ProductTeasers() {
  if (!sampleProduct) return null;

  return (
    <section id="vault" className="scroll-mt-24 border-t border-white/[0.07] bg-[#080F20]/70 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" /> Monthly Verified Dossiers
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Products That Actually Beat 25% RTO
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Every dossier is manually checked for active 10+ day Indian Meta ads, verified IndiaMART TrustSEAL suppliers, and real 25% RTO unit economics.
          </p>
        </div>

        <article className="relative mt-8 overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-400/[0.08] via-surface to-surface p-4 shadow-[0_18px_60px_rgba(16,185,129,.08)] sm:p-6">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/40 to-transparent" />
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-emerald-200">
                  Free Sample • Unlocked
                </span>
                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[9px] text-slate-400">
                  {sampleProduct.category}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">{sampleProduct.name}</h3>
              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
                <SampleMetric label="Active Ads" value={sampleProduct.activeMetaAds} />
                <SampleMetric label="Sourcing" value={sampleProduct.sourcing ?? "—"} />
                <SampleMetric label="Selling Price" value={sampleProduct.sellingPrice} />
                <SampleMetric label="Est. Net Profit @ 25% RTO" value={sampleProduct.estimatedNetProfit ?? "—"} accent />
              </div>
            </div>
            <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto lg:min-w-[225px] lg:flex-col">
              <a
                href={FREE_SAMPLE_PDF_PATH}
                download="Margin-Drops-Red-Light-Scalp-Massager-Dossier.pdf"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
              >
                <Download aria-hidden="true" className="h-4 w-4" /> Download Free 1-Page PDF
              </a>
              <button
                type="button"
                onClick={() => loadPreset(sampleProduct)}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-emerald-300/30 hover:bg-white/[0.06]"
              >
                <Calculator aria-hidden="true" className="h-4 w-4" /> Test in Calculator
              </button>
            </div>
          </div>
        </article>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {lockedProducts.map((product) => <LockedProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}

function SampleMetric({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] text-slate-500">{label}</p>
      <p className={`mt-1 truncate font-mono tabular-nums text-sm font-semibold ${accent ? "text-emerald-300" : "text-white"}`}>{value}</p>
    </div>
  );
}

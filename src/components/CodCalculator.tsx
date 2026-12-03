"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  RotateCcw,
  Share2,
  XOctagon,
} from "lucide-react";
import {
  calculateCodMetrics,
  CATEGORY_RTO_PRESETS,
  DEFAULT_COD_INPUTS,
  parseInputsFromQuery,
  serializeInputsToQuery,
  type CodInputs,
  type CodMetrics,
} from "@/lib/codMath";
import { buildShareSummaryText } from "@/lib/codMath";
import { formatINR } from "@/lib/utils";

/** Part 3 can dispatch this event from a product card to load a calculator preset:
 * window.dispatchEvent(new CustomEvent("margin-drops:load-preset", { detail: product.calcPreset }))
 */
declare global {
  interface WindowEventMap {
    "margin-drops:load-preset": CustomEvent<Partial<CodInputs>>;
  }
}

type MoneyField = "sourcingCost" | "sellingPrice" | "adCpa" | "forwardShipping" | "reverseShipping" | "packagingCost";

function NumberField({
  label,
  value,
  onChange,
  currency = true,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  currency?: boolean;
  min?: number;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <span className="relative flex h-10 items-center rounded-lg border border-slate-300 bg-white transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 dark:border-white/10 dark:bg-slate-900/80 dark:focus-within:border-accent">
        {currency && (
          <span className="pointer-events-none absolute left-3 font-mono tabular-nums text-sm text-muted">₹</span>
        )}
        <input
          type="number"
          min={min}
          step={1}
          inputMode="decimal"
          value={Number.isFinite(value) ? value : 0}
          onChange={(event) => {
            const raw = event.currentTarget.value;
            const next = raw === "" ? min : Number(raw);
            onChange(Number.isFinite(next) ? Math.max(min, next) : min);
          }}
          className={`h-full w-full min-w-0 bg-transparent py-2 font-mono tabular-nums text-sm text-slate-900 outline-none dark:text-white ${currency ? "pl-7 pr-3" : "px-3"}`}
          aria-label={label}
        />
      </span>
    </label>
  );
}

const presetLabels: Record<keyof typeof CATEGORY_RTO_PRESETS, string> = {
  Gadgets: "Gadgets",
  "Beauty & Health": "Beauty & Health",
  "Home & Kitchen": "Home & Kitchen",
  Fashion: "Fashion",
};

function SearchParamBridge({ onSync }: { onSync: (inputs: CodInputs) => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();

  useEffect(() => {
    const parsed = parseInputsFromQuery(new URLSearchParams(queryString));
    onSync(parsed);
    const canonicalQuery = serializeInputsToQuery(parsed);
    if (canonicalQuery !== `?${queryString}`) {
      router.replace(`${pathname}${canonicalQuery}${window.location.hash}`, { scroll: false });
    }
  }, [onSync, pathname, queryString, router]);

  return null;
}

export function CodCalculator() {
  const router = useRouter();
  const pathname = usePathname();
  const [inputs, setInputs] = useState<CodInputs>(DEFAULT_COD_INPUTS);
  const inputsRef = useRef(inputs);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copyState, setCopyState] = useState<{
    action: "link" | "summary";
    success: boolean;
  } | null>(null);

  const applyInputs = useCallback(
    (next: CodInputs) => {
      inputsRef.current = next;
      setInputs(next);
      const hash = typeof window === "undefined" ? "" : window.location.hash;
      router.replace(`${pathname}${serializeInputsToQuery(next)}${hash}`, { scroll: false });
      setCopyState(null);
    },
    [pathname, router],
  );

  const syncInputsFromQuery = useCallback((next: CodInputs) => {
    inputsRef.current = next;
    setInputs(next);
    setCopyState(null);
  }, []);

  useEffect(() => {
    const handlePreset = (event: WindowEventMap["margin-drops:load-preset"]) => {
      applyInputs({ ...inputsRef.current, ...event.detail });
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("margin-drops:load-preset", handlePreset);
    return () => {
      window.removeEventListener("margin-drops:load-preset", handlePreset);
    };
  }, [applyInputs]);

  const metrics = useMemo(() => calculateCodMetrics(inputs), [inputs]);

  const updateInput = <K extends keyof CodInputs>(key: K, value: CodInputs[K]) => {
    applyInputs({ ...inputsRef.current, [key]: value });
  };

  const resetDefaults = () => {
    applyInputs(DEFAULT_COD_INPUTS);
  };

  const showCopyFeedback = (action: "link" | "summary", success: boolean) => {
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    setCopyState({ action, success });
    feedbackTimer.current = setTimeout(() => setCopyState(null), 2000);
  };

  useEffect(
    () => () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    },
    [],
  );

  const copyShareLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}${serializeInputsToQuery(inputs)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showCopyFeedback("link", true);
    } catch {
      showCopyFeedback("link", false);
    }
  };

  const copyWhatsAppSummary = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}${serializeInputsToQuery(inputs)}`;
    const summary = buildShareSummaryText(inputs, metrics, shareUrl);
    try {
      await navigator.clipboard.writeText(summary);
      showCopyFeedback("summary", true);
    } catch {
      showCopyFeedback("summary", false);
    }
  };

  const verdictStyle = {
    SAFE: {
      Icon: CheckCircle2,
      label: "SAFE TO SCALE",
      insight: `Healthy ${formatINR(metrics.netProfitPerDelivered)} profit per delivered order — RTO has ${Math.max(0, metrics.breakEvenRtoPercent - inputs.rtoPercent).toFixed(1)}% headroom before break-even.`,
    },
    RISKY: {
      Icon: AlertTriangle,
      label: "TIGHT MARGIN — RISKY",
      insight: "Profitable, but thin buffer — a small CPA or RTO spike will wipe margins.",
    },
    TRAP: {
      Icon: XOctagon,
      label: "RTO TRAP — SKIP",
      insight: `You lose ${formatINR(Math.abs(metrics.totalNetProfit))} per ${inputs.totalOrders} orders (${formatINR(metrics.singleRtoBleed)} single RTO bleed) — do not scale at this RTO/CPA.`,
    },
  }[metrics.verdict];

  const VerdictIcon = verdictStyle.Icon;
  const borderTone = {
    SAFE: "border-accent-line bg-accent-soft text-accent-ink",
    RISKY: "border-risk-line bg-risk-soft text-risk-ink",
    TRAP: "border-trap-line bg-trap-soft text-trap-ink",
  }[metrics.verdict];

  return (
    <>
    <Suspense fallback={null}>
      <SearchParamBridge onSync={syncInputsFromQuery} />
    </Suspense>
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
      <section className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5 lg:col-span-5" aria-labelledby="inputs-heading">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-ink">Input console</p>
            <h2 id="inputs-heading" className="mt-1 text-base font-semibold text-foreground">Product economics</h2>
          </div>
          <span className="rounded-md border border-line bg-inset px-2 py-1 font-mono tabular-nums text-[10px] text-secondary">INR · MONTHLY</span>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-muted">Category RTO benchmark</p>
          <div className="grid grid-cols-2 gap-2">
            {(Object.entries(CATEGORY_RTO_PRESETS) as [keyof typeof CATEGORY_RTO_PRESETS, number][]).map(([category, rate]) => {
              const active = inputs.rtoPercent === rate;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => updateInput("rtoPercent", rate)}
                  aria-pressed={active}
                  className={`flex min-h-9 items-center justify-between gap-2 rounded-lg border px-2.5 text-left text-[11px] transition sm:text-xs ${active ? "border-accent-line bg-accent-soft text-accent-ink" : "border-line bg-inset text-secondary hover:border-accent-line hover:text-foreground"}`}
                >
                  <span>{presetLabels[category]}</span>
                  <span className="shrink-0 font-mono tabular-nums">{rate}%</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3">
          <NumberField label="Sourcing Cost (₹)" value={inputs.sourcingCost} onChange={(value) => updateInput("sourcingCost", value)} />
          <NumberField label="Selling Price (₹)" value={inputs.sellingPrice} onChange={(value) => updateInput("sellingPrice", value)} />
          <NumberField label="Meta Ad CPA (₹)" value={inputs.adCpa} onChange={(value) => updateInput("adCpa", value)} />
          <NumberField label="Monthly Orders" value={inputs.totalOrders} onChange={(value) => updateInput("totalOrders", value)} currency={false} min={1} />
        </div>

        <div className="mt-4 rounded-xl border border-line bg-inset p-3.5">
          <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-2">
            <div>
              <label htmlFor="rto-slider" className="block text-xs font-medium text-secondary">Expected RTO Rate</label>
              <span className="mt-0.5 inline-block text-[10px] text-secondary">
                Break-Even Limit: <span className="font-mono tabular-nums">{metrics.breakEvenRtoPercent.toFixed(1)}%</span>
              </span>
            </div>
            <output htmlFor="rto-slider" className="font-mono tabular-nums text-2xl font-semibold tracking-tight text-accent-ink">{inputs.rtoPercent}%</output>
          </div>
          <input
            id="rto-slider"
            type="range"
            min={0}
            max={80}
            step={1}
            value={inputs.rtoPercent}
            onChange={(event) => updateInput("rtoPercent", Number(event.currentTarget.value))}
            className="mt-2"
            aria-label="Expected RTO rate"
          />
          <div className="flex justify-between font-mono tabular-nums text-[10px] text-secondary">
            <span>0%</span><span>25%</span><span>50%</span><span>80%</span>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-line bg-inset p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold text-secondary">Logistics & packaging</p>
            <p className="text-[10px] text-secondary">Defaults <span className="font-mono tabular-nums">₹80 / ₹75 / ₹15</span></p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {([
              ["Forward Ship ₹", "forwardShipping"],
              ["RTO Reverse ₹", "reverseShipping"],
              ["Packaging ₹", "packagingCost"],
            ] as [string, MoneyField][]).map(([label, key]) => (
              <NumberField key={key} label={label} value={inputs[key]} onChange={(value) => updateInput(key, value)} />
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <button type="button" onClick={resetDefaults} className="inline-flex items-center gap-1.5 rounded-md py-1 text-xs text-muted transition hover:text-foreground">
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> Reset to Sample (Scalp Massager)
          </button>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5 lg:col-span-7" aria-labelledby="dashboard-heading">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Live analysis</p>
            <h2 id="dashboard-heading" className="mt-1 text-base font-semibold text-foreground">Profit dashboard</h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> LIVE</span>
        </div>

        <div className={`rounded-xl border p-3.5 ${borderTone}`}>
          <div className="flex items-center gap-2">
            <VerdictIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
            <h3 className="text-xs font-bold tracking-wide">{verdictStyle.label}</h3>
          </div>
          <p className="mt-2 font-mono tabular-nums text-[11px] leading-5 text-secondary sm:text-xs">{verdictStyle.insight}</p>
        </div>

        <div className="mt-3 rounded-xl border border-accent-line bg-gradient-to-br from-accent-soft to-transparent p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Net Profit</p>
          <p className={`mt-1 font-mono tabular-nums text-3xl font-semibold tracking-tight sm:text-4xl ${metrics.totalNetProfit >= 0 ? "text-accent-ink" : "text-trap-ink"}`}>
            {formatINR(metrics.totalNetProfit)}
          </p>
          <p className="mt-1 font-mono tabular-nums text-[11px] text-muted">Across {metrics.deliveredOrders.toLocaleString("en-IN")} delivered orders</p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <MetricCard label="Delivered Orders" value={metrics.deliveredOrders.toLocaleString("en-IN")} detail={`of ${inputs.totalOrders.toLocaleString("en-IN")} total`} />
          <MetricCard label="RTO Orders" value={metrics.rtoOrders.toLocaleString("en-IN")} detail={`${inputs.rtoPercent}% of monthly orders`} tone="amber" />
          <MetricCard label="Profit / Delivered" value={formatINR(metrics.netProfitPerDelivered)} detail={`${metrics.profitMarginPercent.toFixed(1)}% net margin`} tone={metrics.netProfitPerDelivered >= 0 ? "green" : "rose"} />
          <MetricCard label="Single RTO Bleed" value={formatINR(metrics.singleRtoBleed)} detail="Ad + forward + reverse + pack" tone="rose" />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl border border-line bg-inset p-3">
          <div>
            <p className="text-[10px] text-secondary">Break-even RTO</p>
            <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-foreground">{metrics.breakEvenRtoPercent.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-[10px] text-secondary">Break-even CPA</p>
            <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-foreground">{formatINR(metrics.breakEvenCpa)}</p>
          </div>
          <div className="col-span-2 flex justify-between border-t border-line pt-2 text-[10px] text-secondary">
            <span>Total revenue</span><span className="font-mono tabular-nums">{formatINR(metrics.totalRevenue)}</span>
          </div>
          <div className="col-span-2 flex justify-between text-[10px] text-secondary">
            <span>Total costs</span><span className="font-mono tabular-nums">{formatINR(metrics.totalCosts)}</span>
          </div>
          <CostBreakdown metrics={metrics} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <button type="button" onClick={copyShareLink} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-inset px-2.5 py-2 text-[11px] font-medium text-secondary transition hover:border-accent-line hover:text-foreground sm:flex-none sm:px-3 sm:text-xs">
            <Share2 aria-hidden="true" className="h-3.5 w-3.5" />
            {copyState?.action === "link" ? (copyState.success ? "Copied!" : "Copy failed") : "Copy Share Link"}
          </button>
          <button type="button" onClick={copyWhatsAppSummary} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-inset px-2.5 py-2 text-[11px] font-medium text-secondary transition hover:border-accent-line hover:text-foreground sm:flex-none sm:px-3 sm:text-xs">
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            {copyState?.action === "summary" ? (copyState.success ? "Copied!" : "Copy failed") : "Copy WhatsApp Summary"}
          </button>
          <span aria-live="polite" className="w-full text-[10px] text-muted sm:ml-auto sm:w-auto">Inputs sync to the share URL</span>
        </div>
      </section>
    </div>
    </>
  );
}

function CostBreakdown({ metrics }: { metrics: CodMetrics }) {
  const costs = [
    { label: "Product cost", amount: metrics.totalCogs, color: "bg-slate-600 dark:bg-slate-400" },
    { label: "Ad spend", amount: metrics.totalAdSpend, color: "bg-indigo-600 dark:bg-indigo-400" },
    { label: "Forward + pack", amount: metrics.totalForwardAndPack, color: "bg-risk" },
    { label: "Reverse shipping", amount: metrics.totalReverseShipping, color: "bg-trap" },
  ];
  const showBar = Number.isFinite(metrics.totalCosts) && metrics.totalCosts > 0
    && costs.every(({ amount }) => amount >= 0);

  return (
    <figure className="col-span-2 border-t border-line pt-2">
      <figcaption className="text-[10px] font-semibold text-secondary">Cost breakdown</figcaption>
      {showBar && (
        <div aria-hidden="true" className="mt-2 flex h-2 overflow-hidden rounded-full">
          {costs.map(({ label, amount, color }) => (
            <span key={label} className={color} style={{ width: `${(amount / metrics.totalCosts) * 100}%` }} />
          ))}
        </div>
      )}
      <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] text-secondary">
        {costs.map(({ label, amount, color }) => (
          <div key={label} className="flex flex-wrap items-center justify-between gap-x-1">
            <dt className="inline-flex items-center gap-1">
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-sm ${color}`} />
              {label}
            </dt>
            <dd className="font-mono tabular-nums">{formatINR(amount)}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

function MetricCard({
  label,
  value,
  detail,
  tone = "neutral",
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "neutral" | "green" | "amber" | "rose";
}) {
  const valueColor = {
    neutral: "text-foreground",
    green: "text-accent-ink",
    amber: "text-risk-ink",
    rose: "text-trap-ink",
  }[tone];

  return (
    <div className="min-w-0 rounded-xl border border-line bg-inset p-3">
      <p className="text-[10px] text-secondary">{label}</p>
      <p className={`mt-1 truncate font-mono tabular-nums text-base font-semibold ${valueColor}`}>{value}</p>
      <p className="mt-0.5 truncate font-mono tabular-nums text-[9px] text-secondary">{detail}</p>
    </div>
  );
}

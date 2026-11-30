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
      <span className="mb-1.5 block text-xs font-medium text-slate-400">{label}</span>
      <span className="relative flex h-10 items-center rounded-lg border border-white/10 bg-[#080F20] transition focus-within:border-emerald-500/60 focus-within:ring-2 focus-within:ring-emerald-500/15">
        {currency && (
          <span className="pointer-events-none absolute left-3 font-mono tabular-nums text-sm text-slate-500">₹</span>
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
          className={`h-full w-full min-w-0 bg-transparent py-2 font-mono tabular-nums text-sm text-white outline-none ${currency ? "pl-7 pr-3" : "px-3"}`}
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
    SAFE: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300",
    RISKY: "border-amber-400/25 bg-amber-400/[0.07] text-amber-300",
    TRAP: "border-rose-400/25 bg-rose-400/[0.07] text-rose-300",
  }[metrics.verdict];

  return (
    <>
    <Suspense fallback={null}>
      <SearchParamBridge onSync={syncInputsFromQuery} />
    </Suspense>
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-[0_16px_50px_rgba(0,0,0,.2)] sm:p-5 lg:col-span-5" aria-labelledby="inputs-heading">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">Input console</p>
            <h2 id="inputs-heading" className="mt-1 text-base font-semibold text-white">Product economics</h2>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono tabular-nums text-[10px] text-slate-500">INR · MONTHLY</span>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-slate-400">Category RTO benchmark</p>
          <div className="grid grid-cols-2 gap-2">
            {(Object.entries(CATEGORY_RTO_PRESETS) as [keyof typeof CATEGORY_RTO_PRESETS, number][]).map(([category, rate]) => {
              const active = inputs.rtoPercent === rate;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => updateInput("rtoPercent", rate)}
                  aria-pressed={active}
                  className={`flex min-h-9 items-center justify-between gap-2 rounded-lg border px-2.5 text-left text-[11px] transition sm:text-xs ${active ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200" : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-slate-200"}`}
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

        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0A1224] p-3.5">
          <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-2">
            <div>
              <label htmlFor="rto-slider" className="block text-xs font-medium text-slate-300">Expected RTO Rate</label>
              <span className="mt-0.5 inline-block font-mono tabular-nums text-[10px] text-slate-500">
                Break-Even Limit: <span className="text-slate-300">{metrics.breakEvenRtoPercent.toFixed(1)}%</span>
              </span>
            </div>
            <output htmlFor="rto-slider" className="font-mono tabular-nums text-2xl font-semibold tracking-tight text-emerald-300">{inputs.rtoPercent}%</output>
          </div>
          <input
            id="rto-slider"
            type="range"
            min={0}
            max={80}
            step={1}
            value={inputs.rtoPercent}
            onChange={(event) => updateInput("rtoPercent", Number(event.currentTarget.value))}
            className="mt-4"
            aria-label="Expected RTO rate"
          />
          <div className="mt-2 flex justify-between font-mono tabular-nums text-[10px] text-slate-600">
            <span>0%</span><span>25%</span><span>50%</span><span>80%</span>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#0B1325] p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold text-slate-300">Logistics & packaging</p>
            <p className="text-[10px] text-slate-600">Defaults <span className="font-mono tabular-nums">₹80 / ₹75 / ₹15</span></p>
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
          <button type="button" onClick={resetDefaults} className="inline-flex items-center gap-1.5 rounded-md py-1 text-xs text-slate-400 transition hover:text-white">
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> Reset Defaults
          </button>
          <span className="text-[10px] text-slate-600">Sample: Portable Mini Air Blower</span>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-[0_16px_50px_rgba(0,0,0,.2)] sm:p-5 lg:col-span-7" aria-labelledby="dashboard-heading">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Live analysis</p>
            <h2 id="dashboard-heading" className="mt-1 text-base font-semibold text-white">Profit dashboard</h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.8)]" /> LIVE</span>
        </div>

        <div className={`rounded-xl border p-3.5 ${borderTone}`}>
          <div className="flex items-center gap-2">
            <VerdictIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
            <h3 className="text-xs font-bold tracking-wide">{verdictStyle.label}</h3>
          </div>
          <p className="mt-2 font-mono tabular-nums text-[11px] leading-5 text-slate-300 sm:text-xs">{verdictStyle.insight}</p>
        </div>

        <div className="mt-3 rounded-xl border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.08] to-transparent p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Net Profit</p>
          <p className={`mt-1 font-mono tabular-nums text-3xl font-semibold tracking-tight sm:text-4xl ${metrics.totalNetProfit >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
            {formatINR(metrics.totalNetProfit)}
          </p>
          <p className="mt-1 font-mono tabular-nums text-[11px] text-slate-500">Across {metrics.deliveredOrders.toLocaleString("en-IN")} delivered orders</p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <MetricCard label="Delivered Orders" value={metrics.deliveredOrders.toLocaleString("en-IN")} detail={`of ${inputs.totalOrders.toLocaleString("en-IN")} total`} />
          <MetricCard label="RTO Orders" value={metrics.rtoOrders.toLocaleString("en-IN")} detail={`${inputs.rtoPercent}% of monthly orders`} tone="amber" />
          <MetricCard label="Profit / Delivered" value={formatINR(metrics.netProfitPerDelivered)} detail={`${metrics.profitMarginPercent.toFixed(1)}% net margin`} tone={metrics.netProfitPerDelivered >= 0 ? "green" : "rose"} />
          <MetricCard label="Single RTO Bleed" value={formatINR(metrics.singleRtoBleed)} detail="Ad + forward + reverse + pack" tone="rose" />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl border border-white/[0.07] bg-[#0B1325] p-3">
          <div>
            <p className="text-[10px] text-slate-500">Break-even RTO</p>
            <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-white">{metrics.breakEvenRtoPercent.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Break-even CPA</p>
            <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-white">{formatINR(metrics.breakEvenCpa)}</p>
          </div>
          <div className="col-span-2 flex justify-between border-t border-white/[0.06] pt-2 text-[10px] text-slate-500">
            <span>Total revenue</span><span className="font-mono tabular-nums text-slate-300">{formatINR(metrics.totalRevenue)}</span>
          </div>
          <div className="col-span-2 flex justify-between text-[10px] text-slate-500">
            <span>Total costs</span><span className="font-mono tabular-nums text-slate-300">{formatINR(metrics.totalCosts)}</span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3">
          <button type="button" onClick={copyShareLink} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[11px] font-medium text-slate-300 transition hover:border-emerald-400/30 hover:text-white sm:flex-none sm:px-3 sm:text-xs">
            <Share2 aria-hidden="true" className="h-3.5 w-3.5" />
            {copyState?.action === "link" ? (copyState.success ? "Copied!" : "Copy failed") : "Copy Share Link"}
          </button>
          <button type="button" onClick={copyWhatsAppSummary} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[11px] font-medium text-slate-300 transition hover:border-emerald-400/30 hover:text-white sm:flex-none sm:px-3 sm:text-xs">
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            {copyState?.action === "summary" ? (copyState.success ? "Copied!" : "Copy failed") : "Copy WhatsApp Summary"}
          </button>
          <span aria-live="polite" className="w-full text-[10px] text-slate-600 sm:ml-auto sm:w-auto">Inputs sync to the share URL</span>
        </div>
      </section>
    </div>
    </>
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
    neutral: "text-white",
    green: "text-emerald-300",
    amber: "text-amber-300",
    rose: "text-rose-300",
  }[tone];

  return (
    <div className="min-w-0 rounded-xl border border-white/[0.07] bg-[#0B1325] p-3">
      <p className="text-[10px] text-slate-500">{label}</p>
      <p className={`mt-1 truncate font-mono tabular-nums text-base font-semibold ${valueColor}`}>{value}</p>
      <p className="mt-0.5 truncate font-mono tabular-nums text-[9px] text-slate-600">{detail}</p>
    </div>
  );
}

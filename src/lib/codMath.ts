export type CodInputs = {
  sourcingCost: number;
  sellingPrice: number;
  adCpa: number;
  forwardShipping: number;
  reverseShipping: number;
  packagingCost: number;
  rtoPercent: number;
  totalOrders: number;
};

export type CodMetrics = {
  deliveredOrders: number;
  rtoOrders: number;
  totalRevenue: number;
  totalCogs: number;
  totalAdSpend: number;
  totalForwardAndPack: number;
  totalReverseShipping: number;
  totalCosts: number;
  totalNetProfit: number;
  netProfitPerDelivered: number;
  profitMarginPercent: number;
  singleRtoBleed: number;
  deliveredContribution: number;
  ordersToRecoverOneRto: number | null;
  breakEvenRtoPercent: number;
  breakEvenCpa: number;
  verdict: "SAFE" | "RISKY" | "TRAP";
};

export const DEFAULT_COD_INPUTS: CodInputs = {
  sourcingCost: 460,
  sellingPrice: 1499,
  adCpa: 250,
  forwardShipping: 80,
  reverseShipping: 75,
  packagingCost: 15,
  rtoPercent: 25,
  totalOrders: 100,
};

export const CATEGORY_RTO_PRESETS = {
  Gadgets: 25,
  "Beauty & Health": 28,
  "Home & Kitchen": 33,
  Fashion: 40,
} as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function normalizeInputs(inputs: CodInputs): CodInputs {
  return {
    sourcingCost: Number.isFinite(inputs.sourcingCost) ? inputs.sourcingCost : DEFAULT_COD_INPUTS.sourcingCost,
    sellingPrice: Number.isFinite(inputs.sellingPrice) ? inputs.sellingPrice : DEFAULT_COD_INPUTS.sellingPrice,
    adCpa: Number.isFinite(inputs.adCpa) ? inputs.adCpa : DEFAULT_COD_INPUTS.adCpa,
    forwardShipping: Number.isFinite(inputs.forwardShipping) ? inputs.forwardShipping : DEFAULT_COD_INPUTS.forwardShipping,
    reverseShipping: Number.isFinite(inputs.reverseShipping) ? inputs.reverseShipping : DEFAULT_COD_INPUTS.reverseShipping,
    packagingCost: Number.isFinite(inputs.packagingCost) ? inputs.packagingCost : DEFAULT_COD_INPUTS.packagingCost,
    rtoPercent: clamp(
      Number.isFinite(inputs.rtoPercent) ? inputs.rtoPercent : DEFAULT_COD_INPUTS.rtoPercent,
      0,
      80,
    ),
    totalOrders: Math.max(
      1,
      Number.isFinite(inputs.totalOrders) ? inputs.totalOrders : DEFAULT_COD_INPUTS.totalOrders,
    ),
  };
}

export function calculateCodMetrics(inputs: CodInputs): CodMetrics {
  const normalized = normalizeInputs(inputs);
  const {
    sourcingCost,
    sellingPrice,
    adCpa,
    forwardShipping,
    reverseShipping,
    packagingCost,
    rtoPercent,
    totalOrders,
  } = normalized;
  const r = rtoPercent / 100;
  const deliveredOrders = totalOrders * (1 - r);
  const rtoOrders = totalOrders * r;
  const totalRevenue = deliveredOrders * sellingPrice;
  const totalCogs = deliveredOrders * sourcingCost;
  const totalAdSpend = totalOrders * adCpa;
  const totalForwardAndPack = totalOrders * (forwardShipping + packagingCost);
  const totalReverseShipping = rtoOrders * reverseShipping;
  const totalCosts = totalCogs + totalAdSpend + totalForwardAndPack + totalReverseShipping;
  const totalNetProfit = totalRevenue - totalCosts;
  const netProfitPerDelivered = deliveredOrders > 0 ? totalNetProfit / deliveredOrders : 0;
  const profitMarginPercent = totalRevenue > 0 ? (totalNetProfit / totalRevenue) * 100 : 0;
  const singleRtoBleed = adCpa + forwardShipping + packagingCost + reverseShipping;
  const deliveredContribution = sellingPrice - sourcingCost - adCpa - forwardShipping - packagingCost;
  const ordersToRecoverOneRto =
    deliveredContribution > 0 ? singleRtoBleed / deliveredContribution : null;
  const breakEvenDenominator = sellingPrice - sourcingCost + reverseShipping;
  const breakEvenRtoPercent =
    breakEvenDenominator > 0
      ? clamp(
          ((sellingPrice - sourcingCost - adCpa - forwardShipping - packagingCost) /
            breakEvenDenominator) *
            100,
          0,
          100,
        )
      : 0;
  const breakEvenCpa =
    (1 - r) * (sellingPrice - sourcingCost) -
    forwardShipping -
    packagingCost -
    r * reverseShipping;

  const verdict: CodMetrics["verdict"] =
    netProfitPerDelivered >= 250 && breakEvenRtoPercent - rtoPercent >= 8
      ? "SAFE"
      : netProfitPerDelivered > 0
        ? "RISKY"
        : "TRAP";

  return {
    deliveredOrders,
    rtoOrders,
    totalRevenue,
    totalCogs,
    totalAdSpend,
    totalForwardAndPack,
    totalReverseShipping,
    totalCosts,
    totalNetProfit,
    netProfitPerDelivered,
    profitMarginPercent,
    singleRtoBleed,
    deliveredContribution,
    ordersToRecoverOneRto,
    breakEvenRtoPercent,
    breakEvenCpa,
    verdict,
  };
}

const QUERY_KEYS = {
  sourcingCost: "cost",
  sellingPrice: "sell",
  adCpa: "cpa",
  forwardShipping: "fwd",
  reverseShipping: "rev",
  packagingCost: "pkg",
  rtoPercent: "rto",
  totalOrders: "orders",
} as const satisfies Record<keyof CodInputs, string>;

export function serializeInputsToQuery(inputs: CodInputs): string {
  const normalized = normalizeInputs(inputs);
  const params = new URLSearchParams();
  for (const key of Object.keys(QUERY_KEYS) as (keyof CodInputs)[]) {
    params.set(QUERY_KEYS[key], String(normalized[key]));
  }
  return `?${params.toString()}`;
}

export function parseInputsFromQuery(params: URLSearchParams): CodInputs {
  const parsed = { ...DEFAULT_COD_INPUTS };
  for (const key of Object.keys(QUERY_KEYS) as (keyof CodInputs)[]) {
    const raw = params.get(QUERY_KEYS[key]);
    if (raw === null || raw.trim() === "") continue;
    const value = Number(raw);
    if (Number.isFinite(value)) parsed[key] = value;
  }
  return normalizeInputs(parsed);
}

export function buildShareSummaryText(
  inputs: CodInputs,
  metrics: CodMetrics,
  shareUrl: string,
): string {
  const safeInputs = normalizeInputs(inputs);
  const money = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return [
    "📦 COD Product Profit Check",
    `Selling price: ${money(safeInputs.sellingPrice)}`,
    `Product cost: ${money(safeInputs.sourcingCost)} · Ad CPA: ${money(safeInputs.adCpa)}`,
    `RTO assumption: ${safeInputs.rtoPercent}% · Orders: ${safeInputs.totalOrders}`,
    `Net profit: ${money(metrics.totalNetProfit)} across ${metrics.deliveredOrders} delivered orders`,
    `Profit per delivered order: ${money(metrics.netProfitPerDelivered)} · Verdict: ${metrics.verdict}`,
    shareUrl,
  ].join("\n");
}

import type { CodInputs } from "@/lib/codMath";

export type Product = {
  id: string;
  name: string;
  category: string;
  isUnlocked: boolean;
  activeMetaAds: string;
  sellingPrice: string;
  calcPreset?: CodInputs;
  sourcing?: string;
  sourcingRange?: string;
  estimatedNetProfit?: string;
  rtoRisk?: string;
  lockedNote?: string;
};

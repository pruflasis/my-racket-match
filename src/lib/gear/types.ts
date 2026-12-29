import type { RacketWithRelations } from "@/lib/matcher/types";
import type { PriceTier, ShaftFlex, BalanceType } from "@/types/database";

export interface GearFilterParams {
  query?: string;
  brand?: string;
  priceTier?: PriceTier | "all";
  flex?: ShaftFlex | "all";
  balance?: BalanceType | "all";
  weightU?: string | "all";
  savedOnly?: boolean;
  savedSlugs?: string[];
}

export interface BrandOption {
  slug: string;
  name: string;
  count: number;
}

export interface CategoryWinner {
  racket: RacketWithRelations;
  score: number;
  reasonTh: string;
  reasonEn: string;
}

export interface ComparisonVerdict {
  winners: {
    power: CategoryWinner;
    speed: CategoryWinner;
    control: CategoryWinner;
    comfort: CategoryWinner;
    forgiveness: CategoryWinner;
  };
  recommendations: Array<{
    racket: RacketWithRelations;
    highlightTh: string;
    highlightEn: string;
    summaryTh: string;
    summaryEn: string;
    idealPlayerTh: string;
    idealPlayerEn: string;
  }>;
  overallConclusionTh: string;
  overallConclusionEn: string;
}

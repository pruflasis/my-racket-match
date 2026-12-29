import type { GearItem, Brand, AffiliateLink, PriceTier } from "@/types/database";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced" | "competitive";
export type GameFormat = "singles" | "doubles_rear" | "doubles_front" | "doubles_all";
export type PlayStyle = "attacking" | "all_round" | "speed_control";
export type PlayFrequency = "1_2_days" | "3_4_days" | "5_plus_days";
export type InjuryType = "none" | "wrist" | "elbow" | "shoulder";
export type PreferredWeight = "5u" | "4u" | "3u" | "any";

export interface QuizAnswers {
  experience: ExperienceLevel;
  gameFormat: GameFormat;
  playStyle: PlayStyle;
  frequency: PlayFrequency;
  injuries: InjuryType[];
  preferredWeight: PreferredWeight;
  budget: PriceTier;
}

export interface RacketWithRelations extends GearItem {
  brand?: Brand | null;
  affiliate_links?: AffiliateLink[];
}

export interface RadarMetrics {
  power: number;        // 0 - 100
  speed: number;        // 0 - 100
  control: number;      // 0 - 100
  forgiveness: number;  // 0 - 100
  armComfort: number;   // 0 - 100
}

export interface StringRecommendation {
  modelName: string;
  brand: string;
  gaugeMm: string;
  tensionLbsMin: number;
  tensionLbsMax: number;
  characteristicsTh: string;
  characteristicsEn: string;
  whyTh: string;
  whyEn: string;
}

export interface PlayerTitleResult {
  titleTh: string;
  titleEn: string;
  subtitleTh: string;
  subtitleEn: string;
  tag: string;
}

export interface ScoredRacket {
  racket: RacketWithRelations;
  score: number;
  breakdown: {
    flexScore: number;
    balanceScore: number;
    weightScore: number;
    performanceScore: number;
    penalty: number;
  };
  reasonTh: string;
  reasonEn: string;
  radar: RadarMetrics;
  budgetFallback?: boolean;
}

export interface MatchAnalysisResult {
  playerTitle: PlayerTitleResult;
  bestMatch: ScoredRacket;
  bestValue: ScoredRacket;
  proUpgrade: ScoredRacket;
  stringRecommendation: StringRecommendation;
  hasInjuryRisk: boolean;
  injuryNoticeTh?: string;
  injuryNoticeEn?: string;
  budgetFallbackUsed?: boolean;
  recommendedWeightU: string;
}

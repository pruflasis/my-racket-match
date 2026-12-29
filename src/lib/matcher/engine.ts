import type {
  QuizAnswers,
  RacketWithRelations,
  ScoredRacket,
  RadarMetrics,
  MatchAnalysisResult,
} from "./types";
import type { ShaftFlex, BalanceType, PriceTier } from "@/types/database";
import { recommendStringAndTension, computePlayerTitle } from "./recommender-helpers";
import {
  hasActiveInjury,
  resolveRecommendedWeight,
  buildInjuryNotice,
  buildPersonalizedReason,
  pickWithRoleReason,
} from "./reason-helpers";

export { recommendStringAndTension, computePlayerTitle };

const norm100 = (val: number | null | undefined, def: number) => {
  if (val === null || val === undefined) return def;
  return Math.min(100, Math.max(0, val <= 10 ? val * 10 : val));
};

// Dim 1: Shaft Flex & Stamina (30%)
function computeTargetFlex(answers: QuizAnswers): ShaftFlex {
  const inj = hasActiveInjury(answers);
  if (answers.experience === "beginner" || inj.elbow || inj.shoulder) {
    return answers.experience === "beginner" ? "flexible" : "medium";
  }
  if (answers.frequency === "1_2_days") {
    return answers.playStyle === "attacking" ? "medium" : "flexible";
  }
  if (answers.experience === "competitive" || answers.experience === "advanced") {
    return answers.playStyle === "attacking" || answers.gameFormat === "doubles_rear"
      ? "stiff"
      : "medium";
  }
  return answers.playStyle === "attacking" ? "medium" : "flexible";
}

function scoreFlex(flex: ShaftFlex | null, target: ShaftFlex): number {
  if (!flex) return 70;
  if (flex === target) return 100;
  return target === "medium" || flex === "medium" ? 80 : 48;
}

// Dim 2: Balance & Court Role (25%)
function computeTargetBalance(answers: QuizAnswers): { primary: BalanceType; secondary: BalanceType } {
  if (answers.gameFormat === "doubles_front") {
    return answers.playStyle === "attacking"
      ? { primary: "even", secondary: "head_light" }
      : { primary: "head_light", secondary: "even" };
  }
  if (answers.gameFormat === "doubles_rear") {
    return answers.playStyle === "speed_control"
      ? { primary: "even", secondary: "head_heavy" }
      : { primary: "head_heavy", secondary: "even" };
  }
  if (answers.gameFormat === "singles") {
    if (answers.playStyle === "speed_control") return { primary: "even", secondary: "head_light" };
    if (answers.playStyle === "attacking") return { primary: "head_heavy", secondary: "even" };
    return { primary: "even", secondary: "head_heavy" };
  }
  if (answers.playStyle === "attacking") return { primary: "even", secondary: "head_heavy" };
  if (answers.playStyle === "speed_control") return { primary: "head_light", secondary: "even" };
  return { primary: "even", secondary: "head_light" };
}

function scoreBalance(balance: BalanceType | null, target: { primary: BalanceType; secondary: BalanceType }): number {
  if (!balance) return 70;
  if (balance === target.primary) return 100;
  return balance === target.secondary ? 85 : 55;
}

// Dim 3: Weight & Maneuverability (20%)
function scoreWeight(weightU: string | null, targetWeight: "5u" | "4u" | "3u"): number {
  const w = (weightU || "4U").toUpperCase();
  if (targetWeight === "5u") return w.includes("5U") ? 100 : w.includes("4U") ? 80 : 48;
  if (targetWeight === "4u") return w.includes("4U") ? 100 : 78;
  return w.includes("3U") ? 100 : w.includes("4U") ? 82 : 50;
}

// Dim 4: Skill-Adjusted Performance (25%)
function scorePerformance(racket: RacketWithRelations, answers: QuizAnswers): number {
  const power = norm100(racket.power_score, 82);
  const speed = norm100(racket.speed_score, 84);
  const control = norm100(racket.control_score, 84);
  const forgiveness = norm100(racket.forgiveness_score, 85);

  if (answers.experience === "beginner") return forgiveness * 0.65 + control * 0.2 + speed * 0.15;
  if (answers.playStyle === "attacking" || answers.gameFormat === "doubles_rear") {
    return power * 0.55 + speed * 0.2 + control * 0.15 + forgiveness * 0.1;
  }
  if (answers.playStyle === "speed_control" || answers.gameFormat === "doubles_front") {
    return speed * 0.5 + control * 0.3 + forgiveness * 0.15 + power * 0.05;
  }
  return control * 0.4 + forgiveness * 0.25 + speed * 0.2 + power * 0.15;
}

// Targeted Injury Protection Penalties
function computeInjuryPenalty(racket: RacketWithRelations, answers: QuizAnswers): number {
  const inj = hasActiveInjury(answers);
  const w = (racket.weight_u || "4U").toUpperCase();
  let penalty = 0;
  if (inj.elbow && racket.shaft_flex === "stiff") penalty += 30;
  if (inj.wrist) {
    if (w.includes("3U")) penalty += 25;
    if (racket.balance_type === "head_heavy") penalty += 15;
  }
  if (inj.shoulder) {
    if (racket.shaft_flex === "stiff") penalty += 20;
    if (w.includes("3U") && racket.balance_type === "head_heavy") penalty += 20;
  }
  return Math.min(60, penalty);
}

// 1. Scoring Engine V3
export function computeRacketMatchScore(
  racket: RacketWithRelations,
  answers: QuizAnswers
): { score: number; breakdown: ScoredRacket["breakdown"] } {
  const flexScore = scoreFlex(racket.shaft_flex, computeTargetFlex(answers));
  const balanceScore = scoreBalance(racket.balance_type, computeTargetBalance(answers));
  const weightScore = scoreWeight(racket.weight_u, resolveRecommendedWeight(answers));
  const performanceScore = Math.round(scorePerformance(racket, answers));
  const baseScore = flexScore * 0.3 + balanceScore * 0.25 + weightScore * 0.2 + performanceScore * 0.25;
  const penalty = computeInjuryPenalty(racket, answers);
  const score = Math.round(Math.max(25, Math.min(99, baseScore - penalty)));
  return { score, breakdown: { flexScore, balanceScore, weightScore, performanceScore, penalty } };
}

// 2. Radar Metrics Calculator (0-100)
export function computeRadarMetrics(racket: RacketWithRelations): RadarMetrics {
  const power = norm100(racket.power_score, 82);
  const speed = norm100(racket.speed_score, 84);
  const control = norm100(racket.control_score, 85);
  const forgiveness = norm100(racket.forgiveness_score, 85);

  let comfort = 84;
  if (racket.shaft_flex === "flexible") comfort += 10;
  if (racket.shaft_flex === "stiff") comfort -= 20;
  if (racket.weight_u?.toUpperCase().includes("5U")) comfort += 8;
  if (racket.weight_u?.toUpperCase().includes("3U")) comfort -= 12;
  if (racket.balance_type === "head_light") comfort += 6;
  if (racket.balance_type === "head_heavy") comfort -= 8;

  return { power, speed, control, forgiveness, armComfort: Math.min(98, Math.max(40, comfort)) };
}

const ADJACENT_BUDGET: Record<PriceTier, PriceTier[]> = {
  budget: ["budget", "mid", "high"],
  mid: ["mid", "budget", "high"],
  high: ["high", "mid", "budget"],
};

// 3. Budget-Aware Recommendation Selector
export function selectTopRecommendations(
  sorted: ScoredRacket[],
  answers: QuizAnswers
): {
  bestMatch: ScoredRacket;
  bestValue: ScoredRacket;
  proUpgrade: ScoredRacket;
  budgetFallbackUsed: boolean;
} {
  const priority = ADJACENT_BUDGET[answers.budget];
  const inPreferredBudget = sorted.filter((item) => item.racket.price_tier === answers.budget);

  let rawBest = inPreferredBudget[0];
  let budgetFallbackUsed = false;

  if (!rawBest) {
    budgetFallbackUsed = true;
    for (const tier of priority) {
      const candidate = sorted.find((item) => item.racket.price_tier === tier);
      if (candidate) {
        rawBest = candidate;
        break;
      }
    }
    rawBest = rawBest || sorted[0];
  }

  const others = sorted.filter((item) => item.racket.id !== rawBest.racket.id);
  const valuePool = others.filter(
    (item) => item.racket.price_tier !== "high" && item.racket.price_thb <= rawBest.racket.price_thb + 300
  );
  const rawValue =
    valuePool[0] ||
    others.find((item) => item.racket.price_tier === "budget") ||
    others.find((item) => item.racket.price_tier === "mid") ||
    others[0] ||
    rawBest;

  const remaining = others.filter((item) => item.racket.id !== rawValue.racket.id);
  const rawUpgrade =
    remaining.find((item) => item.racket.price_tier === "high") ||
    remaining[0] ||
    others[0] ||
    rawBest;

  return {
    bestMatch: pickWithRoleReason(rawBest, answers, "best_match", budgetFallbackUsed),
    bestValue: pickWithRoleReason(rawValue, answers, "best_value", false),
    proUpgrade: pickWithRoleReason(rawUpgrade, answers, "pro_upgrade", false),
    budgetFallbackUsed,
  };
}

// 4. Build Final Recommendation Package
export function generateMatchResults(
  rackets: RacketWithRelations[],
  answers: QuizAnswers
): MatchAnalysisResult {
  const scoredRackets: ScoredRacket[] = rackets.map((racket) => {
    const { score, breakdown } = computeRacketMatchScore(racket, answers);
    const radar = computeRadarMetrics(racket);
    const { reasonTh, reasonEn } = buildPersonalizedReason(
      racket,
      score,
      answers,
      breakdown.penalty,
      "best_match"
    );
    return { racket, score, breakdown, reasonTh, reasonEn, radar };
  });

  const sorted = [...scoredRackets].sort((a, b) => b.score - a.score || a.racket.price_thb - b.racket.price_thb);
  const { bestMatch, bestValue, proUpgrade, budgetFallbackUsed } = selectTopRecommendations(sorted, answers);
  const inj = hasActiveInjury(answers);
  const notice = buildInjuryNotice(answers);

  return {
    playerTitle: computePlayerTitle(answers),
    bestMatch,
    bestValue,
    proUpgrade,
    stringRecommendation: recommendStringAndTension(answers),
    hasInjuryRisk: inj.any,
    injuryNoticeTh: notice.th,
    injuryNoticeEn: notice.en,
    budgetFallbackUsed,
    recommendedWeightU: resolveRecommendedWeight(answers).toUpperCase(),
  };
}


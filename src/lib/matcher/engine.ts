import type {
  QuizAnswers,
  RacketWithRelations,
  ScoredRacket,
  RadarMetrics,
  MatchAnalysisResult,
} from "./types";
import type { ShaftFlex, BalanceType } from "@/types/database";
import { recommendStringAndTension, computePlayerTitle } from "./recommender-helpers";

export { recommendStringAndTension, computePlayerTitle };

// 1. Scoring Engine
export function computeRacketMatchScore(
  racket: RacketWithRelations,
  answers: QuizAnswers
): { score: number; breakdown: ScoredRacket["breakdown"] } {
  let targetFlex: ShaftFlex = "medium";
  if (answers.experience === "beginner") {
    targetFlex = "flexible";
  } else if (answers.experience === "competitive" || answers.experience === "advanced") {
    targetFlex = answers.playStyle === "attacking" ? "stiff" : "medium";
  } else {
    targetFlex = answers.playStyle === "attacking" ? "medium" : "flexible";
  }

  let flexScore = 70;
  if (racket.shaft_flex === targetFlex) {
    flexScore = 100;
  } else if (
    (targetFlex === "flexible" && racket.shaft_flex === "medium") ||
    (targetFlex === "stiff" && racket.shaft_flex === "medium") ||
    (targetFlex === "medium" && racket.shaft_flex !== null)
  ) {
    flexScore = 80;
  } else {
    flexScore = 50;
  }

  let targetBalance: BalanceType = "even";
  if (answers.playStyle === "attacking") {
    targetBalance = "head_heavy";
  } else if (answers.playStyle === "speed_control") {
    targetBalance = "head_light";
  } else {
    targetBalance = "even";
  }

  let balanceScore = 70;
  if (racket.balance_type === targetBalance) {
    balanceScore = 100;
  } else if (
    (targetBalance === "even" && racket.balance_type !== null) ||
    (targetBalance !== "even" && racket.balance_type === "even")
  ) {
    balanceScore = 80;
  } else {
    balanceScore = 55;
  }

  const racketWeight = racket.weight_u?.toUpperCase() || "4U";
  let weightScore = 75;
  if (answers.preferredWeight === "any") {
    weightScore = 95;
  } else if (answers.preferredWeight === "5u") {
    weightScore = racketWeight.includes("5U") ? 100 : racketWeight.includes("4U") ? 80 : 50;
  } else if (answers.preferredWeight === "4u") {
    weightScore = racketWeight.includes("4U") ? 100 : 80;
  } else if (answers.preferredWeight === "3u") {
    weightScore = racketWeight.includes("3U") ? 100 : racketWeight.includes("4U") ? 80 : 50;
  }

  const rawForgiveness = racket.forgiveness_score ?? 80;
  const normalizedForgiveness = rawForgiveness <= 10 ? rawForgiveness * 10 : rawForgiveness;
  const forgivenessScore = Math.min(100, Math.max(0, normalizedForgiveness));

  const baseScore =
    flexScore * 0.3 +
    balanceScore * 0.3 +
    weightScore * 0.2 +
    forgivenessScore * 0.2;

  // Injury Penalty Logic (-25 for stiff, -20 for head_heavy 3U)
  let penalty = 0;
  const hasInjuries = answers.injuries.some((inj) =>
    ["wrist", "elbow", "shoulder"].includes(inj)
  );

  if (hasInjuries) {
    if (racket.shaft_flex === "stiff") {
      penalty += 25;
    }
    if (racket.balance_type === "head_heavy" && racketWeight.includes("3U")) {
      penalty += 20;
    }
  }

  const finalScore = Math.round(Math.max(30, Math.min(99, baseScore - penalty)));

  return {
    score: finalScore,
    breakdown: {
      flexScore,
      balanceScore,
      weightScore,
      forgivenessScore,
      penalty,
    },
  };
}

// 2. Radar Metrics Calculator (0-100)
export function computeRadarMetrics(
  racket: RacketWithRelations
): RadarMetrics {
  const norm = (val: number | null | undefined, def: number) => {
    if (val === null || val === undefined) return def;
    return val <= 10 ? val * 10 : Math.min(100, Math.max(0, val));
  };

  const power = norm(racket.power_score, 82);
  const speed = norm(racket.speed_score, 84);
  const control = norm(racket.control_score, 85);
  const forgiveness = norm(racket.forgiveness_score, 85);

  let comfort = 85;
  if (racket.shaft_flex === "flexible") comfort += 10;
  if (racket.shaft_flex === "stiff") comfort -= 20;
  if (racket.weight_u?.includes("5U")) comfort += 8;
  if (racket.weight_u?.includes("3U")) comfort -= 12;
  if (racket.balance_type === "head_light") comfort += 5;
  if (racket.balance_type === "head_heavy") comfort -= 8;

  const armComfort = Math.min(98, Math.max(45, comfort));

  return { power, speed, control, forgiveness, armComfort };
}

const PLAY_STYLE_NAMES: Record<string, { th: string; en: string }> = {
  attacking: {
    th: "สายบุกตบหนัก (Power Attacker)",
    en: "Power Attacker",
  },
  all_round: {
    th: "สายควบคุมรอบคอร์ท (All-Around)",
    en: "All-Around Playmaker",
  },
  speed_control: {
    th: "สายสปีด ดาดเร็ว & โต้กลับ (Speed & Counter)",
    en: "Speed & Counter",
  },
};

// 3. Build Final Recommendation Package
export function generateMatchResults(
  rackets: RacketWithRelations[],
  answers: QuizAnswers
): MatchAnalysisResult {
  const styleInfo = PLAY_STYLE_NAMES[answers.playStyle] || {
    th: answers.playStyle,
    en: answers.playStyle,
  };

  const scoredRackets: ScoredRacket[] = rackets.map((racket) => {
    const { score, breakdown } = computeRacketMatchScore(racket, answers);
    const radar = computeRadarMetrics(racket);

    let reasonTh = `ความเข้ากันได้ ${score}% เหมาะสมกับผู้เล่น${styleInfo.th}`;
    let reasonEn = `${score}% compatibility match for ${styleInfo.en} playstyle`;

    if (breakdown.penalty > 0) {
      reasonTh += " (ปรับลดคะแนนเพื่อความปลอดภัยของข้อต่อและกล้ามเนื้อ)";
      reasonEn += " (Joint protection safety adjustment applied)";
    }

    return { racket, score, breakdown, reasonTh, reasonEn, radar };
  });

  const sorted = [...scoredRackets].sort((a, b) => b.score - a.score);
  const bestMatch = sorted[0];

  const valueCandidates = sorted.filter(
    (item) => item.racket.id !== bestMatch?.racket?.id && item.racket.price_tier !== "high"
  );
  const bestValue = valueCandidates[0] || sorted[1] || bestMatch;

  const upgradeCandidates = sorted.filter(
    (item) =>
      item.racket.id !== bestMatch?.racket?.id &&
      item.racket.id !== bestValue?.racket?.id &&
      item.racket.price_tier === "high"
  );
  const proUpgrade = upgradeCandidates[0] || sorted[2] || sorted[1] || bestMatch;

  const playerTitle = computePlayerTitle(answers);
  const stringRecommendation = recommendStringAndTension(answers);
  const hasInjuryRisk = answers.injuries.some((inj) =>
    ["wrist", "elbow", "shoulder"].includes(inj)
  );

  return {
    playerTitle,
    bestMatch,
    bestValue,
    proUpgrade,
    stringRecommendation,
    hasInjuryRisk,
    injuryNoticeTh: hasInjuryRisk
      ? "ระบบหักคะแนนไม้ก้านแข็งและไม้หัวหนัก 3U เพื่อปกป้องข้อมือและข้อศอกของคุณจากอาการบาดเจ็บเรื้อรัง"
      : undefined,
    injuryNoticeEn: hasInjuryRisk
      ? "Safety penalty applied to stiff and heavy 3U frames to protect your joints and prevent tennis elbow."
      : undefined,
  };
}


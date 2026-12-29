import type {
  QuizAnswers,
  RacketWithRelations,
  ScoredRacket,
} from "./types";
import type { PriceTier } from "@/types/database";

export const COURT_ROLE_LABELS: Record<
  QuizAnswers["gameFormat"],
  { th: string; en: string }
> = {
  singles: { th: "เกมเดี่ยวคุมทั่วคอร์ท", en: "full-court singles" },
  doubles_rear: { th: "เกมคู่บุกท้ายคอร์ท", en: "rear-court doubles attack" },
  doubles_front: { th: "เกมคู่ดักหน้าเน็ต", en: "front-court doubles intercept" },
  doubles_all: { th: "เกมคู่สลับรุกรับรอบคอร์ท", en: "rotational all-court doubles" },
};

const BUDGET_TIER_LABELS: Record<PriceTier, { th: string; en: string }> = {
  budget: { th: "งบประหยัด", en: "budget tier" },
  mid: { th: "งบระดับกลาง", en: "mid-range tier" },
  high: { th: "งบระดับแข่งขัน", en: "flagship tier" },
};

export function hasActiveInjury(answers: QuizAnswers): {
  any: boolean;
  wrist: boolean;
  elbow: boolean;
  shoulder: boolean;
} {
  const wrist = answers.injuries.includes("wrist");
  const elbow = answers.injuries.includes("elbow");
  const shoulder = answers.injuries.includes("shoulder");
  return { any: wrist || elbow || shoulder, wrist, elbow, shoulder };
}

export function resolveRecommendedWeight(answers: QuizAnswers): "5u" | "4u" | "3u" {
  if (answers.preferredWeight !== "any") return answers.preferredWeight;

  const inj = hasActiveInjury(answers);
  if (inj.wrist || inj.shoulder) return "5u";
  if (inj.elbow) return "4u";

  if (answers.gameFormat === "doubles_front") {
    return answers.frequency === "1_2_days" || answers.experience === "beginner"
      ? "5u"
      : "4u";
  }

  if (
    (answers.gameFormat === "singles" || answers.gameFormat === "doubles_rear") &&
    answers.playStyle === "attacking" &&
    (answers.experience === "advanced" || answers.experience === "competitive") &&
    answers.frequency !== "1_2_days"
  ) {
    return "3u";
  }

  if (answers.experience === "beginner" && answers.frequency === "1_2_days") {
    return "5u";
  }

  return "4u";
}

export function buildInjuryNotice(answers: QuizAnswers): { th?: string; en?: string } {
  const inj = hasActiveInjury(answers);
  if (!inj.any) return {};

  const partsTh: string[] = [];
  const partsEn: string[] = [];

  if (inj.elbow) {
    partsTh.push("ข้อศอก (หักไม้ก้านแข็ง -30 และล็อกความตึงเอ็นไม่เกิน 21–23 lbs)");
    partsEn.push("elbow (stiff shaft -30, tension capped at 21–23 lbs)");
  }
  if (inj.wrist) {
    partsTh.push("ข้อมือ (หักไม้ 3U -25 และหัวหนัก -15)");
    partsEn.push("wrist (3U -25, head-heavy -15)");
  }
  if (inj.shoulder) {
    partsTh.push("หัวไหล่ (หักก้านแข็ง -20 และ 3U หัวหนัก -20)");
    partsEn.push("shoulder (stiff shaft -20, 3U head-heavy -20)");
  }

  return {
    th: `ระบบเปิดโหมดปกป้องจุดเจ็บ: ${partsTh.join(" • ")}`,
    en: `Targeted joint protection active: ${partsEn.join(" • ")}`,
  };
}

export function buildPersonalizedReason(
  racket: RacketWithRelations,
  score: number,
  answers: QuizAnswers,
  penalty: number,
  roleTag: "best_match" | "best_value" | "pro_upgrade",
  budgetFallback = false
): { reasonTh: string; reasonEn: string } {
  const court = COURT_ROLE_LABELS[answers.gameFormat];
  const inj = hasActiveInjury(answers);
  const budgetLabel = BUDGET_TIER_LABELS[answers.budget];

  const piecesTh: string[] = [`เข้ากันได้ ${score}% สำหรับ${court.th}`];
  const piecesEn: string[] = [`${score}% match for ${court.en}`];

  if (answers.frequency === "1_2_days" && racket.shaft_flex !== "stiff") {
    piecesTh.push("ก้านช่วยส่งแรงลดความล้าแขนสำหรับคนตี 1–2 วัน/สัปดาห์");
    piecesEn.push("easy-flex shaft reduces fatigue for 1–2 sessions/week");
  }

  if (roleTag === "best_value") {
    piecesTh.push("สเปกใกล้เคียงตัวหลักในราคาคุ้มค่ากว่า");
    piecesEn.push("similar performance at a higher value price point");
  } else if (roleTag === "pro_upgrade") {
    piecesTh.push("ตัวท็อปเกรดแข่งขันเพื่ออัปเกรดความเสถียรหน้าไม้");
    piecesEn.push("flagship tour build for higher frame stability and precision");
  } else if (budgetFallback) {
    piecesTh.push(`ไม่พบรุ่นใน${budgetLabel.th} จึงคัดรุ่นใกล้เคียงที่คุ้มสุดให้แทน`);
    piecesEn.push(`no model found in ${budgetLabel.en}; showing closest high-score fallback`);
  } else {
    piecesTh.push(`คัดตรงตาม${budgetLabel.th}ที่คุณเลือก`);
    piecesEn.push(`best performer within your selected ${budgetLabel.en}`);
  }

  if (penalty > 0) {
    const spotsTh = [inj.elbow && "ข้อศอก", inj.wrist && "ข้อมือ", inj.shoulder && "หัวไหล่"].filter(Boolean);
    const spotsEn = [inj.elbow && "elbow", inj.wrist && "wrist", inj.shoulder && "shoulder"].filter(Boolean);
    piecesTh.push(`(ปรับลดคะแนนเพื่อเซฟ${spotsTh.join("/")})`);
    piecesEn.push(`(safety penalty applied to protect ${spotsEn.join("/")})`);
  } else if (inj.any) {
    piecesTh.push("และเป็นมิตรต่อข้อต่อจุดที่คุณกังวล");
    piecesEn.push("and gentle on your flagged joints");
  }

  return { reasonTh: piecesTh.join(" · "), reasonEn: piecesEn.join(" · ") };
}

export function pickWithRoleReason(
  item: ScoredRacket,
  answers: QuizAnswers,
  roleTag: "best_match" | "best_value" | "pro_upgrade",
  budgetFallback = false
): ScoredRacket {
  const { reasonTh, reasonEn } = buildPersonalizedReason(
    item.racket,
    item.score,
    answers,
    item.breakdown.penalty,
    roleTag,
    budgetFallback
  );
  return { ...item, reasonTh, reasonEn, budgetFallback };
}

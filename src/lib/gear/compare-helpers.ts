import { computeRadarMetrics } from "@/lib/matcher/engine";
import type { RacketWithRelations } from "@/lib/matcher/types";
import type { ComparisonVerdict, CategoryWinner } from "./types";

export function analyzeRacketComparison(
  rackets: RacketWithRelations[]
): ComparisonVerdict | null {
  if (!rackets || rackets.length < 2) return null;

  const analyzed = rackets.map((racket) => ({
    racket,
    metrics: computeRadarMetrics(racket),
  }));

  const pickWinner = (
    metricKey: keyof typeof analyzed[0]["metrics"],
    reasonTh: (r: RacketWithRelations, score: number) => string,
    reasonEn: (r: RacketWithRelations, score: number) => string
  ): CategoryWinner => {
    const sorted = [...analyzed].sort(
      (a, b) => b.metrics[metricKey] - a.metrics[metricKey]
    );
    const top = sorted[0];
    return {
      racket: top.racket,
      score: top.metrics[metricKey],
      reasonTh: reasonTh(top.racket, top.metrics[metricKey]),
      reasonEn: reasonEn(top.racket, top.metrics[metricKey]),
    };
  };

  const winners = {
    power: pickWinner(
      "power",
      (r, s) =>
        `ได้เปรียบด้านพลังตบสูงสุดที่คะแนน ${s}/100 ด้วยบาลานซ์ ${r.balance_type === "head_heavy" ? "หัวหนัก" : "สมดุล"} และแรงส่งท้ายคอร์ท`,
      (r, s) =>
        `Dominates in offensive smash momentum at ${s}/100, powered by a ${r.balance_type === "head_heavy" ? "head-heavy" : "even"} balance.`
    ),
    speed: pickWinner(
      "speed",
      (r, s) =>
        `คล่องตัวและสวิงหน้าไม้ไวที่สุดที่ ${s}/100 พลิกหน้าไม้ดาดเร็วและดักสกัดลูกหน้าเน็ตได้ทันท่วงที`,
      (r, s) =>
        `Fastest frame recovery at ${s}/100, ideal for flat drives and aggressive net interception.`
    ),
    control: pickWinner(
      "control",
      (r, s) =>
        `หน้าไม้เสถียรที่สุดที่คะแนน ${s}/100 ควบคุมทิศทางและจังหวะลูกหยอดได้อย่างแม่นยำ`,
      (r, s) =>
        `Highest placement stability at ${s}/100 for razor-sharp slice drops and shuttle hold.`
    ),
    comfort: pickWinner(
      "armComfort",
      (r, s) =>
        `ซับแรงสะท้านเข้ากล้ามเนื้อดีที่สุดที่ ${s}/100 ก้านไม้ไม่กระด้าง ถนอมข้อมือและข้อศอกระยะยาว`,
      (r, s) =>
        `Superior vibration dampening at ${s}/100, significantly reducing wrist and tennis elbow stress.`
    ),
    forgiveness: pickWinner(
      "forgiveness",
      (r, s) =>
        `สวีทสปอตกว้างที่สุดที่ ${s}/100 ตีโดนไม่เต็มหน้าไม้ก็ยังสามารถเซฟลูกข้ามไปยังแดนหลังได้ง่าย`,
      (r, s) =>
        `Most forgiving sweetspot at ${s}/100, ensuring solid depth even on off-center hits.`
    ),
  };

  const recommendations = analyzed.map(({ racket }) => {
    const isPowerBest = winners.power.racket.id === racket.id;
    const isSpeedBest = winners.speed.racket.id === racket.id;
    const isComfortBest = winners.comfort.racket.id === racket.id;

    let highlightTh = "ความสมดุลรอบด้าน ออลราวด์เล่นได้ทุกสถานการณ์";
    let highlightEn = "Versatile all-around weapon for balanced court transitions";

    if (isPowerBest) {
      highlightTh = "พลังตบกดหนักแน่นที่สุดในกลุ่มเปรียบเทียบ";
      highlightEn = "Heaviest smash impact and backcourt power in this group";
    } else if (isSpeedBest) {
      highlightTh = "ความเร็วสวิงไวที่สุด ดาดสกัดหน้าเน็ตฉับพลัน";
      highlightEn = "Blazing frame speed and net dominance";
    } else if (isComfortBest) {
      highlightTh = "ถนอมข้อต่อและกล้ามเนื้อแขนยอดเยี่ยมที่สุด";
      highlightEn = "Gentlest on joints and arm muscle recovery";
    }

    return {
      racket,
      highlightTh,
      highlightEn,
      summaryTh: racket.summary_th || `${racket.model_name} สเปกบาลานซ์และก้านออกแบบมาเพื่อการเล่นที่มีประสิทธิภาพ`,
      summaryEn: racket.summary_en || `${racket.model_name} engineered for responsive court performance`,
      idealPlayerTh: racket.suitable_for_th || "ผู้เล่นที่ต้องการพัฒนาฟอร์มการเล่นอย่างมั่นใจ",
      idealPlayerEn: racket.suitable_for_en || "Players looking for consistent court progression",
    };
  });

  const names = rackets.map((r) => r.model_name).join(" vs ");
  const overallConclusionTh = `การจับคู่ระหว่าง ${names}: หากเน้นเกมรุกตบหนักจบแต้ม แนะนำเลือกรุ่น ${winners.power.racket.model_name} แต่หากเน้นความไวในการดาดสลับหน้าเน็ตและลดความล้าของแขน แนะนำ ${winners.speed.racket.model_name}`;
  const overallConclusionEn = `Comparing ${names}: Choose ${winners.power.racket.model_name} for maximum backcourt smash penetration, or opt for ${winners.speed.racket.model_name} for swift net recovery and effortless arm comfort.`;

  return {
    winners,
    recommendations,
    overallConclusionTh,
    overallConclusionEn,
  };
}

export function recommendStringForRacket(
  racket: RacketWithRelations
): import("@/lib/matcher/types").StringRecommendation {
  if (racket.balance_type === "head_heavy") {
    return {
      brand: "Yonex",
      modelName: "BG80 / Exbolt 65",
      gaugeMm: "0.68 mm / 0.65 mm",
      tensionLbsMin: 24,
      tensionLbsMax: 27,
      characteristicsTh: "ฟีลลิ่งตีแน่น แข็งปานกลาง ส่งแรงตบหนักหน่วงลูกจมคอร์ท",
      characteristicsEn: "Hard solid impact feel maximizing power transfer for steep smashes",
      whyTh: "จับคู่เพื่อขับพลังบุกของเฟรมหัวหนัก และดึงพลังสปีดลูกตบออกมาสูงสุด",
      whyEn: "Engineered to complement head-heavy momentum with crisp hitting feedback",
    };
  }

  if (racket.balance_type === "head_light") {
    return {
      brand: "Yonex",
      modelName: "BG66 Ultimax / Aerosonic",
      gaugeMm: "0.65 mm / 0.61 mm",
      tensionLbsMin: 23,
      tensionLbsMax: 26,
      characteristicsTh: "แรงดีดตัวสูงเป็นพิเศษ เสียงตีแหลมกังวาน หน้าไม้สปริงคืนรูปไว",
      characteristicsEn: "Ultra high repulsion with sharp acoustic crack and instant snapback",
      whyTh: "เพิ่มสปีดลูกดาดและการสวนกลับเร็วหน้าเน็ตให้ทรงพลังยิ่งขึ้น",
      whyEn: "Amplifies rapid drive pace and front-court interception agility",
    };
  }

  return {
    brand: "Yonex",
    modelName: "Aerobite / BG66 Force",
    gaugeMm: "0.67 / 0.61 mm",
    tensionLbsMin: 23,
    tensionLbsMax: 26,
    characteristicsTh: "คอนโทรลสปินยอดเยี่ยม จับลูกนาน ปั่นลูกหยอดและตัดลูกเลี้ยวคม",
    characteristicsEn: "Hybrid gauge delivering maximum shuttle grip, slice control, and repulsion",
    whyTh: "เสริมจุดเด่นของไม้ออลราวด์ ให้เล่นได้ทั้งรุกและรับอย่างมั่นใจ",
    whyEn: "Balances explosive repulsion with delicate net touch across all positions",
  };
}

import type { QuizAnswers, StringRecommendation, PlayerTitleResult } from "./types";
import { hasActiveInjury } from "./reason-helpers";

export function recommendStringAndTension(answers: QuizAnswers): StringRecommendation {
  const inj = hasActiveInjury(answers);

  if (inj.elbow) {
    return {
      brand: "Yonex",
      modelName: "BG66 Ultimax / Aerobite",
      gaugeMm: "0.65 - 0.67 mm",
      tensionLbsMin: 21,
      tensionLbsMax: 23,
      characteristicsTh: "แรงสปริงดีดตัวสูง นุ่มนวล ดูดซับแรงสะท้านเข้าข้อศอก",
      characteristicsEn: "High repulsion, soft impact feel, absorbs elbow shock",
      whyTh: "ล็อกความตึงไม่เกิน 21–23 lbs เพื่อป้องกันและลดการอักเสบของ Tennis Elbow",
      whyEn: "Tension capped at 21–23 lbs to protect against Tennis Elbow aggravation",
    };
  }

  if (inj.wrist || inj.shoulder) {
    return {
      brand: "Yonex",
      modelName: "BG66 Force / Aerobite",
      gaugeMm: "0.65 - 0.67 mm",
      tensionLbsMin: 21,
      tensionLbsMax: 23,
      characteristicsTh: "ดีดลูกง่าย นุ่มสบายข้อมือและหัวไหล่ ไม่ต้องออกแรงเค้น",
      characteristicsEn: "Effortless repulsion, soft feel easing wrist and shoulder load",
      whyTh: "ความตึงพอดี 21–23 lbs ช่วยเพิ่มสวีทสปอตและลดแรงกระชากข้อต่อ",
      whyEn: "21–23 lbs expands the sweetspot and lowers joint shock transfer",
    };
  }

  if (answers.experience === "beginner") {
    return {
      brand: "Yonex",
      modelName: "BG65 Titanium",
      gaugeMm: "0.70 mm",
      tensionLbsMin: 20,
      tensionLbsMax: 22,
      characteristicsTh: "ทนทาน ตีง่าย ให้สปริงช่วยส่งแรงได้ดีเยี่ยม",
      characteristicsEn: "Durable, forgiving repulsion, easy power assist",
      whyTh: "ความตึง 20–22 lbs ช่วยให้ตีถึงหลังคอร์ตง่ายไม่ต้องเค้นข้อมือ",
      whyEn: "20–22 lbs helps deep clears without forcing wrist snap",
    };
  }

  if (answers.gameFormat === "doubles_front" || answers.playStyle === "speed_control") {
    const isHigh = answers.experience === "competitive" || answers.experience === "advanced";
    return {
      brand: "Yonex / Victor",
      modelName: "BG66 Ultimax / VBS-66 Nano",
      gaugeMm: "0.65 - 0.66 mm",
      tensionLbsMin: isHigh ? 25 : 23,
      tensionLbsMax: isHigh ? 27 : 25,
      characteristicsTh: "เส้นบาง ตอบสนองไว คอนโทรลลูกดาดและหยอดหน้าเน็ตเฉียบคม",
      characteristicsEn: "Thin gauge, rapid feedback, crisp net touch and flat drives",
      whyTh: "รองรับจังหวะเปลี่ยนทิศทางและดักหน้าเน็ตได้ฉับไวแม่นยำ",
      whyEn: "Optimized for rapid net interceptions and deceptive drive control",
    };
  }

  if (answers.playStyle === "attacking" || answers.gameFormat === "doubles_rear") {
    const isAdv = answers.experience === "advanced" || answers.experience === "competitive";
    const cap = answers.frequency === "1_2_days" ? -1 : 0;
    return {
      brand: "Yonex",
      modelName: isAdv ? "Exbolt 68 / BG80" : "BG80 Power",
      gaugeMm: "0.68 mm",
      tensionLbsMin: (isAdv ? 26 : 24) + cap,
      tensionLbsMax: (isAdv ? 28 : 26) + cap,
      characteristicsTh: "หน้าสัมผัสคม กัดลูกดี สปีดสแมชแน่นและส่งเสียงดุดัน",
      characteristicsEn: "Crisp bite, solid smash repulsion, resonant impact sound",
      whyTh: "เหมาะกับการตบกดจากท้ายคอร์ตให้ลูกจมลงพื้นเร็วขึ้น",
      whyEn: "Engineered for steep backcourt smashes and finishing power",
    };
  }

  return {
    brand: "Yonex",
    modelName: "Exbolt 65 / BG66 Brilliant",
    gaugeMm: "0.65 mm",
    tensionLbsMin: answers.experience === "competitive" ? 25 : 23,
    tensionLbsMax: answers.experience === "competitive" ? 27 : 25,
    characteristicsTh: "บาลานซ์เยี่ยมระหว่างพลังดีด ความทนทาน และสัมผัสคอนโทรล",
    characteristicsEn: "Balanced repulsion, durability, and reliable control touch",
    whyTh: "ครอบคลุมทั้งลูกเซฟ ดาด และบุกสลับตำแหน่งได้อย่างลงตัว",
    whyEn: "Well-rounded tension for rotational defense, clears, and attack",
  };
}

export function computePlayerTitle(answers: QuizAnswers): PlayerTitleResult {
  const inj = hasActiveInjury(answers);

  if (inj.any && answers.playStyle !== "attacking") {
    return {
      titleTh: "จอมวางแผนถนอมแขน",
      titleEn: "Arm-Conscious Tactician",
      subtitleTh: "เน้นทิศทาง ความแม่นยำ และการเล่นอย่างมีประสิทธิภาพโดยลดแรงกระแทกข้อต่อ",
      subtitleEn: "Smart placement, court geometry, and joint-safe efficiency",
      tag: "smart_tactician",
    };
  }

  if (answers.gameFormat === "doubles_front") {
    return {
      titleTh: "กำแพงดาดเร็วหน้าเน็ต",
      titleEn: "Frontcourt Speed Wall",
      subtitleTh: "สปีดมือไว ดักลูกหน้าเน็ตเหนียวแน่น สวนกลับฉับพลัน",
      subtitleEn: "Lightning reflexes, dominant net control, and crisp counter-drives",
      tag: "speed_tactician",
    };
  }

  if (answers.gameFormat === "doubles_rear" || answers.playStyle === "attacking") {
    return {
      titleTh: "จอมตบสั่งตายท้ายคอร์ท",
      titleEn: "Backcourt Smash Master",
      subtitleTh: "เกมบุกดุดัน ปิดแต้มด้วยลูกตบหนักหน่วงและจังหวะกดต่อเนื่อง",
      subtitleEn: "Relentless offense, heavy smashes, and backcourt pressure",
      tag: "offensive_attacker",
    };
  }

  if (answers.gameFormat === "singles") {
    return {
      titleTh: "เจ้าคอร์ทคุมจังหวะเดี่ยว",
      titleEn: "Singles Court Strategist",
      subtitleTh: "คุมพื้นที่ทั่วคอร์ท แม่นยำทุกลูกเซฟและลูกหยอดสลับจังหวะ",
      subtitleEn: "Full-court endurance, deceptive drops, and pinpoint deep clears",
      tag: "singles_strategist",
    };
  }

  return {
    titleTh: "เพลย์เมกเกอร์รอบคอร์ท",
    titleEn: "All-Round Playmaker",
    subtitleTh: "สมดุลทั้งเกมรับและเกมรุก สลับตำแหน่งรอบคอร์ทได้ทุกสถานการณ์",
    subtitleEn: "Versatile defense and offense seamlessly switching across the court",
    tag: "all_round_master",
  };
}

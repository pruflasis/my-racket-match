import type { QuizAnswers, StringRecommendation, PlayerTitleResult } from "./types";

export function recommendStringAndTension(answers: QuizAnswers): StringRecommendation {
  const hasArmIssue = answers.injuries.some((inj) =>
    ["wrist", "elbow", "shoulder"].includes(inj)
  );

  if (hasArmIssue) {
    return {
      brand: "Yonex",
      modelName: "Aerobite / BG66 Ultimax",
      gaugeMm: "0.65 - 0.67 mm",
      tensionLbsMin: 21,
      tensionLbsMax: 23,
      characteristicsTh: "แรงสปริงดีดตัวสูง นุ่มนวล ดูดซับแรงสะท้านเข้าข้อต่อ",
      characteristicsEn: "High repulsion, soft impact feel, joint vibration absorption",
      whyTh: "ลดความตึงปอนด์ลงเพื่อป้องกัน Tennis Elbow และลดอาการล้าข้อมือ",
      whyEn: "Moderate tension to relieve elbow and wrist shock impact",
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
      characteristicsEn: "Durable, high repulsion, easy power assist",
      whyTh: "ความตึงระดับนี้ให้สวีทสปอตกว้าง ตีถึงหลังคอร์ตง่ายไม่ต้องออกแรงเค้น",
      whyEn: "Larger sweetspot assists clears without demanding strong wrist snap",
    };
  }

  if (answers.playStyle === "attacking") {
    const isAdv = answers.experience === "advanced" || answers.experience === "competitive";
    return {
      brand: "Yonex",
      modelName: isAdv ? "Exbolt 68 / BG80" : "BG80 Power",
      gaugeMm: "0.68 mm",
      tensionLbsMin: isAdv ? 26 : 24,
      tensionLbsMax: isAdv ? 28 : 26,
      characteristicsTh: "หน้าสัมผัสคม กัดลูกดี สปีดสแมชเร็วและเสียงแน่น",
      characteristicsEn: "Crisp feeling, solid smash repulsion, metallic sound",
      whyTh: "เหมาะสำหรับเกมบุกที่ต้องการพลังส่งลูกตบลงท้ายคอร์ดให้จมเร็ว",
      whyEn: "Optimized for steep smashes and offensive finishing",
    };
  }

  return {
    brand: "Yonex / Victor",
    modelName: "BG66 Ultimax / VBS-66 Nano",
    gaugeMm: "0.65 - 0.66 mm",
    tensionLbsMin: answers.experience === "competitive" ? 26 : 24,
    tensionLbsMax: answers.experience === "competitive" ? 27 : 25,
    characteristicsTh: "เส้นบาง ตอบสนองไว คอนโทรลลูกหยอดและตัดดาดได้เฉียบคม",
    characteristicsEn: "Thin gauge, instantaneous response, pin-point touch",
    whyTh: "ให้สัมผัสแม่นยำในการเปลี่ยนทิศทางลูกหน้าเน็ตและสวนกลับ",
    whyEn: "Crisp touch for front-court deception and fast drives",
  };
}

export function computePlayerTitle(answers: QuizAnswers): PlayerTitleResult {
  const hasInjuries = answers.injuries.some((inj) =>
    ["wrist", "elbow", "shoulder"].includes(inj)
  );

  if (answers.playStyle === "attacking") {
    return {
      titleTh: "จอมตบสั่งตายท้ายคอร์ท",
      titleEn: "Backcourt Smash Master",
      subtitleTh: "เกมบุกดุดัน ปิดแต้มด้วยลูกตบหนักหน่วงและจังหวะบุกต่อเนื่อง",
      subtitleEn: "Relentless offense, lethal jump smashes and heavy continuous attack",
      tag: "offensive_attacker",
    };
  }

  if (answers.playStyle === "speed_control") {
    return {
      titleTh: "กำแพงดาดเร็วหน้าเน็ต",
      titleEn: "Frontcourt Speed Wall",
      subtitleTh: "สปีดมือฟ้าผ่า ดักหน้าเน็ตเหนียวแน่น สวนกลับฉับพลัน",
      subtitleEn: "Lightning reflex, impenetrable frontcourt interception & quick drives",
      tag: "speed_tactician",
    };
  }

  if (hasInjuries) {
    return {
      titleTh: "จอมวางแผนถนอมแขน",
      titleEn: "Arm-Conscious Tactician",
      subtitleTh: "เน้นทิศทาง ความแม่นยำ และการเล่นที่มีประสิทธิภาพสูงสุดโดยไม่บาดเจ็บ",
      subtitleEn: "Efficient placement, smart court geometry, zero injury risk",
      tag: "smart_tactician",
    };
  }

  return {
    titleTh: "เพลย์เมกเกอร์รอบคอร์ท",
    titleEn: "All-Round Playmaker",
    subtitleTh: "ควบคุมเกมได้อย่างสมดุล รับเหนียวแน่น บุกเฉียบคม เล่นได้ทุกสถานการณ์",
    subtitleEn: "Master of balance, rock-solid defense with versatile counter-play",
    tag: "all_round_master",
  };
}

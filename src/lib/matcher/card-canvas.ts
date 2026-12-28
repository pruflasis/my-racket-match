import { siteConfig } from "@/config/site";
import type { MatchAnalysisResult } from "./types";

export interface CardCanvasData {
  result: MatchAnalysisResult;
  locale: string;
}

export async function renderPlayerCardCanvas(data: CardCanvasData): Promise<HTMLCanvasElement> {
  // CRITICAL: Ensure Google Fonts (Noto Sans Thai / Plus Jakarta Sans) are fully loaded
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue if fonts check fails
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get 2D canvas context");

  const isTh = data.locale === "th";
  const { playerTitle, bestMatch, stringRecommendation } = data.result;

  // Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1920);
  bgGrad.addColorStop(0, "#090d16");
  bgGrad.addColorStop(0.35, "#0f172a");
  bgGrad.addColorStop(0.7, "#064e3b");
  bgGrad.addColorStop(1, "#022c22");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1920);

  // Subtle court accent border
  ctx.strokeStyle = "rgba(52, 211, 153, 0.15)";
  ctx.lineWidth = 4;
  ctx.strokeRect(60, 60, 960, 1800);

  // Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#34d399";
  ctx.font = "bold 38px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("🏸 " + siteConfig.name.toUpperCase(), 540, 160);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("BIOMECHANIC PLAYER PASSPORT", 540, 210);

  // Player Title Badge
  ctx.fillStyle = "rgba(245, 158, 11, 0.15)";
  ctx.beginPath();
  ctx.roundRect(140, 290, 800, 150, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(245, 158, 11, 0.6)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 60px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(isTh ? playerTitle.titleTh : playerTitle.titleEn, 540, 385);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "400 26px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(isTh ? playerTitle.subtitleTh : playerTitle.subtitleEn, 540, 495);

  // Stats Card
  ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
  ctx.beginPath();
  ctx.roundRect(100, 560, 880, 420, 32);
  ctx.fill();

  ctx.fillStyle = "#6ee7b7";
  ctx.font = "600 26px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("ATTRIBUTES & PERFORMANCE", 540, 620);

  const stats = [
    { label: isTh ? "พลังตบ (Power)" : "Power", val: bestMatch.radar.power },
    { label: isTh ? "ความเร็วสวิง (Speed)" : "Speed", val: bestMatch.radar.speed },
    { label: isTh ? "การคอนโทรล (Control)" : "Control", val: bestMatch.radar.control },
    { label: isTh ? "ความตีง่าย (Forgiveness)" : "Forgiveness", val: bestMatch.radar.forgiveness },
    { label: isTh ? "ถนอมข้อต่อ (Arm Comfort)" : "Arm Comfort", val: bestMatch.radar.armComfort },
  ];

  stats.forEach((st, idx) => {
    const y = 675 + idx * 54;
    ctx.textAlign = "left";
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "500 24px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(st.label, 150, y);

    ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
    ctx.beginPath();
    ctx.roundRect(520, y - 20, 300, 20, 10);
    ctx.fill();

    const fillWidth = (st.val / 100) * 300;
    ctx.fillStyle = st.val >= 88 ? "#10b981" : "#3b82f6";
    ctx.beginPath();
    ctx.roundRect(520, y - 20, fillWidth, 20, 10);
    ctx.fill();

    ctx.textAlign = "right";
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(st.val.toString(), 920, y);
  });

  // Best Matched Racket Card
  ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
  ctx.beginPath();
  ctx.roundRect(100, 1030, 880, 490, 32);
  ctx.fill();
  ctx.strokeStyle = "rgba(52, 211, 153, 0.5)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#059669";
  ctx.beginPath();
  ctx.roundRect(740, 1070, 200, 56, 16);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 28px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`${bestMatch.score}% MATCH`, 840, 1108);

  ctx.textAlign = "left";
  ctx.fillStyle = "#34d399";
  ctx.font = "bold 26px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("BEST MATCH RACKET", 150, 1110);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 42px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(bestMatch.racket.model_name, 150, 1180);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "400 24px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
  const specs = `Balance: ${bestMatch.racket.balance_type?.toUpperCase()} | Flex: ${bestMatch.racket.shaft_flex?.toUpperCase()} | Weight: ${bestMatch.racket.weight_u || "4U"}`;
  ctx.fillText(specs, 150, 1230);

  // String & Tension
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.roundRect(140, 1280, 800, 180, 20);
  ctx.fill();

  ctx.fillStyle = "#fbbf24";
  ctx.font = "600 24px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(isTh ? "⚡ เอ็น & ความตึงที่แนะนำ:" : "⚡ Recommended String & Tension:", 170, 1330);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 32px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`${stringRecommendation.modelName} @ ${stringRecommendation.tensionLbsMin}-${stringRecommendation.tensionLbsMax} lbs`, 170, 1385);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "400 22px 'Noto Sans Thai', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(isTh ? stringRecommendation.whyTh : stringRecommendation.whyEn, 170, 1425);

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "#64748b";
  ctx.font = "500 26px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("Find your perfect gear at myracketmatch.com", 540, 1680);

  return canvas;
}

export async function downloadPlayerCardImage(data: CardCanvasData, fileName = "my-racket-passport.png") {
  const canvas = await renderPlayerCardCanvas(data);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png")
  );
  if (!blob) return;

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function sharePlayerCardImage(data: CardCanvasData): Promise<boolean> {
  const canvas = await renderPlayerCardCanvas(data);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png")
  );
  if (!blob) return false;

  const file = new File([blob], "my-racket-passport.png", { type: "image/png" });

  if (typeof navigator !== "undefined" && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: data.result.playerTitle.titleTh,
        text: `${data.result.playerTitle.titleTh} - ไม้คู่ใจ ${data.result.bestMatch.racket.model_name}`,
        files: [file],
      });
      return true;
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        console.error("Web Share failed:", err);
      }
    }
  }

  // Fallback to direct download
  await downloadPlayerCardImage(data);
  return true;
}


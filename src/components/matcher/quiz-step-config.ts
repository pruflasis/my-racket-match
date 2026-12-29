import type {
  QuizAnswers,
  ExperienceLevel,
  GameFormat,
  PlayStyle,
  PlayFrequency,
  PreferredWeight,
} from "@/lib/matcher/types";
import type { PriceTier } from "@/types/database";

export interface StepConfig {
  title: string;
  subtitle: string;
  isMulti: boolean;
  selected: string[];
  onSelect: (id: string) => void;
  options: { id: string; title: string; description: string; icon?: string }[];
}

export function getStepConfig(
  step: number,
  answers: QuizAnswers,
  setAnswers: React.Dispatch<React.SetStateAction<QuizAnswers>>,
  handleInjuryToggle: (id: string) => void,
  t: (key: string, values?: Record<string, string | number>) => string
): StepConfig {
  switch (step) {
    case 1:
      return {
        title: t("step1Title"),
        subtitle: t("step1Subtitle"),
        isMulti: false,
        selected: [answers.experience],
        onSelect: (val) => setAnswers((prev) => ({ ...prev, experience: val as ExperienceLevel })),
        options: [
          { id: "beginner", title: t("expBeginner"), description: t("expBeginnerDesc"), icon: "🌱" },
          { id: "intermediate", title: t("expIntermediate"), description: t("expIntermediateDesc"), icon: "🏸" },
          { id: "advanced", title: t("expAdvanced"), description: t("expAdvancedDesc"), icon: "⚡" },
          { id: "competitive", title: t("expCompetitive"), description: t("expCompetitiveDesc"), icon: "🏆" },
        ],
      };
    case 2:
      return {
        title: t("step2Title"),
        subtitle: t("step2Subtitle"),
        isMulti: false,
        selected: [answers.gameFormat],
        onSelect: (val) => setAnswers((prev) => ({ ...prev, gameFormat: val as GameFormat })),
        options: [
          { id: "singles", title: t("fmtSingles"), description: t("fmtSinglesDesc"), icon: "👤" },
          { id: "doubles_rear", title: t("fmtDoublesRear"), description: t("fmtDoublesRearDesc"), icon: "💥" },
          { id: "doubles_front", title: t("fmtDoublesFront"), description: t("fmtDoublesFrontDesc"), icon: "⚡" },
          { id: "doubles_all", title: t("fmtDoublesAll"), description: t("fmtDoublesAllDesc"), icon: "🔄" },
        ],
      };
    case 3:
      return {
        title: t("step3Title"),
        subtitle: t("step3Subtitle"),
        isMulti: false,
        selected: [answers.playStyle],
        onSelect: (val) => setAnswers((prev) => ({ ...prev, playStyle: val as PlayStyle })),
        options: [
          { id: "attacking", title: t("styleAttacking"), description: t("styleAttackingDesc"), icon: "💥" },
          { id: "all_round", title: t("styleAllRound"), description: t("styleAllRoundDesc"), icon: "🎯" },
          { id: "speed_control", title: t("styleSpeedControl"), description: t("styleSpeedControlDesc"), icon: "⚡" },
        ],
      };
    case 4:
      return {
        title: t("step4Title"),
        subtitle: t("step4Subtitle"),
        isMulti: false,
        selected: [answers.frequency],
        onSelect: (val) => setAnswers((prev) => ({ ...prev, frequency: val as PlayFrequency })),
        options: [
          { id: "1_2_days", title: t("freq12"), description: t("freq12Desc"), icon: "📅" },
          { id: "3_4_days", title: t("freq34"), description: t("freq34Desc"), icon: "🔥" },
          { id: "5_plus_days", title: t("freq5Plus"), description: t("freq5PlusDesc"), icon: "🚀" },
        ],
      };
    case 5:
      return {
        title: t("step5Title"),
        subtitle: `${t("step5Subtitle")} (${t("multiSelectHint")})`,
        isMulti: true,
        selected: answers.injuries,
        onSelect: handleInjuryToggle,
        options: [
          { id: "none", title: t("injNone"), description: t("injNoneDesc"), icon: "✨" },
          { id: "wrist", title: t("injWrist"), description: t("injWristDesc"), icon: "✋" },
          { id: "elbow", title: t("injElbow"), description: t("injElbowDesc"), icon: "💪" },
          { id: "shoulder", title: t("injShoulder"), description: t("injShoulderDesc"), icon: "🎯" },
        ],
      };
    case 6:
      return {
        title: t("step6Title"),
        subtitle: t("step6Subtitle"),
        isMulti: false,
        selected: [answers.preferredWeight],
        onSelect: (val) => setAnswers((prev) => ({ ...prev, preferredWeight: val as PreferredWeight })),
        options: [
          { id: "any", title: t("wAny"), description: t("wAnyDesc"), icon: "🤖" },
          { id: "5u", title: t("w5u"), description: t("w5uDesc"), icon: "🪶" },
          { id: "4u", title: t("w4u"), description: t("w4uDesc"), icon: "⚖️" },
          { id: "3u", title: t("w3u"), description: t("w3uDesc"), icon: "🔨" },
        ],
      };
    case 7:
    default:
      return {
        title: t("step7Title"),
        subtitle: t("step7Subtitle"),
        isMulti: false,
        selected: [answers.budget],
        onSelect: (val) => setAnswers((prev) => ({ ...prev, budget: val as PriceTier })),
        options: [
          { id: "budget", title: t("bBudget"), description: t("bBudgetDesc"), icon: "🏷️" },
          { id: "mid", title: t("bMid"), description: t("bMidDesc"), icon: "💎" },
          { id: "high", title: t("bHigh"), description: t("bHighDesc"), icon: "👑" },
        ],
      };
  }
}

import type {
  QuizAnswers,
  ExperienceLevel,
  GameFormat,
  PlayStyle,
  PlayFrequency,
  InjuryType,
  PreferredWeight,
} from "./types";
import type { PriceTier } from "@/types/database";

export const DEFAULT_QUIZ_ANSWERS: QuizAnswers = {
  experience: "intermediate",
  gameFormat: "doubles_all",
  playStyle: "all_round",
  frequency: "3_4_days",
  injuries: ["none"],
  preferredWeight: "4u",
  budget: "mid",
};

const VALID_GAME_FORMATS: GameFormat[] = [
  "singles",
  "doubles_rear",
  "doubles_front",
  "doubles_all",
];

function normalizeGameFormat(raw: string | undefined): GameFormat {
  if (!raw) return DEFAULT_QUIZ_ANSWERS.gameFormat;
  if (VALID_GAME_FORMATS.includes(raw as GameFormat)) {
    return raw as GameFormat;
  }
  // Safe legacy query-param fallback
  if (raw === "doubles" || raw === "mixed") {
    return "doubles_all";
  }
  return DEFAULT_QUIZ_ANSWERS.gameFormat;
}

function normalizePreferredWeight(raw: string | undefined): PreferredWeight {
  if (!raw) return DEFAULT_QUIZ_ANSWERS.preferredWeight;
  if (raw === "recommend") return "any";
  if (["5u", "4u", "3u", "any"].includes(raw)) {
    return raw as PreferredWeight;
  }
  return DEFAULT_QUIZ_ANSWERS.preferredWeight;
}

export function serializeQuizAnswers(answers: QuizAnswers): string {
  const params = new URLSearchParams();
  params.set("exp", answers.experience);
  params.set("fmt", answers.gameFormat);
  params.set("style", answers.playStyle);
  params.set("freq", answers.frequency);
  params.set("inj", answers.injuries.join(","));
  params.set("w", answers.preferredWeight);
  params.set("b", answers.budget);
  return params.toString();
}

export function parseQuizAnswers(searchParams: Record<string, string | string[] | undefined>): QuizAnswers {
  const getParam = (key: string): string | undefined => {
    const val = searchParams[key];
    if (Array.isArray(val)) return val[0];
    return val;
  };

  const expParam = getParam("exp") as ExperienceLevel;
  const experience: ExperienceLevel = ["beginner", "intermediate", "advanced", "competitive"].includes(expParam)
    ? expParam
    : DEFAULT_QUIZ_ANSWERS.experience;

  const gameFormat = normalizeGameFormat(getParam("fmt"));

  const styleParam = getParam("style") as PlayStyle;
  const playStyle: PlayStyle = ["attacking", "all_round", "speed_control"].includes(styleParam)
    ? styleParam
    : DEFAULT_QUIZ_ANSWERS.playStyle;

  const freqParam = getParam("freq") as PlayFrequency;
  const frequency: PlayFrequency = ["1_2_days", "3_4_days", "5_plus_days"].includes(freqParam)
    ? freqParam
    : DEFAULT_QUIZ_ANSWERS.frequency;

  const rawInj = getParam("inj");
  let injuries: InjuryType[] = DEFAULT_QUIZ_ANSWERS.injuries;
  if (rawInj) {
    const validInjuries = rawInj
      .split(",")
      .filter((i): i is InjuryType => ["none", "wrist", "elbow", "shoulder"].includes(i));
    if (validInjuries.length > 0) {
      injuries = validInjuries;
    }
  }

  const preferredWeight = normalizePreferredWeight(getParam("w"));

  const bParam = getParam("b") as PriceTier;
  const budget: PriceTier = ["budget", "mid", "high"].includes(bParam)
    ? bParam
    : DEFAULT_QUIZ_ANSWERS.budget;

  return {
    experience,
    gameFormat,
    playStyle,
    frequency,
    injuries,
    preferredWeight,
    budget,
  };
}

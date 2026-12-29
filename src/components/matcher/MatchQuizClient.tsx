"use client";

import { useState, useTransition } from "react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { QuizProgressBar } from "./QuizProgressBar";
import { QuizStepCard } from "./QuizStepCard";
import { getStepConfig } from "./quiz-step-config";
import {
  DEFAULT_QUIZ_ANSWERS,
  serializeQuizAnswers,
} from "@/lib/matcher/query-params";
import type { QuizAnswers, InjuryType } from "@/lib/matcher/types";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

export function MatchQuizClient() {
  const t = useTranslations("matcher");
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswers>(DEFAULT_QUIZ_ANSWERS);

  const totalSteps = 7;

  const handleNext = () => {
    startTransition(() => {
      if (step < totalSteps) {
        setStep((prev) => prev + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const queryString = serializeQuizAnswers(answers);
        router.push(`/match/results?${queryString}`);
      }
    });
  };

  const handleBack = () => {
    startTransition(() => {
      if (step > 1) {
        setStep((prev) => prev - 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };

  const handleInjuryToggle = (id: string) => {
    startTransition(() => {
      const inj = id as InjuryType;
      let nextInjuries: InjuryType[];
      if (inj === "none") {
        nextInjuries = ["none"];
      } else {
        const filtered = answers.injuries.filter((i) => i !== "none");
        if (filtered.includes(inj)) {
          nextInjuries = filtered.filter((i) => i !== inj);
          if (nextInjuries.length === 0) nextInjuries = ["none"];
        } else {
          nextInjuries = [...filtered, inj];
        }
      }
      setAnswers((prev) => ({ ...prev, injuries: nextInjuries }));
    });
  };

  const currentContent = getStepConfig(
    step,
    answers,
    setAnswers,
    handleInjuryToggle,
    t
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Smooth Progress Bar */}
      <QuizProgressBar currentStep={step} totalSteps={totalSteps} />

      {/* Main Step Container Card */}
      <div className="mt-6 sm:mt-8 rounded-3xl border border-slate-200/90 bg-white/95 p-4.5 shadow-sm backdrop-blur-sm sm:p-10">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-emerald-100/90 px-3 py-1 text-xs font-bold text-emerald-800">
            {t("quizStep", { current: step, total: totalSteps })}
          </span>
          <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
            {currentContent.title}
          </h1>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
            {currentContent.subtitle}
          </p>
        </div>

        {/* Options Selection */}
        <QuizStepCard
          options={currentContent.options}
          selectedValues={currentContent.selected}
          onSelect={currentContent.onSelect}
          isMultiSelect={currentContent.isMulti}
        />

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              step === 1
                ? "cursor-not-allowed opacity-0"
                : "cursor-pointer text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:scale-95"
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t("back")}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl bg-emerald-600 px-5 sm:px-6 py-3 text-sm sm:text-base font-bold text-white shadow-md shadow-emerald-600/30 transition-all hover:bg-emerald-500 active:scale-[0.98]"
          >
            <span>{step === totalSteps ? t("submit") : t("next")}</span>
            {step === totalSteps ? (
              <Sparkles className="h-4 w-4" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

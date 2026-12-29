import React from "react";
import { Check } from "lucide-react";

interface QuizOptionItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

interface QuizStepCardProps {
  options: QuizOptionItem[];
  selectedValues: string[];
  onSelect: (id: string) => void;
  isMultiSelect?: boolean;
}

export function QuizStepCard({
  options,
  selectedValues,
  onSelect,
  isMultiSelect = false,
}: QuizStepCardProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
      {options.map((opt) => {
        const isSelected = selectedValues.includes(opt.id);

        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt.id)}
            className={`group relative flex min-h-11 w-full min-w-0 cursor-pointer items-start gap-3 rounded-2xl p-4 sm:p-5 text-left transition-all outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 active:scale-[0.99] ${
              isSelected
                ? "border-2 border-emerald-600 bg-emerald-50/70 shadow-sm ring-1 ring-emerald-600/30"
                : "border border-slate-200/90 bg-white shadow-xs hover:border-slate-300 hover:bg-slate-50/80"
            }`}
          >
            {opt.icon && (
              <span className="text-2xl sm:text-3xl shrink-0 select-none pt-0.5">
                {opt.icon}
              </span>
            )}

            <div className="min-w-0 flex-1 pr-7">
              <div
                className={`text-sm sm:text-base font-bold leading-snug transition-colors break-words ${
                  isSelected ? "text-emerald-950" : "text-slate-900 group-hover:text-emerald-800"
                }`}
              >
                {opt.title}
              </div>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 break-words">
                {opt.description}
              </p>
            </div>

            {/* Selection indicator */}
            <div
              className={`absolute top-4 right-4 flex h-6 w-6 items-center justify-center rounded-full transition-all ${
                isSelected
                  ? "bg-emerald-600 text-white shadow-xs"
                  : isMultiSelect
                  ? "border border-slate-300 bg-white"
                  : "border border-slate-300 bg-white group-hover:border-slate-400"
              }`}
            >
              {isSelected ? (
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              ) : isMultiSelect ? null : (
                <div className="h-2 w-2 rounded-full bg-transparent group-hover:bg-slate-200" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

import Image from "next/image";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { GearDetailActions } from "./GearDetailActions";

interface GearDetailHeroProps {
  racket: RacketWithRelations;
  locale: string;
}

export function GearDetailHero({ racket, locale }: GearDetailHeroProps) {
  const isTh = locale === "th";

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Image Col */}
        <div className="lg:col-span-5">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
            {racket.image_url ? (
              <Image
                src={racket.image_url}
                alt={racket.model_name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-100 text-slate-400">
                <span className="text-4xl">🏸</span>
                <span className="mt-2 text-xs font-bold text-slate-600 uppercase">{racket.brand?.name}</span>
              </div>
            )}
            <div className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-black uppercase text-slate-900 shadow-xs backdrop-blur-xs">
              {racket.brand?.name}
            </div>
          </div>
        </div>

        {/* Info Col */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
              {racket.brand?.name} Badminton Racket
            </span>
            <h1 className="mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
              {racket.model_name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700">
                ฿{racket.price_thb.toLocaleString()}
              </span>
              <span className="text-xs font-semibold text-slate-400 uppercase">
                Tier: {racket.price_tier}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isTh ? racket.summary_th : racket.summary_en}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-lg bg-emerald-50 px-3 py-1 font-bold text-emerald-800 border border-emerald-200">
                {racket.weight_u || "4U"}
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                Flex: {racket.shaft_flex || "Medium"}
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                Balance: {racket.balance_type || "Even"}
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                Max: {racket.max_tension_lbs || 28} lbs
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <GearDetailActions slug={racket.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}

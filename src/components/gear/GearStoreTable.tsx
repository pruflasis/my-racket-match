import { useTranslations } from "next-intl";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { AffiliateClickButton } from "@/components/matcher/AffiliateClickButton";
import { ShieldCheck, Store } from "lucide-react";

interface GearStoreTableProps {
  racket: RacketWithRelations;
  locale: string;
}

export function GearStoreTable({ racket, locale }: GearStoreTableProps) {
  const t = useTranslations("gearDetail");
  const links = racket.affiliate_links || [];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
      <div className="border-b border-slate-100 bg-slate-50/50 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Store className="h-5 w-5 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900">
            {t("priceTableTitle")}
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          {t("priceTableSubtitle")}
        </p>
      </div>

      <div className="divide-y divide-slate-100">
        {links.length > 0 ? (
          links.map((link) => (
            <div
              key={link.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800 uppercase">
                    {link.platform}
                  </span>
                  {link.is_official_mall && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{t("officialGuarantee")}</span>
                    </span>
                  )}
                </div>
                <p className="mt-1.5 truncate text-xs sm:text-sm font-semibold text-slate-900">
                  {link.shop_name}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">
                    {t("colPrice")}
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-900">
                    ฿{(link.current_price || racket.price_thb).toLocaleString()}
                  </span>
                </div>

                <div className="w-40 shrink-0">
                  <AffiliateClickButton
                    affiliateLink={link}
                    gearId={racket.id}
                    locale={locale}
                    modelName={racket.model_name}
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-5">
            <AffiliateClickButton
              affiliateLink={null}
              gearId={racket.id}
              locale={locale}
              modelName={racket.model_name}
            />
          </div>
        )}
      </div>
    </div>
  );
}

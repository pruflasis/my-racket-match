"use client";

import { useTransition } from "react";
import { logAffiliateClickAction } from "@/lib/matcher/actions";
import type { AffiliateLink } from "@/types/database";
import { ExternalLink, ShieldCheck } from "lucide-react";

interface AffiliateClickButtonProps {
  affiliateLink?: AffiliateLink | null;
  gearId: string;
  locale: string;
  playerStyleTag?: string;
  modelName: string;
}

export function AffiliateClickButton({
  affiliateLink,
  gearId,
  locale,
  playerStyleTag,
  modelName,
}: AffiliateClickButtonProps) {
  const [, startTransition] = useTransition();

  const platform = affiliateLink?.platform || "shopee";
  const url = affiliateLink?.affiliate_url || `https://shopee.co.th/search?keyword=${encodeURIComponent(modelName)}`;
  const isOfficial = affiliateLink?.is_official_mall ?? true;
  const shopName = affiliateLink?.shop_name || "Official Store";

  const handleClick = () => {
    startTransition(async () => {
      await logAffiliateClickAction({
        gearId,
        affiliateLinkId: affiliateLink?.id || null,
        platform,
        locale,
        playerStyleTag: playerStyleTag || null,
      });
    });
  };

  return (
    <div className="flex w-full flex-col gap-1.5">
      <a
        href={url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        onClick={handleClick}
        className="group flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm shadow-emerald-600/20 transition-all hover:from-emerald-500 hover:to-teal-500 active:scale-[0.98]"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate">
            {locale === "th" ? "เช็กราคาร้านทางการ" : "Check Official Store"}
          </span>
          {isOfficial && (
            <span className="hidden shrink-0 items-center gap-1 rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold text-white sm:inline-flex">
              <ShieldCheck className="h-3 w-3" />
              <span>Mall</span>
            </span>
          )}
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>

      <div className="flex flex-wrap items-center justify-between gap-1 px-1 text-[11px] text-slate-500">
        <span className="truncate">{shopName}</span>
        <span className="shrink-0 text-[10px] font-medium text-emerald-700">
          {locale === "th" ? "ของแท้ 100%" : "100% Genuine"}
        </span>
      </div>
    </div>
  );
}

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
    <div className="flex flex-col gap-1.5 w-full">
      <a
        href={url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        onClick={handleClick}
        className="group flex w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-sm font-bold text-white shadow-sm shadow-emerald-600/20 transition-all hover:from-emerald-500 hover:to-teal-500 active:scale-98"
      >
        <div className="flex items-center gap-2">
          <span>{locale === "th" ? "เช็กราคาโปรโมชั่นร้านทางการ" : "Check Official Store Deals"}</span>
          {isOfficial && (
            <span className="hidden sm:inline-flex items-center gap-1 rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              <ShieldCheck className="h-3 w-3" />
              <span>Mall</span>
            </span>
          )}
        </div>
        <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>

      <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
        <span>{shopName}</span>
        <span className="text-[10px] text-emerald-700 font-medium">
          {locale === "th" ? "การันตีของแท้ 100%" : "100% Genuine Guaranteed"}
        </span>
      </div>
    </div>
  );
}

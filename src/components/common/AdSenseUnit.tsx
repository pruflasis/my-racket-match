"use client";

import React, { useEffect } from "react";
import Script from "next/script";
import { isValidAdsenseClientId } from "@/lib/admin/sponsor-helpers";

interface AdSenseUnitProps {
  clientId: string;
  slotId: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  minHeight: number;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSenseUnit({
  clientId,
  slotId,
  format = "auto",
  minHeight,
}: AdSenseUnitProps) {
  const isValid = isValidAdsenseClientId(clientId);

  useEffect(() => {
    if (!isValid) return;
    try {
      if (typeof window !== "undefined") {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {
      // Gracefully ignore duplicate pushes or ad blocker blocks
    }
  }, [isValid, slotId]);

  if (!isValid) {
    return null;
  }

  return (
    <div
      className="flex w-full items-center justify-center overflow-hidden"
      style={{ minHeight: `${Math.max(minHeight - 20, 60)}px` }}
    >
      <Script
        id={`adsbygoogle-script-${clientId}`}
        async
        strategy="lazyOnload"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
        crossOrigin="anonymous"
      />
      <ins
        className="adsbygoogle block w-full text-center"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}

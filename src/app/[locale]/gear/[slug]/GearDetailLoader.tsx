import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { getRacketBySlug } from "@/lib/gear/service";
import { computeRadarMetrics } from "@/lib/matcher/engine";
import { recommendStringForRacket } from "@/lib/gear/compare-helpers";
import { RadarChart } from "@/components/matcher/RadarChart";
import { StringRecommendationCard } from "@/components/matcher/StringRecommendationCard";
import { AdSlot } from "@/components/common/AdSlot";
import { GearDetailHero } from "@/components/gear/GearDetailHero";
import { GearSpecsTable } from "@/components/gear/GearSpecsTable";
import { GearStoreTable } from "@/components/gear/GearStoreTable";
import { ChevronRight, CheckCircle2, Users } from "lucide-react";

interface GearDetailLoaderProps {
  slug: string;
  locale: string;
}
export async function GearDetailLoader({ slug, locale }: GearDetailLoaderProps) {
  const racket = await getRacketBySlug(slug);

  if (!racket) {
    notFound();
  }

  const isTh = locale === "th";
  const radarMetrics = computeRadarMetrics(racket);
  const stringRec = recommendStringForRacket(racket);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: racket.model_name,
        image: racket.image_url || undefined,
        description: isTh ? racket.summary_th : racket.summary_en,
        brand: { "@type": "Brand", name: racket.brand?.name || "Official" },
        offers: {
          "@type": "Offer",
          priceCurrency: "THB",
          price: racket.price_thb,
          availability: "https://schema.org/InStock",
          url: `${siteConfig.url}/${locale}/gear/${racket.slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isTh ? "หน้าหลัก" : "Home", item: `${siteConfig.url}/${locale}` },
          { "@type": "ListItem", position: 2, name: isTh ? "รวมอุปกรณ์" : "Gear", item: `${siteConfig.url}/${locale}/gear` },
          { "@type": "ListItem", position: 3, name: racket.model_name, item: `${siteConfig.url}/${locale}/gear/${racket.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="min-h-dvh bg-slate-50 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-slate-800">{isTh ? "หน้าหลัก" : "Home"}</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/gear" className="hover:text-slate-800">{isTh ? "รวมอุปกรณ์" : "Gear"}</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="truncate font-semibold text-slate-900">{racket.model_name}</span>
        </nav>

        <div className="mt-4">
          <GearDetailHero racket={racket} locale={locale} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs flex flex-col items-center justify-between">
            <div className="w-full text-center">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Performance Benchmark</span>
              <h2 className="mt-1 text-base sm:text-lg font-bold text-slate-900">{isTh ? "การประเมินศักยภาพ 5 มิติ" : "5-Axis Performance Radar"}</h2>
            </div>
            <div className="py-4 w-full flex justify-center">
              <RadarChart metrics={radarMetrics} locale={locale} size={280} />
            </div>
            <p className="text-center text-xs text-slate-500">
              {isTh ? "วิเคราะห์จุดสมดุล พลังตบ สปีด คอนโทรล ความง่าย และการถนอมข้อต่อ" : "Biomechanical balance across power, speed, control, forgiveness, and joint comfort."}
            </p>
          </div>

          <div className="lg:col-span-7">
            <GearSpecsTable racket={racket} locale={locale} />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-5 shadow-xs">
            <div className="flex items-center gap-2 text-emerald-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <h3 className="font-bold text-sm sm:text-base">{isTh ? "จุดเด่นสำคัญ (Key Strengths)" : "Key Strengths"}</h3>
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700">{isTh ? racket.pros_th : racket.pros_en}</p>
          </div>

          <div className="rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 shadow-xs">
            <div className="flex items-center gap-2 text-blue-900">
              <Users className="h-5 w-5 text-blue-600" />
              <h3 className="font-bold text-sm sm:text-base">{isTh ? "ไม้นี้เหมาะสำหรับใคร?" : "Who is this racket for?"}</h3>
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700">{isTh ? racket.suitable_for_th : racket.suitable_for_en}</p>
          </div>
        </div>

        <div className="mt-8">
          <StringRecommendationCard stringRec={stringRec} locale={locale} />
        </div>

        {racket.review_video_embed_url && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-3">{isTh ? "วิดีโอรีวิวการทดสอบคอร์ทจริง" : "On-Court Video Review"}</h3>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900">
              <iframe
                src={racket.review_video_embed_url}
                title={`${racket.model_name} Review Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        )}

        <div className="mt-8">
          <GearStoreTable racket={racket} locale={locale} />
        </div>

        <AdSlot slotKey="specCompare" className="mt-8" />
      </div>
    </article>
  );
}


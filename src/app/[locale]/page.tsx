import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { AdSlot } from "@/components/common/AdSlot";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col gap-16 pb-12 sm:gap-24 sm:pb-20">
      <HeroSection />
      <FeaturesSection />
      <CategoriesSection />
      {/* Subtle AdSlot near the bottom - CLS-safe and hides if adsConfig.enabled is false */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdSlot slotKey="homeBottom" />
      </section>
    </div>
  );
}

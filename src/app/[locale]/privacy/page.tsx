import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { ShieldCheck, Cookie, Megaphone, Lock, Mail, Phone, ArrowLeft } from "lucide-react";

export const revalidate = 86400; // 24 hours

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isTh = locale === "th";

  return {
    title: isTh
      ? "นโยบายความเป็นส่วนตัวและคุกกี้โฆษณา | MyRacketMatch"
      : "Privacy & Advertising Cookie Policy | MyRacketMatch",
    description: isTh
      ? "นโยบายความเป็นส่วนตัว การใช้คุกกี้ การโฆษณา Google AdSense และการเปิดเผยข้อมูลพันธมิตรของ MyRacketMatch"
      : "Privacy policy, cookie usage, Google AdSense disclosures, and affiliate transparency under PDPA standards.",
  };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isTh = locale === "th";
  const contact = siteConfig.adContact;

  return (
    <div className="min-h-dvh bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{isTh ? "กลับสู่หน้าหลัก" : "Back to Home"}</span>
        </Link>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xs">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>{isTh ? "มาตรฐานคุ้มครองข้อมูลส่วนบุคคล (PDPA)" : "Data Privacy & Compliance"}</span>
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900">
            {isTh ? "นโยบายความเป็นส่วนตัวและคุกกี้โฆษณา" : "Privacy Policy & Advertising Disclosure"}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-500">
            {isTh
              ? "มีผลบังคับใช้ตั้งแต่วันที่ 1 มกราคม 2026 • ปรับปรุงล่าสุดเพื่อรองรับ Google AdSense และ PDPA"
              : "Effective as of January 1, 2026 • Updated for Google AdSense and PDPA compliance"}
          </p>

          <div className="mt-8 space-y-8 text-xs sm:text-sm leading-relaxed text-slate-700">
            <section className="space-y-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Lock className="h-4 w-4 text-emerald-600" />
                <span>{isTh ? "1. ข้อมูลที่เราจัดเก็บและการใช้งาน" : "1. Information We Collect"}</span>
              </h2>
              <p>
                {isTh
                  ? `เว็บไซต์ ${siteConfig.name} ทำงานโดยประมวลผลคำตอบแบบทดสอบในรูปแบบไม่ระบุตัวตน (Anonymous) เราไม่มีการบังคับให้ผู้ใช้งานทั่วไปต้องกรอกข้อมูลส่วนบุคคลที่ระบุตัวตนได้`
                  : `${siteConfig.name} processes quiz responses anonymously. We never mandate public users to submit personally identifiable information.`}
              </p>
            </section>

            {/* Section 2: Google AdSense & Cookies */}
            <section className="space-y-2 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5">
              <h2 className="flex items-center gap-2 text-base font-bold text-emerald-950">
                <Cookie className="h-4 w-4 text-emerald-600" />
                <span>{isTh ? "2. คุกกี้และการโฆษณา (Google AdSense & DoubleClick)" : "2. Cookies & Advertising (Google AdSense)"}</span>
              </h2>
              <p>
                {isTh
                  ? `เว็บไซต์นี้อาจแสดงโฆษณาผ่าน Google AdSense ซึ่งใช้คุกกี้ (รวมถึง DoubleClick DART Cookie) ในการแสดงโฆษณาตามประวัติการเข้าชมเว็บไซต์ของผู้ใช้งาน`
                  : `This website may serve ads via Google AdSense which uses cookies (including the DoubleClick DART cookie) to serve ads based on user visits.`}
              </p>
              <p>
                {isTh
                  ? `คุณสามารถเลือกปิดการใช้งานคุกกี้โฆษณาส่วนบุคคลได้ผ่าน Google Ads Settings (www.google.com/settings/ads) หรือ www.aboutads.info`
                  : `You may opt out of personalized advertising by visiting Google Ads Settings (www.google.com/settings/ads) or www.aboutads.info.`}
              </p>
            </section>

            {/* Section 3: Affiliate Transparency */}
            <section className="space-y-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Megaphone className="h-4 w-4 text-emerald-600" />
                <span>{isTh ? "3. การเปิดเผยข้อมูลพันธมิตร (Affiliate Disclosure)" : "3. Affiliate Disclosure"}</span>
              </h2>
              <p>
                {isTh ? siteConfig.affiliateDisclosure.th : siteConfig.affiliateDisclosure.en}
              </p>
              <p>
                {isTh
                  ? `ลิงก์ไปยังร้านค้าทางการเปิดด้วย target="_blank" rel="sponsored noopener noreferrer" โดยระบบเก็บเฉพาะสถิติจำนวนคลิกเพื่อวิเคราะห์ความนิยมของรุ่นอุปกรณ์`
                  : `Outbound merchant links open with rel="sponsored noopener noreferrer". We log anonymous clicks strictly to evaluate racket popularity.`}
              </p>
            </section>

            {/* Section 4: Contact Us */}
            <section className="space-y-3 pt-4 border-t border-slate-200">
              <h2 className="text-base font-bold text-slate-900">
                {isTh ? "4. ช่องทางติดต่อผู้ดูแลระบบ" : "4. Contact Us"}
              </h2>
              <p className="text-slate-600">
                {isTh
                  ? `สำหรับคำถามเกี่ยวกับนโยบายความเป็นส่วนตัว หรือการลงโฆษณาสปอนเซอร์:`
                  : `For privacy inquiries or sponsor advertising requests:`}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-500 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{contact.email}</span>
                </a>
                <a
                  href={contact.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-xs hover:border-emerald-400 hover:text-emerald-700 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{contact.phone}</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

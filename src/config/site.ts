export interface NavItem {
  key: string;
  href: string;
  isExternal?: boolean;
}

export interface SocialLinks {
  facebook?: string;
  youtube?: string;
  tiktok?: string;
  instagram?: string;
  line?: string;
}

export interface AdContactInfo {
  email: string;
  phone: string;
  phoneHref: string;
}

export interface AdSlotConfig {
  slotId: string;
  minHeight: number;
  dimensionsLabel: string;
  titleTh: string;
  titleEn: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
}

export interface AdsConfig {
  enabled: boolean;
  provider: "adsense" | "custom" | "mock";
  googleAdsenseClientId?: string;
  slots: {
    popup: AdSlotConfig;
    matchResults: AdSlotConfig;
    gearCatalog: AdSlotConfig;
    specCompare: AdSlotConfig;
    gearDetail: AdSlotConfig;
    homeBottom: AdSlotConfig;
  };
}

export interface SiteConfig {
  name: string;
  shortName: string;
  url: string;
  tagline: {
    th: string;
    en: string;
  };
  description: {
    th: string;
    en: string;
  };
  adContact: AdContactInfo;
  navItems: NavItem[];
  socialLinks: SocialLinks;
  adsConfig: AdsConfig;
  affiliateDisclosure: {
    th: string;
    en: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "MyRacketMatch",
  shortName: "MRM",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://myracketmatch.com",
  tagline: {
    th: "ค้นหาไม้และเอ็นแบดมินตันที่ใช่ วิเคราะห์แม่นยำตามสรีระและสไตล์การเล่นของคุณ",
    en: "Find your perfect badminton racket & strings matched to your playstyle & biomechanics",
  },
  description: {
    th: "ระบบแนะนำไม้แบดมินตันและเอ็นอัจฉริยะ ป้องกันอาการบาดเจ็บข้อมือและข้อศอก คำนวณจุดสมดุล ความตึงเอ็น พร้อมลิงก์เปรียบเทียบราคาจากร้านค้าทางการ",
    en: "Smart badminton gear advisor. Prevent tennis elbow and wrist strain with precise racket balance, shaft flex, and string tension recommendations.",
  },
  adContact: {
    email: "adison_aus@hotmail.com",
    phone: "094-965-6199",
    phoneHref: "tel:0949656199",
  },
  navItems: [
    { key: "match", href: "/match" },
    { key: "gear", href: "/gear" },
    { key: "compare", href: "/compare" },
    { key: "guide", href: "/guide" },
  ],
  socialLinks: {
    facebook: "https://facebook.com/myracketmatch",
    youtube: "https://youtube.com/@myracketmatch",
    tiktok: "https://tiktok.com/@myracketmatch",
    instagram: "https://instagram.com/myracketmatch",
    line: "https://lin.ee/myracketmatch",
  },
  adsConfig: {
    enabled: false, // Default is disabled per project rules
    provider: "custom",
    googleAdsenseClientId: "ca-pub-XXXXXXXXXXXXXXXX",
    slots: {
      popup: {
        slotId: "slot-popup-01",
        minHeight: 320,
        dimensionsLabel: "800 × 500 px",
        titleTh: "หน้าต่างโปรโมชัน (Sponsor Popup)",
        titleEn: "Sponsor Popup Modal",
        format: "rectangle",
      },
      matchResults: {
        slotId: "slot-match-results-02",
        minHeight: 220,
        dimensionsLabel: "1200 × 250 px",
        titleTh: "ผลลัพธ์การจับคู่ไม้ (Match Results)",
        titleEn: "Quiz Match Results",
        format: "rectangle",
      },
      gearCatalog: {
        slotId: "slot-gear-catalog-03",
        minHeight: 140,
        dimensionsLabel: "1200 × 150 px",
        titleTh: "หน้ารวมอุปกรณ์ (Gear Catalog)",
        titleEn: "Gear Catalog Header",
        format: "horizontal",
      },
      specCompare: {
        slotId: "slot-spec-compare-04",
        minHeight: 140,
        dimensionsLabel: "1200 × 150 px",
        titleTh: "หน้าเปรียบเทียบสเปก (Spec Compare)",
        titleEn: "Spec Comparison Banner",
        format: "horizontal",
      },
      gearDetail: {
        slotId: "slot-gear-detail-05",
        minHeight: 140,
        dimensionsLabel: "1200 × 150 px",
        titleTh: "หน้ารายละเอียดอุปกรณ์ (Gear Detail)",
        titleEn: "Gear Detail Banner",
        format: "horizontal",
      },
      homeBottom: {
        slotId: "slot-home-bottom-06",
        minHeight: 140,
        dimensionsLabel: "1200 × 150 px",
        titleTh: "หน้าแรกด้านล่าง (Home Bottom)",
        titleEn: "Home Page Bottom",
        format: "horizontal",
      },
    },
  },
  affiliateDisclosure: {
    th: "ข้อความชี้แจง: เว็บไซต์อาจได้รับค่าตอบแทนจากการสั่งซื้อผ่านลิงก์พันธมิตร (Affiliate) โดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ และไม่มีผลต่อความเป็นกลางในการวิเคราะห์สเปกอุปกรณ์",
    en: "Affiliate Disclosure: We may earn an affiliate commission on qualifying purchases made through our outbound links at no extra cost to you, with zero bias on gear ratings.",
  },
};

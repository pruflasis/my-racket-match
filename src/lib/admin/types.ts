import type {
  GearItem,
  AffiliateLink,
  Brand,
  PriceTier,
  ShaftFlex,
  BalanceType,
  AffiliatePlatform,
} from "@/types/database";

export interface AdminGearItem extends GearItem {
  brand?: Brand | null;
  affiliate_links?: AffiliateLink[];
}

export interface GearFormData {
  id?: string;
  model_name: string;
  slug: string;
  brand_id: string;
  category_slug?: string;
  price_thb: number;
  price_tier: PriceTier;
  shaft_flex: ShaftFlex;
  balance_type: BalanceType;
  weight_u: string;
  max_tension_lbs: number;
  power_score: number;
  control_score: number;
  speed_score: number;
  forgiveness_score: number;
  image_url: string;
  review_video_embed_url?: string;
  summary_th: string;
  summary_en: string;
  pros_th: string;
  pros_en: string;
  suitable_for_th?: string;
  suitable_for_en?: string;
  is_active?: boolean;
}

export interface AffiliateFormData {
  id?: string;
  gear_id: string;
  platform: AffiliatePlatform;
  shop_name: string;
  current_price: number;
  affiliate_url: string;
  is_official_mall: boolean;
  is_active: boolean;
}

export type AdSlotKey =
  | "popup"
  | "matchResults"
  | "gearCatalog"
  | "specCompare"
  | "gearDetail"
  | "homeBottom";

export interface SponsorBanner {
  id: string;
  slotKey: AdSlotKey;
  sponsorName: string;
  imageUrl: string;
  targetUrl: string;
  isActive: boolean;
  expiresAt?: string | null;
  clicksCount?: number;
}

export interface SponsorSettings {
  globalEnabled: boolean;
  mode: "mock" | "custom" | "adsense";
  adsenseClientId?: string;
  banners: SponsorBanner[];
}

export interface AnalyticsSummary {
  totalClicks: number;
  todayClicks: number;
  platformBreakdown: Record<string, number>;
  topRackets: Array<{
    id: string;
    model_name: string;
    clicks: number;
  }>;
  sponsorClicks: number;
  recentClicks: Array<{
    id: string;
    clicked_at: string;
    platform: string;
    locale: string;
    gear_name: string;
    player_style_tag: string | null;
  }>;
}

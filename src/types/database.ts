export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRoleType = "owner" | "editor";
export type PriceTier = "budget" | "mid" | "high";
export type ShaftFlex = "flexible" | "medium" | "stiff";
export type BalanceType = "head_light" | "even" | "head_heavy";
export type AffiliatePlatform = "shopee" | "lazada" | "amazon" | "supersports" | "other";
export type RegionType = "TH" | "GLOBAL";

export interface Database {
  public: {
    Tables: {
      user_roles: {
        Row: {
          user_id: string;
          email: string;
          role: UserRoleType;
          created_at: string;
        };
        Insert: {
          user_id: string;
          email: string;
          role: UserRoleType;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          email?: string;
          role?: UserRoleType;
          created_at?: string;
        };
        Relationships: [];
      };
      brands: {
        Row: {
          id: string;
          slug: string;
          name: string;
          country_origin: string | null;
          logo_url: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          country_origin?: string | null;
          logo_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          country_origin?: string | null;
          logo_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          slug: string;
          name_th: string;
          name_en: string;
          sort_order: number;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          slug: string;
          name_th: string;
          name_en: string;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          slug?: string;
          name_th?: string;
          name_en?: string;
          sort_order?: number;
          is_active?: boolean;
        };
        Relationships: [];
      };
      gear_items: {
        Row: {
          id: string;
          category_slug: string;
          brand_id: string;
          slug: string;
          model_name: string;
          price_thb: number;
          price_usd: number | null;
          price_tier: PriceTier | null;
          shaft_flex: ShaftFlex | null;
          balance_type: BalanceType | null;
          weight_u: string | null;
          max_tension_lbs: number | null;
          power_score: number | null;
          control_score: number | null;
          speed_score: number | null;
          forgiveness_score: number | null;
          extra_specs: Json;
          summary_th: string | null;
          summary_en: string | null;
          pros_th: string | null;
          pros_en: string | null;
          suitable_for_th: string | null;
          suitable_for_en: string | null;
          image_url: string | null;
          review_video_embed_url: string | null;
          is_featured: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_slug: string;
          brand_id: string;
          slug: string;
          model_name: string;
          price_thb: number;
          price_usd?: number | null;
          price_tier?: PriceTier | null;
          shaft_flex?: ShaftFlex | null;
          balance_type?: BalanceType | null;
          weight_u?: string | null;
          max_tension_lbs?: number | null;
          power_score?: number | null;
          control_score?: number | null;
          speed_score?: number | null;
          forgiveness_score?: number | null;
          extra_specs?: Json;
          summary_th?: string | null;
          summary_en?: string | null;
          pros_th?: string | null;
          pros_en?: string | null;
          suitable_for_th?: string | null;
          suitable_for_en?: string | null;
          image_url?: string | null;
          review_video_embed_url?: string | null;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_slug?: string;
          brand_id?: string;
          slug?: string;
          model_name?: string;
          price_thb?: number;
          price_usd?: number | null;
          price_tier?: PriceTier | null;
          shaft_flex?: ShaftFlex | null;
          balance_type?: BalanceType | null;
          weight_u?: string | null;
          max_tension_lbs?: number | null;
          power_score?: number | null;
          control_score?: number | null;
          speed_score?: number | null;
          forgiveness_score?: number | null;
          extra_specs?: Json;
          summary_th?: string | null;
          summary_en?: string | null;
          pros_th?: string | null;
          pros_en?: string | null;
          suitable_for_th?: string | null;
          suitable_for_en?: string | null;
          image_url?: string | null;
          review_video_embed_url?: string | null;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "gear_items_brand_id_fkey";
            columns: ["brand_id"];
            isOneToOne: false;
            referencedRelation: "brands";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "gear_items_category_slug_fkey";
            columns: ["category_slug"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["slug"];
          }
        ];
      };

      affiliate_links: {
        Row: {
          id: string;
          gear_id: string;
          platform: AffiliatePlatform;
          region: RegionType;
          shop_name: string | null;
          current_price: number | null;
          currency: string;
          affiliate_url: string;
          is_official_mall: boolean;
          is_active: boolean;
          updated_at: string;
        };
        Insert: {
          id?: string;
          gear_id: string;
          platform: AffiliatePlatform;
          region?: RegionType;
          shop_name?: string | null;
          current_price?: number | null;
          currency?: string;
          affiliate_url: string;
          is_official_mall?: boolean;
          is_active?: boolean;
          updated_at?: string;
        };
        Update: {
          id?: string;
          gear_id?: string;
          platform?: AffiliatePlatform;
          region?: RegionType;
          shop_name?: string | null;
          current_price?: number | null;
          currency?: string;
          affiliate_url?: string;
          is_official_mall?: boolean;
          is_active?: boolean;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "affiliate_links_gear_id_fkey";
            columns: ["gear_id"];
            isOneToOne: false;
            referencedRelation: "gear_items";
            referencedColumns: ["id"];
          }
        ];
      };
      click_logs: {
        Row: {
          id: string;
          gear_id: string | null;
          affiliate_link_id: string | null;
          platform: string;
          locale: string;
          player_style_tag: string | null;
          clicked_at: string;
        };
        Insert: {
          id?: string;
          gear_id?: string | null;
          affiliate_link_id?: string | null;
          platform: string;
          locale?: string;
          player_style_tag?: string | null;
          clicked_at?: string;
        };
        Update: {
          id?: string;
          gear_id?: string | null;
          affiliate_link_id?: string | null;
          platform?: string;
          locale?: string;
          player_style_tag?: string | null;
          clicked_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "click_logs_affiliate_link_id_fkey";
            columns: ["affiliate_link_id"];
            isOneToOne: false;
            referencedRelation: "affiliate_links";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "click_logs_gear_id_fkey";
            columns: ["gear_id"];
            isOneToOne: false;
            referencedRelation: "gear_items";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role_type: UserRoleType;
      price_tier: PriceTier;
      shaft_flex: ShaftFlex;
      balance_type: BalanceType;
      affiliate_platform: AffiliatePlatform;
      region_type: RegionType;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type UserRole = Database["public"]["Tables"]["user_roles"]["Row"];
export type Brand = Database["public"]["Tables"]["brands"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type GearItem = Database["public"]["Tables"]["gear_items"]["Row"];
export type AffiliateLink = Database["public"]["Tables"]["affiliate_links"]["Row"];
export type ClickLog = Database["public"]["Tables"]["click_logs"]["Row"];


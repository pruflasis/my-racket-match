import type { RacketWithRelations } from "./types";
import type { BalanceType, PriceTier, ShaftFlex } from "@/types/database";

const STAMP = "2026-01-01T00:00:00Z";
const IMG_A = "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80";
const IMG_B = "https://images.unsplash.com/photo-1599586120429-48281b6f0ece?auto=format&fit=crop&w=800&q=80";

interface SeedSpec {
  id: string; slug: string; model: string; brandSlug: string; brandName: string; country: string;
  priceThb: number; priceUsd: number; tier: PriceTier; flex: ShaftFlex; balance: BalanceType;
  weightU: string; maxTension: number; power: number; control: number; speed: number;
  forgiveness: number; balanceMm: number; summaryTh: string; summaryEn: string;
  prosTh: string; prosEn: string; suitableTh: string; suitableEn: string; shop: string; img: string;
}

function makeRacket(s: SeedSpec): RacketWithRelations {
  const brandId = `brand-${s.brandSlug}`;
  return {
    id: s.id, category_slug: "rackets", brand_id: brandId, slug: s.slug, model_name: s.model,
    price_thb: s.priceThb, price_usd: s.priceUsd, price_tier: s.tier, shaft_flex: s.flex,
    balance_type: s.balance, weight_u: s.weightU, max_tension_lbs: s.maxTension,
    power_score: s.power, control_score: s.control, speed_score: s.speed, forgiveness_score: s.forgiveness,
    extra_specs: { balancePointMm: s.balanceMm }, summary_th: s.summaryTh, summary_en: s.summaryEn,
    pros_th: s.prosTh, pros_en: s.prosEn, suitable_for_th: s.suitableTh, suitable_for_en: s.suitableEn,
    image_url: s.img, review_video_embed_url: null, is_featured: true, is_active: true,
    created_at: STAMP, updated_at: STAMP,
    brand: { id: brandId, slug: s.brandSlug, name: s.brandName, country_origin: s.country, logo_url: null, is_active: true, created_at: STAMP },
    affiliate_links: [{
      id: `aff-${s.slug}`, gear_id: s.id, platform: "shopee", region: "TH", shop_name: s.shop,
      current_price: s.priceThb, currency: "THB",
      affiliate_url: `https://shopee.co.th/search?keyword=${encodeURIComponent(s.model)}`,
      is_official_mall: true, is_active: true, updated_at: STAMP,
    }],
  };
}

export const FALLBACK_RACKETS: RacketWithRelations[] = [
  makeRacket({
    id: "fb-yonex-astrox-77-pro", slug: "yonex-astrox-77-pro", model: "Yonex Astrox 77 Pro",
    brandSlug: "yonex", brandName: "Yonex", country: "Japan",
    priceThb: 5490, priceUsd: 155, tier: "high", flex: "medium", balance: "head_heavy",
    weightU: "4U", maxTension: 28, power: 92, control: 86, speed: 82, forgiveness: 84, balanceMm: 302,
    summaryTh: "ไม้บุกยอดนิยมระดับท็อป พลังตบหนักแน่นแต่ก้าน medium ให้แรงสปริงง่าย ไม่สะท้านแขน",
    summaryEn: "Top tour smash racket with medium flex delivering easy flex snap without excessive arm strain.",
    prosTh: "ตบลูกพุ่งแรง เซฟแรงตี สปริงตัวคืนรูปไว", prosEn: "High smash power, effortless clears, quick snapback",
    suitableTh: "ผู้เล่นสายตบและออลราวด์ที่ต้องการพลังโดยไม่เจ็บข้อมือ", suitableEn: "Attacking players wanting power without joint stress",
    shop: "Yonex Official Flagship Store", img: IMG_A,
  }),
  makeRacket({
    id: "fb-yonex-astrox-100-zz", slug: "yonex-astrox-100-zz", model: "Yonex Astrox 100 ZZ",
    brandSlug: "yonex", brandName: "Yonex", country: "Japan",
    priceThb: 6590, priceUsd: 190, tier: "high", flex: "stiff", balance: "head_heavy",
    weightU: "3U", maxTension: 28, power: 98, control: 88, speed: 80, forgiveness: 68, balanceMm: 305,
    summaryTh: "อาวุธสายบุกตัวท็อปสุด ก้านแข็งแน่น 3U ส่งแรงตบกดจมคอร์ทสำหรับนักกีฬาแขนแข็งแรง",
    summaryEn: "Elite stiff 3U head-heavy weapon engineered for maximum steep smash transfer.",
    prosTh: "พลังตบสูงสุด เสถียรแม่นยำ ลูกกดจม", prosEn: "Peak smash momentum, rock-solid frame stability",
    suitableTh: "ผู้เล่นระดับแข่งขันสายบุกท้ายคอร์ทที่ไม่มีอาการบาดเจ็บแขน", suitableEn: "Competitive rear-court attackers with zero joint issues",
    shop: "Yonex Official Flagship Store", img: IMG_A,
  }),
  makeRacket({
    id: "fb-yonex-nanoflare-700-pro", slug: "yonex-nanoflare-700-pro", model: "Yonex Nanoflare 700 Pro",
    brandSlug: "yonex", brandName: "Yonex", country: "Japan",
    priceThb: 6290, priceUsd: 180, tier: "high", flex: "medium", balance: "head_light",
    weightU: "4U", maxTension: 28, power: 84, control: 92, speed: 96, forgiveness: 88, balanceMm: 290,
    summaryTh: "ราชาแห่งเกมดาดเร็วและสวนกลับ หน้าไม้ไว สปริงหัวเบา ลดภาระข้อมือได้อย่างดีเยี่ยม",
    summaryEn: "Speed and drive champion with quick frame snap and head-light agility.",
    prosTh: "เร็วจัด เคลื่อนไหวง่าย คอนโทรลทิศทางแม่นยำ", prosEn: "Blazing swing speed, easy maneuverability, pinpoint control",
    suitableTh: "ผู้เล่นคู่สายดักหน้าเน็ตและเกมรับสวนกลับ", suitableEn: "Front-court doubles players prioritizing speed and control",
    shop: "Yonex Official Flagship Store", img: IMG_A,
  }),
  makeRacket({
    id: "fb-yonex-arcsaber-11-pro", slug: "yonex-arcsaber-11-pro", model: "Yonex Arcsaber 11 Pro",
    brandSlug: "yonex", brandName: "Yonex", country: "Japan",
    priceThb: 6190, priceUsd: 175, tier: "high", flex: "stiff", balance: "even",
    weightU: "4U", maxTension: 27, power: 87, control: 96, speed: 88, forgiveness: 80, balanceMm: 295,
    summaryTh: "ไม้คอนโทรลระดับทัวร์ หน้าไม้จับลูกนาน วางลูกหยอดและดึงจังหวะแม่นยำสุดขีด",
    summaryEn: "Tour control benchmark with extended shuttle hold for razor-sharp placement.",
    prosTh: "คอนโทรลระดับสูงสุด เสถียรทุกเหลี่ยม", prosEn: "Best-in-class precision and shuttle pocketing",
    suitableTh: "ผู้เล่นเดี่ยวหรือคู่สลับตำแหน่งระดับขั้นสูงขึ้นไป", suitableEn: "Advanced singles and rotational all-court players",
    shop: "Yonex Official Flagship Store", img: IMG_B,
  }),
  makeRacket({
    id: "fb-victor-thruster-k-onex", slug: "victor-thruster-k-onex", model: "Victor Thruster K Onex",
    brandSlug: "victor", brandName: "Victor", country: "Taiwan",
    priceThb: 2790, priceUsd: 80, tier: "mid", flex: "flexible", balance: "head_heavy",
    weightU: "4U", maxTension: 27, power: 85, control: 80, speed: 84, forgiveness: 88, balanceMm: 300,
    summaryTh: "ไม้สายบุกสุดคุ้มค่า ก้านอ่อนช่วยส่งแรงตบสบาย สวีทสปอตกว้าง เป็นมิตรกับข้อมือ",
    summaryEn: "Great value attacking racket with flexible shaft for smooth arm-friendly power.",
    prosTh: "คุ้มราคา ตีง่าย สบายแขน ลูกตบมีน้ำหนัก", prosEn: "Exceptional value, easy flex, arm-friendly smashes",
    suitableTh: "มือใหม่ถึงกลางที่ชอบเกมบุกแต่กลัวเจ็บแขน", suitableEn: "Beginner-intermediate attackers prioritizing comfort",
    shop: "Victor Sport Official", img: IMG_B,
  }),
  makeRacket({
    id: "fb-felet-woven-tj-1000", slug: "felet-woven-tj-1000", model: "Felet Woven TJ 1000",
    brandSlug: "felet", brandName: "Felet", country: "Malaysia",
    priceThb: 3190, priceUsd: 90, tier: "mid", flex: "medium", balance: "even",
    weightU: "4U", maxTension: 35, power: 88, control: 89, speed: 90, forgiveness: 85, balanceMm: 295,
    summaryTh: "เฟรมคาร์บอน Woven แกร่งพิเศษ รองรับปอนด์สูง ตอบสนองไวทั้งดาดและตบในงบกลาง",
    summaryEn: "Woven graphite powerhouse combining speed, solid control, and high tension support.",
    prosTh: "หน้าไม้แน่น คุ้มงบมาก เล่นได้รอบคอร์ท", prosEn: "Crisp solid frame, remarkable mid-range value",
    suitableTh: "ผู้เล่นระดับกลาง-เก๋าที่เล่นคู่สลับรุกรับ", suitableEn: "Intermediate to advanced rotational doubles players",
    shop: "Felet Thailand Official", img: IMG_A,
  }),
  makeRacket({
    id: "fb-lining-windstorm-72", slug: "lining-windstorm-72", model: "Li-Ning Windstorm 72",
    brandSlug: "li-ning", brandName: "Li-Ning", country: "China",
    priceThb: 3290, priceUsd: 95, tier: "mid", flex: "flexible", balance: "head_light",
    weightU: "5U", maxTension: 30, power: 78, control: 86, speed: 97, forgiveness: 92, balanceMm: 292,
    summaryTh: "ไม้น้ำหนักเบาพิเศษ 5U สวิงไวสุดขีด ถนอมข้อมือและหัวไหล่ได้ดีเยี่ยม",
    summaryEn: "Ultralight 5U agility frame built for lightning net exchanges and joint comfort.",
    prosTh: "เบาสบายแขน ดักหน้าเน็ตไว ลดอาการล้า", prosEn: "Featherlight speed, effortless net defense, zero arm fatigue",
    suitableTh: "มือหน้าเน็ต หรือผู้ที่มีอาการปวดข้อมือ/หัวไหล่", suitableEn: "Front-court players or those protecting wrist and shoulder",
    shop: "Li-Ning Official Store", img: IMG_B,
  }),
  makeRacket({
    id: "fb-yonex-arcsaber-7-play", slug: "yonex-arcsaber-7-play", model: "Yonex Arcsaber 7 Play",
    brandSlug: "yonex", brandName: "Yonex", country: "Japan",
    priceThb: 1690, priceUsd: 50, tier: "budget", flex: "medium", balance: "even",
    weightU: "4U", maxTension: 27, power: 78, control: 86, speed: 80, forgiveness: 92, balanceMm: 293,
    summaryTh: "ไม้เริ่มต้นงบประหยัด สเปกบาลานซ์กลาง ควบคุมง่าย สวีทสปอตกว้าง เล่นได้ทุกจังหวะ",
    summaryEn: "Budget all-around racket with even balance and forgiving sweetspot.",
    prosTh: "ราคาเข้าถึงง่าย คอนโทรลง่าย ไม่ล้าแขน", prosEn: "Affordable, forgiving sweetspot, easy handling",
    suitableTh: "ผู้เล่นระดับเริ่มต้นถึงกลางที่ต้องการไม้อเนกประสงค์", suitableEn: "Beginner and recreational all-round players",
    shop: "Yonex Official Flagship Store", img: IMG_B,
  }),
  makeRacket({
    id: "fb-vs-blade-7300", slug: "vs-blade-7300", model: "VS Blade 7300",
    brandSlug: "vs", brandName: "VS", country: "Thailand",
    priceThb: 1190, priceUsd: 35, tier: "budget", flex: "flexible", balance: "head_light",
    weightU: "5U", maxTension: 30, power: 76, control: 83, speed: 92, forgiveness: 94, balanceMm: 290,
    summaryTh: "รุ่นยอดฮิตสายคุ้มค่าจาก VS น้ำหนักเบา 5U หัวเบา ดาดง่ายและเซฟข้อต่อสุดๆ",
    summaryEn: "Fan-favorite budget 5U head-light racket with effortless speed and arm safety.",
    prosTh: "ราคาประหยัดมาก เบาคล่องมือ ตีง่าย", prosEn: "Super affordable, nimble 5U handling, joint friendly",
    suitableTh: "มือใหม่ มือหน้าเน็ต หรือผู้ที่ต้องการไม้ถนอมข้อมืองบประหยัด", suitableEn: "Beginners and front-court players on a budget",
    shop: "VS Sports Official Store", img: IMG_A,
  }),
  makeRacket({
    id: "fb-apacs-z-ziggler", slug: "apacs-z-ziggler", model: "Apacs Z-Ziggler",
    brandSlug: "apacs", brandName: "Apacs", country: "Malaysia",
    priceThb: 1490, priceUsd: 42, tier: "budget", flex: "medium", balance: "head_heavy",
    weightU: "4U", maxTension: 38, power: 89, control: 82, speed: 84, forgiveness: 86, balanceMm: 298,
    summaryTh: "ตำนานไม้ตบสุดคุ้มจาก Apacs เฟรมทนแรงตึงสูง ตบสนุกสะใจในราคาจับต้องได้",
    summaryEn: "Legendary budget smasher with compact frame stability and high tension durability.",
    prosTh: "ตบแรงเกินราคา เฟรมแข็งแรงทนทาน", prosEn: "Punchy smash power beyond price, ultra-durable frame",
    suitableTh: "สายบุกงบประหยัดที่ต้องการพลังตบท้ายคอร์ท", suitableEn: "Budget rear-court attackers wanting crisp power",
    shop: "Apacs Official Mall", img: IMG_A,
  }),
];

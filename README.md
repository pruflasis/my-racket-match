# MyRacketMatch (MRM) - Production-Grade Badminton Gear Advisor

แพลตฟอร์มวิเคราะห์และแนะนำไม้แบดมินตันและเอ็นอัจฉริยะตามหลักชีวกลศาสตร์ (Biomechanics) ป้องกันอาการบาดเจ็บข้อมือและข้อศอก (Tennis Elbow) พร้อมระบบเปรียบเทียบสเปก ลิงก์ร้านค้าทางการ และระบบจัดการโฆษณาครบวงจร

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 16+ (App Router), React 19, TypeScript (Strict Mode).
- **Styling**: Tailwind CSS, Lucide React Icons.
- **Internationalization (i18n)**: `next-intl` (รองรับภาษาไทย `th` [ค่าเริ่มต้น] และภาษาอังกฤษ `en`).
- **Database & Auth**: Supabase (`@supabase/ssr` & `@supabase/supabase-js`) ผสานใน Middleware สำหรับ Session Refresh และ Routing.
- **Storage**: Cloudflare R2 (S3-compatible) สำหรับอัปโหลดรูปภาพความเร็วสูง.
- **SEO & Compliance**: Dynamic `sitemap.xml`, `robots.txt`, PDPA-compliant Privacy Policy, OpenGraph & Structured Data (JSON-LD).

---

## 🔑 Environment Variables (`.env.local`)

กรุณาสร้างหรือตั้งค่าตัวแปรสภาพแวดล้อมดังต่อไปนี้:

```env
# Site URL
NEXT_PUBLIC_SITE_URL=https://myracketmatch.com

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Cloudflare R2 Image Storage
R2_ACCESS_KEY_ID=your-r2-access-key-id
R2_SECRET_ACCESS_KEY=your-r2-secret-access-key
R2_ENDPOINT=https://your-account-id.r2.cloudflarestorage.com
R2_BUCKET_NAME=myracketmatch-images
NEXT_PUBLIC_R2_PUBLIC_URL=https://pub-your-id.r2.dev
```

---

## 🗄️ Database Setup (Supabase SQL)

หากยังไม่ได้เพิ่มคอลัมน์ระบบโฆษณา ให้รันคำสั่ง SQL ต่อไปนี้ใน Supabase SQL Editor:

```sql
-- เพิ่มคอลัมน์รองรับ Google AdSense Publisher ID ในตาราง sponsor_settings
ALTER TABLE public.sponsor_settings 
ADD COLUMN IF NOT EXISTS adsense_client_id text;

-- เพิ่มคอลัมน์วันหมดอายุสัญญา ในตาราง sponsor_banners
ALTER TABLE public.sponsor_banners 
ADD COLUMN IF NOT EXISTS expires_at timestamptz;
```

---

## 🏸 Smart Ad & Monetization System

ระบบโฆษณาของ MyRacketMatch ออกแบบตามหลัก **Non-Intrusive & Zero Layout Shift (CLS = 0)**:

1. **สล็อตโฆษณาครบทั้ง 6 ตำแหน่ง**:
   - `popup`: หน้าต่างโปรโมชัน (ขนาดแนะนำ `800 × 500 px`, `minHeight: 320`)
   - `matchResults`: ผลลัพธ์การจับคู่ไม้ (ขนาดแนะนำ `1200 × 250 px`, `minHeight: 220`)
   - `gearCatalog`: หน้ารวมอุปกรณ์ (ขนาดแนะนำ `1200 × 150 px`, `minHeight: 140`)
   - `specCompare`: หน้าเปรียบเทียบสเปก (ขนาดแนะนำ `1200 × 150 px`, `minHeight: 140`)
   - `gearDetail`: หน้ารายละเอียดอุปกรณ์ (ขนาดแนะนำ `1200 × 150 px`, `minHeight: 140`)
   - `homeBottom`: หน้าแรกด้านล่าง (ขนาดแนะนำ `1200 × 150 px`, `minHeight: 140`)

2. **ระบบ Auto-Expiry Fallback อัตโนมัติ**:
   - ป้ายจะถือว่า Active ก็ต่อเมื่อ `isActive === true`, มีรูปภาพ และยังไม่เกินกำหนดวันหมดสัญญา (`expiresAt`)
   - หากยังไม่มีรูปภาพ หรือวันปัจจุบันเลยวันหมดสัญญาแล้ว ระบบจะสลับไปแสดงป้าย **Mockup เช่าพื้นที่โฆษณา** โดยอัตโนมัติทันที
   - ป้าย Mockup มีช่องทางติดต่อที่คลิกได้จริง: อีเมล `adison_aus@hotmail.com` และโทรศัพท์ `094-965-6199`

3. **Google AdSense ปลอดภัย 100%**:
   - โหลดสคริปต์เฉพาะเมื่อได้รับรหัส `ca-pub-` ที่ถูกต้องเท่านั้น
   - ห้ามรัน AdSense ใน `SponsorPopup` โดยเด็ดขาดตามนโยบายข้อกำหนดของ Google

4. **Outbound Affiliate Links**:
   - ลิงก์ร้านค้าทางการทั้งหมดเปิดด้วย `target="_blank" rel="sponsored noopener noreferrer"` และบันทึกสถิติไปยัง `public.click_logs`

---

## 🚀 Getting Started

ติดตั้ง dependencies และรันเซิร์ฟเวอร์สำหรับการพัฒนา:

```bash
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) บนเว็บเบราว์เซอร์

ตรวจสอบคุณภาพโค้ดก่อน Deploy:

```bash
npx tsc --noEmit
npm run lint
npm run build
```


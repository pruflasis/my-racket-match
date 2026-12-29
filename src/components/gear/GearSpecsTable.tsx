import type { RacketWithRelations } from "@/lib/matcher/types";
import { Gauge, Scale, Dumbbell, Shield, Activity, Target } from "lucide-react";

interface GearSpecsTableProps {
  racket: RacketWithRelations;
  locale: string;
}

export function GearSpecsTable({ racket, locale }: GearSpecsTableProps) {
  const isTh = locale === "th";

  const extra =
    racket.extra_specs && typeof racket.extra_specs === "object"
      ? (racket.extra_specs as Record<string, unknown>)
      : {};

  const balanceMm = typeof extra.balancePointMm === "number" ? extra.balancePointMm : null;

  const formatFlex = (flex: string | null) => {
    if (flex === "flexible") return isTh ? "ก้านอ่อน (Flexible)" : "Flexible";
    if (flex === "stiff") return isTh ? "ก้านแข็ง (Stiff)" : "Stiff";
    return isTh ? "ก้านปานกลาง (Medium)" : "Medium";
  };

  const formatBalance = (bal: string | null) => {
    if (bal === "head_heavy") return isTh ? "หัวหนัก (Head Heavy)" : "Head Heavy";
    if (bal === "head_light") return isTh ? "หัวเบา (Head Light)" : "Head Light";
    return isTh ? "บาลานซ์กลาง (Even Balance)" : "Even Balance";
  };

  const specsList = [
    {
      icon: <Scale className="h-4 w-4 text-emerald-600" />,
      label: isTh ? "จุดสมดุล (Balance)" : "Balance Point",
      value: balanceMm ? `${formatBalance(racket.balance_type)} (${balanceMm} mm)` : formatBalance(racket.balance_type),
    },
    {
      icon: <Activity className="h-4 w-4 text-teal-600" />,
      label: isTh ? "ความแข็งของก้าน (Flex)" : "Shaft Stiffness",
      value: formatFlex(racket.shaft_flex),
    },
    {
      icon: <Dumbbell className="h-4 w-4 text-cyan-600" />,
      label: isTh ? "น้ำหนักเฟรม (Weight)" : "Frame Weight",
      value: racket.weight_u ? `${racket.weight_u} (approx. 80-84g)` : "4U",
    },
    {
      icon: <Gauge className="h-4 w-4 text-blue-600" />,
      label: isTh ? "แรงตึงเอ็นสูงสุด" : "Max String Tension",
      value: racket.max_tension_lbs ? `${racket.max_tension_lbs} lbs` : "28 lbs",
    },
    {
      icon: <Shield className="h-4 w-4 text-indigo-600" />,
      label: isTh ? "ระดับราคา (Tier)" : "Price Tier",
      value: racket.price_tier ? racket.price_tier.toUpperCase() : "MID",
    },
    {
      icon: <Target className="h-4 w-4 text-amber-600" />,
      label: isTh ? "ประเทศต้นกำเนิดแบรนด์" : "Brand Origin",
      value: racket.brand?.country_origin || "Japan",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
      <div className="border-b border-slate-100 bg-slate-50/50 px-5 py-3">
        <h3 className="text-sm font-bold text-slate-900">
          {isTh ? "ตารางสเปกทางเทคนิค" : "Technical Specification Table"}
        </h3>
      </div>

      <dl className="divide-y divide-slate-100">
        {specsList.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between px-5 py-3.5 sm:flex-row sm:items-center"
          >
            <dt className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              {item.icon}
              <span>{item.label}</span>
            </dt>
            <dd className="mt-1 text-xs sm:text-sm font-bold text-slate-900 sm:mt-0">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

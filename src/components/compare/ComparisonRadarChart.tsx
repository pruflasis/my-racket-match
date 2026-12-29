import React from "react";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { computeRadarMetrics } from "@/lib/matcher/engine";

interface ComparisonRadarChartProps {
  rackets: RacketWithRelations[];
  locale?: string;
  size?: number;
}

const PALETTE = [
  { stroke: "#059669", fill: "rgba(5, 150, 105, 0.18)", dot: "#059669", name: "Emerald" },
  { stroke: "#2563eb", fill: "rgba(37, 99, 235, 0.18)", dot: "#2563eb", name: "Blue" },
  { stroke: "#d97706", fill: "rgba(217, 119, 6, 0.18)", dot: "#d97706", name: "Amber" },
];

export function ComparisonRadarChart({
  rackets,
  locale = "th",
  size = 340,
}: ComparisonRadarChartProps) {
  const isTh = locale === "th";

  const axisLabels = [
    { key: "power", label: isTh ? "พลังตบ" : "Power" },
    { key: "speed", label: isTh ? "ความเร็ว" : "Speed" },
    { key: "control", label: isTh ? "คอนโทรล" : "Control" },
    { key: "forgiveness", label: isTh ? "ตีง่าย" : "Forgiveness" },
    { key: "armComfort", label: isTh ? "ถนอมแขน" : "Arm Comfort" },
  ];

  const center = 170;
  const maxRadius = 100;
  const numAxes = axisLabels.length;
  const angleStep = (2 * Math.PI) / numAxes;
  const startAngle = -Math.PI / 2;
  const levels = [0.25, 0.5, 0.75, 1];

  const getCoordinates = (index: number, ratio: number) => {
    const angle = startAngle + index * angleStep;
    const r = maxRadius * ratio;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  const racketData = rackets.slice(0, 3).map((racket, rIdx) => {
    const metrics = computeRadarMetrics(racket);
    const points = axisLabels.map((axis, aIdx) => {
      const val = metrics[axis.key as keyof typeof metrics] || 75;
      const ratio = Math.max(0.2, Math.min(1, val / 100));
      return { ...getCoordinates(aIdx, ratio), val };
    });
    const polygonPath = points.map((p) => `${p.x},${p.y}`).join(" ");
    return {
      racket,
      color: PALETTE[rIdx % PALETTE.length],
      points,
      polygonPath,
      metrics,
    };
  });

  return (
    <div className="flex w-full flex-col items-center justify-center">
      {/* Legend Header */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
        {racketData.map((d) => (
          <div
            key={d.racket.id}
            className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-800 shadow-2xs"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: d.color.stroke }}
            />
            <span className="truncate max-w-[140px] sm:max-w-[200px]">
              {d.racket.model_name}
            </span>
          </div>
        ))}
      </div>

      {/* Pure SVG Radar */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 340 340"
        className="h-auto w-full max-w-[320px] select-none overflow-visible drop-shadow-xs"
        aria-label="Head-to-head badminton performance radar chart"
      >
        {/* Background Web Polygons */}
        {levels.map((level) => {
          const points = axisLabels.map((_, i) => getCoordinates(i, level));
          const path = points.map((p) => `${p.x},${p.y}`).join(" ");
          return (
            <polygon
              key={level}
              points={path}
              fill={level === 1 ? "#f8fafc" : "transparent"}
              stroke="#e2e8f0"
              strokeWidth="1.2"
              strokeDasharray={level < 1 ? "3 3" : undefined}
            />
          );
        })}

        {/* Spoke Lines */}
        {axisLabels.map((_, i) => {
          const outer = getCoordinates(i, 1);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />
          );
        })}

        {/* Value Polygons */}
        {racketData.map((d) => (
          <polygon
            key={d.racket.id}
            points={d.polygonPath}
            fill={d.color.fill}
            stroke={d.color.stroke}
            strokeWidth="2.5"
            className="transition-all duration-300"
          />
        ))}

        {/* Point Markers */}
        {racketData.map((d) =>
          d.points.map((p, i) => (
            <circle
              key={`${d.racket.id}-${i}`}
              cx={p.x}
              cy={p.y}
              r="4"
              fill={d.color.stroke}
              stroke="#ffffff"
              strokeWidth="1.8"
            />
          ))
        )}

        {/* Axis Labels */}
        {axisLabels.map((axis, i) => {
          const labelCoord = getCoordinates(i, 1.25);
          return (
            <text
              key={axis.key}
              x={labelCoord.x}
              y={labelCoord.y}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-slate-800 text-[11px] font-bold"
            >
              {axis.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

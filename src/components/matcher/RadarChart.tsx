import React from "react";
import type { RadarMetrics } from "@/lib/matcher/types";

interface RadarChartProps {
  metrics: RadarMetrics;
  locale?: string;
  size?: number;
}

export function RadarChart({ metrics, locale = "th", size = 320 }: RadarChartProps) {
  const isTh = locale === "th";

  const axes = [
    { key: "power", label: isTh ? "พลังตบ" : "Power", val: metrics.power },
    { key: "speed", label: isTh ? "ความเร็ว" : "Speed", val: metrics.speed },
    { key: "control", label: isTh ? "คอนโทรล" : "Control", val: metrics.control },
    { key: "forgiveness", label: isTh ? "ตีง่าย" : "Forgiveness", val: metrics.forgiveness },
    { key: "armComfort", label: isTh ? "ถนอมแขน" : "Arm Comfort", val: metrics.armComfort },
  ];

  const center = 160;
  const maxRadius = 90;
  const numAxes = axes.length;
  const angleStep = (2 * Math.PI) / numAxes;
  const startAngle = -Math.PI / 2;

  // Grid concentric circles / polygons
  const levels = [0.25, 0.5, 0.75, 1];

  const getCoordinates = (index: number, ratio: number) => {
    const angle = startAngle + index * angleStep;
    const r = maxRadius * ratio;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Build polygon path for data
  const dataPoints = axes.map((axis, i) => {
    const ratio = Math.max(0.2, Math.min(1, axis.val / 100));
    return getCoordinates(i, ratio);
  });
  const dataPolygonPath = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="flex w-full flex-col items-center justify-center overflow-hidden">
      <svg
        width={size}
        height={size}
        viewBox="0 0 320 320"
        className="h-auto w-full max-w-[300px] select-none overflow-visible drop-shadow-xs"
        aria-label="Badminton performance radar chart"
      >
        {/* Background Web Polygons */}
        {levels.map((level) => {
          const points = axes.map((_, i) => getCoordinates(i, level));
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
        {axes.map((_, i) => {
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

        {/* Value Polygon Area */}
        <polygon
          points={dataPolygonPath}
          fill="rgba(16, 185, 129, 0.22)"
          stroke="#059669"
          strokeWidth="2.5"
          className="transition-all duration-500 ease-out"
        />

        {/* Data Point Markers */}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4.5"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="2"
          />
        ))}

        {/* Axis Labels & Values */}
        {axes.map((axis, i) => {
          const labelCoord = getCoordinates(i, 1.25);
          return (
            <g key={axis.key}>
              <text
                x={labelCoord.x}
                y={labelCoord.y - 4}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-slate-800 text-[11px] font-bold"
              >
                {axis.label}
              </text>
              <text
                x={labelCoord.x}
                y={labelCoord.y + 11}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-emerald-700 text-[11px] font-extrabold"
              >
                {axis.val}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

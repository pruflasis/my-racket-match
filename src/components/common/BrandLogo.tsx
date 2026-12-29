"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  subtitle?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 32, title: "text-sm sm:text-base", sub: "text-[9px]" },
  md: { icon: 38, title: "text-base sm:text-lg", sub: "text-[10px]" },
  lg: { icon: 44, title: "text-lg sm:text-xl", sub: "text-[11px]" },
};

export function BrandLogoIcon({
  size = 38,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <BrandLogoMark size={size} className={className} />;
  }

  return (
    <Image
      src="/images/logo.png"
      alt={siteConfig.name}
      width={size}
      height={size}
      className={`shrink-0 rounded-xl object-contain drop-shadow-xs ${className}`}
      onError={() => setHasError(true)}
      priority
    />
  );
}

export function BrandLogoMark({
  size = 38,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="mrm-shield-grad"
          x1="8"
          y1="4"
          x2="56"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient
          id="mrm-gold-grad"
          x1="25"
          y1="22"
          x2="39"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <clipPath id="mrm-string-clip">
          <ellipse cx="32" cy="29" rx="15.5" ry="18.5" />
        </clipPath>
      </defs>

      {/* Rounded sporty shield base */}
      <path
        d="M32 3.5L53.5 11.2C56.2 12.1 58 14.7 58 17.6V30.8C58 45.2 46.8 55.2 33.4 60.2C32.5 60.5 31.5 60.5 30.6 60.2C17.2 55.2 6 45.2 6 30.8V17.6C6 14.7 7.8 12.1 10.5 11.2L32 3.5Z"
        fill="url(#mrm-shield-grad)"
      />
      {/* Inner rim border */}
      <path
        d="M32 7.2L51.2 14.1C53 14.8 54.3 16.5 54.3 18.5V30.6C54.3 42.9 44.8 51.7 32 56.5C19.2 51.7 9.7 42.9 9.7 30.6V18.5C9.7 16.5 11 14.8 12.8 14.1L32 7.2Z"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.4"
      />

      {/* Racket string bed mesh clipped inside head oval */}
      <g
        clipPath="url(#mrm-string-clip)"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.15"
      >
        <line x1="22" y1="10" x2="22" y2="48" />
        <line x1="27" y1="10" x2="27" y2="48" />
        <line x1="32" y1="10" x2="32" y2="48" />
        <line x1="37" y1="10" x2="37" y2="48" />
        <line x1="42" y1="10" x2="42" y2="48" />
        <line x1="16" y1="19" x2="48" y2="19" />
        <line x1="16" y1="24" x2="48" y2="24" />
        <line x1="16" y1="29" x2="48" y2="29" />
        <line x1="16" y1="34" x2="48" y2="34" />
        <line x1="16" y1="39" x2="48" y2="39" />
      </g>

      {/* Racket frame rim */}
      <ellipse
        cx="32"
        cy="29"
        rx="15.5"
        ry="18.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeOpacity="0.92"
      />

      {/* Stylized shuttlecock feathers radiating up */}
      <g
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M29.2 44.5L22.5 22.8" strokeOpacity="0.9" />
        <path d="M32 43.8L32 18.2" strokeOpacity="0.95" />
        <path d="M34.8 44.5L41.5 22.8" strokeOpacity="0.9" />
        {/* Feather connecting collar arcs */}
        <path
          d="M25.6 33.2C27.5 34.4 30 34.8 32 34.8C34 34.8 36.5 34.4 38.4 33.2"
          strokeOpacity="0.85"
          strokeWidth="1.4"
        />
        <path
          d="M28.2 41.2C29.4 41.8 30.8 42.1 32 42.1C33.2 42.1 34.6 41.8 35.8 41.2"
          strokeOpacity="0.9"
          strokeWidth="1.5"
        />
      </g>

      {/* Golden Sweet Spot focal circle */}
      <circle
        cx="32"
        cy="28"
        r="8.2"
        fill="#F59E0B"
        fillOpacity="0.26"
      />
      <circle
        cx="32"
        cy="28"
        r="5.6"
        fill="url(#mrm-gold-grad)"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />

      {/* Shuttlecock cork tip */}
      <path
        d="M28.4 45.2H35.6C35.6 47.6 34 49.4 32 49.4C30 49.4 28.4 47.6 28.4 45.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function BrandLogo({
  size = "md",
  showText = true,
  subtitle = "Badminton Advisor",
  className = "",
}: BrandLogoProps) {
  const cfg = SIZE_MAP[size];

  return (
    <span className={`inline-flex items-center gap-2.5 min-w-0 ${className}`}>
      <BrandLogoIcon size={cfg.icon} />
      {showText && (
        <span className="flex flex-col leading-tight min-w-0">
          <span
            className={`font-extrabold tracking-tight text-slate-900 truncate ${cfg.title}`}
          >
            {siteConfig.name}
          </span>
          {subtitle && (
            <span
              className={`font-semibold tracking-wider text-emerald-600 uppercase truncate ${cfg.sub}`}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}

import React from "react";

interface BrandLogoProps {
  size?: number;
  variant?: "forest" | "emerald";
  className?: string;
}

export function BrandLogo({ size = 36, variant = "emerald", className = "" }: BrandLogoProps) {
  const bgClass =
    variant === "emerald"
      ? "bg-white/95 border-emerald-400/40"
      : "bg-slate-900 border-emerald-500/45";

  return (
    <div
      style={{ width: size, height: size }}
      className={`shrink-0 inline-flex items-center justify-center rounded-xl border p-1 overflow-hidden ${bgClass} ${className}`}
      aria-label="Campaign Intelligence logo"
    >
      <img
        src="/images/hero-campaign-ai.png"
        alt="Campaign Intelligence"
        className="w-full h-full object-contain select-none"
      />
    </div>
  );
}

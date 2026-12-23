import React from "react";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Custom geometric GLITCH 2.0 emblem — offset sliced signal bars forming an
 * abstract "G" / displaced grid frame. Pure crisp vector geometry.
 */
export default function BrandMark({ size = "md", className = "" }: BrandMarkProps) {
  const dims =
    size === "sm"
      ? "w-7 h-7"
      : size === "lg"
      ? "w-11 h-11"
      : "w-9 h-9";

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-lg border border-line-strong bg-surface/90 overflow-hidden shrink-0 ${dims} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[72%] h-[72%]"
      >
        {/* Displaced chromatic echo layers */}
        <path
          d="M27 8H9V28H27V18H17"
          stroke="#536DFF"
          strokeWidth="2.8"
          strokeLinecap="square"
          transform="translate(-1.5, 0)"
          opacity="0.65"
        />
        <path
          d="M27 8H9V28H27V18H17"
          stroke="#8B5CF6"
          strokeWidth="2.8"
          strokeLinecap="square"
          transform="translate(1.5, 0)"
          opacity="0.55"
        />
        {/* Crisp primary signal frame with intentional horizontal slice break */}
        <path d="M28 8H9V16" stroke="#F5F6FA" strokeWidth="2.8" strokeLinecap="square" />
        <path d="M11 20V28H27V18H18" stroke="#F5F6FA" strokeWidth="2.8" strokeLinecap="square" />
        {/* Fragment pixel accent */}
        <rect x="24" y="12" width="4" height="3" fill="#536DFF" />
      </svg>
    </span>
  );
}

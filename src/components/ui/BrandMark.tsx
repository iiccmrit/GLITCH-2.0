import React from "react";

interface BrandMarkProps {
  size?: "sm" | "md";
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Compact geometric GLITCH 2.0 emblem — crisp sliced frame echoing a broken
 * grid cell with tiny violet & cyan offset strokes.
 */
export default function BrandMark({
  size = "md",
  tone = "light",
  className = "",
}: BrandMarkProps) {
  const dims = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const boxClass =
    tone === "dark"
      ? "bg-graphite border-slate-line"
      : "bg-chalk border-ink/80";
  const mainStroke = tone === "dark" ? "#F5F4F0" : "#16171A";
  const violetStroke = tone === "dark" ? "#A78BFA" : "#6D28D9";
  const cyanStroke = tone === "dark" ? "#22D3EE" : "#0E7490";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg border shrink-0 ${dims} ${boxClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[68%] h-[68%]"
      >
        <path
          d="M23 7H8V25H23V16H15"
          stroke={violetStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-1.3, 0.8)"
          opacity="0.7"
        />
        <path
          d="M23 7H8V25H23V16H15"
          stroke={cyanStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(1.3, -0.8)"
          opacity="0.65"
        />
        <path
          d="M24 7H8V14"
          stroke={mainStroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 18V25H23V16H16"
          stroke={mainStroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

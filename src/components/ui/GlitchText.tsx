import React from "react";

interface GlitchTextProps {
  children: string;
  className?: string;
  ambient?: boolean;
  as?: "span" | "h1" | "h2" | "div";
}

/**
 * Controlled chromatic-slice glitch accent text.
 * Uses pure CSS clip-path offsets (zero layout shift, respects prefers-reduced-motion).
 */
export default function GlitchText({
  children,
  className = "",
  ambient = false,
  as: Component = "span",
}: GlitchTextProps) {
  return (
    <Component
      className={`glitch-wordmark ${className}`}
      data-text={children}
      data-ambient={ambient ? "true" : undefined}
    >
      {children}
    </Component>
  );
}

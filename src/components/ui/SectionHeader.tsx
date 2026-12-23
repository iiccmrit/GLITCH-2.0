import React from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent editorial section heading with numbered index, concise eyebrow,
 * and tight Space Grotesk display hierarchy.
 */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "text-center mx-auto max-w-3xl flex flex-col items-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 mb-5 ${isCenter ? "justify-center" : ""}`}
      >
        <span className="font-mono text-[11px] font-medium text-signal tracking-[0.18em]">
          {index}
        </span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl lg:text-[64px] tracking-[-0.035em] leading-[0.95] text-ink uppercase">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 sm:mt-6 text-muted text-base sm:text-lg leading-relaxed font-sans ${isCenter ? "max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

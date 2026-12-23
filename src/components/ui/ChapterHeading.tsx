import React from "react";

interface ChapterHeadingProps {
  chapter: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

/**
 * Editorial chapter heading with subtle mono index, crisp hairline rule,
 * bold Bricolage Grotesque title, and generous readability.
 */
export default function ChapterHeading({
  chapter,
  label,
  title,
  description,
  tone = "light",
  align = "left",
  className = "",
}: ChapterHeadingProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "text-center mx-auto max-w-2xl flex flex-col items-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-4 ${isCenter ? "justify-center" : ""}`}
      >
        <span
          className={`font-mono text-[11px] font-medium tracking-[0.14em] ${
            isDark ? "text-violet-bright" : "text-violet-accent"
          }`}
        >
          {chapter}
        </span>
        <span
          className={`h-px w-6 ${isDark ? "bg-slate-line" : "bg-rule-strong"}`}
          aria-hidden="true"
        />
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
            isDark ? "text-on-dark-muted" : "text-ink-muted"
          }`}
        >
          {label}
        </span>
      </div>

      <h2
        className={`font-display font-bold tracking-[-0.03em] leading-[1.02] text-[clamp(2rem,4.5vw,3.35rem)] ${
          isDark ? "text-on-dark" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-[1.68] font-sans max-w-[60ch] ${
            isDark ? "text-on-dark-muted" : "text-ink-soft"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

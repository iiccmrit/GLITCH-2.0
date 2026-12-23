import React from "react";

interface SignalTickerProps {
  items: string[];
}

/**
 * Top signal announcement strip inspired by editorial broadcast tickers.
 * Pauses on hover/focus and stops cleanly under prefers-reduced-motion.
 */
export default function SignalTicker({ items }: SignalTickerProps) {
  const repeated = [...items, ...items];

  return (
    <div
      className="signal-marquee relative z-50 h-8 w-full bg-void border-b border-line flex items-center overflow-hidden select-none"
      role="region"
      aria-label="Event announcements"
    >
      {/* Fixed left badge */}
      <div className="relative z-10 h-full px-3 sm:px-4 bg-signal text-void font-mono text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-1.5 shrink-0 border-r border-signal-hover/40">
        <span className="w-1.5 h-1.5 rounded-full bg-void" aria-hidden="true" />
        <span>SIGNAL</span>
      </div>

      {/* Scrolling ticker track */}
      <div className="relative flex-1 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-void via-void/80 to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-void via-void/80 to-transparent z-10"
          aria-hidden="true"
        />

        <div className="signal-marquee-track items-center pl-4">
          {repeated.map((item, idx) => (
            <span
              key={`${idx}-${item}`}
              className="inline-flex items-center gap-5 pr-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted whitespace-nowrap"
              aria-hidden={idx >= items.length}
            >
              <span>{item}</span>
              <span className="text-signal/80" aria-hidden="true">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

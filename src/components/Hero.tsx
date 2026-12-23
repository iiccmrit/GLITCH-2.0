"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import GlitchText from "@/components/ui/GlitchText";
import GlitchMonolith from "@/components/ui/GlitchMonolith";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/**
 * Only rendered when EVENT_CONFIG.dates.startIso contains a verified ISO date.
 * Never counts down to an invented or placeholder date.
 */
function VerifiedCountdown({ targetIso }: { targetIso: string }) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    live: boolean;
  } | null>(null);

  useEffect(() => {
    const target = new Date(targetIso).getTime();
    if (Number.isNaN(target)) return;

    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, live: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1000),
        live: false,
      });
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  if (!timeLeft) return null;

  return (
    <div className="flex flex-wrap items-center gap-5 sm:gap-7">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal">
        {timeLeft.live ? "EVENT LIVE" : "COUNTDOWN"}
      </span>
      <div className="flex items-baseline gap-5">
        {[
          { label: "D", value: timeLeft.days },
          { label: "H", value: timeLeft.hours },
          { label: "M", value: timeLeft.minutes },
          { label: "S", value: timeLeft.seconds },
        ].map((unit) => (
          <div key={unit.label} className="flex items-baseline gap-1 font-mono">
            <span className="text-lg sm:text-xl font-semibold text-ink tabular-nums">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="text-[10px] text-dim">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const registerHref = EVENT_CONFIG.participation.registrationUrl || "#register";
  const isExternalRegister = Boolean(EVENT_CONFIG.participation.registrationUrl);

  const statusItems = [
    { label: "Date", value: EVENT_CONFIG.dates.displayLabel || "Announcing Soon" },
    { label: "Venue", value: EVENT_CONFIG.venue.name || "Announcing Soon" },
    { label: "Edition", value: EVENT_CONFIG.edition },
  ];

  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 overflow-hidden bg-canvas"
    >
      {/* Subtle architectural background layers */}
      <div className="absolute inset-0 bg-glitch-grid opacity-70 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_65%_55%_at_70%_20%,rgba(83,109,255,0.12),transparent_68%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-void/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Identity Column */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: easeOutExpo }}
          >
            {/* Second Edition & Organizer Pill */}
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-1.5 rounded-2xl sm:rounded-full border border-line-strong bg-surface/85 mb-7 sm:mb-8">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-signal" aria-hidden="true" />
                <span className="font-mono text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink">
                  {EVENT_CONFIG.edition}
                </span>
              </span>
              <span className="hidden sm:inline text-line-strong" aria-hidden="true">
                |
              </span>
              <span className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-muted">
                {EVENT_CONFIG.organizer.name} ({EVENT_CONFIG.organizer.shortName})
              </span>
            </div>

            {/* Dominant Display Wordmark — Single Semantic H1 */}
            <h1 className="font-display font-bold tracking-[-0.045em] leading-[0.88] text-ink uppercase">
              <GlitchText
                ambient
                className="block text-[clamp(3.6rem,11vw,7.4rem)]"
              >
                GLITCH
              </GlitchText>
              <span className="flex items-baseline gap-3 sm:gap-5 mt-1">
                <span className="text-[clamp(3.4rem,10.5vw,7rem)] text-transparent bg-clip-text bg-gradient-to-r from-signal via-ink to-prism">
                  2.0
                </span>
                <span className="hidden sm:inline-block h-[2px] w-16 lg:w-24 bg-line-strong self-center" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm font-medium tracking-[0.22em] text-muted uppercase self-center">
                  {EVENT_CONFIG.editionCode}
                </span>
              </span>
            </h1>

            {/* Tagline */}
            <p className="mt-7 sm:mt-8 font-display font-semibold text-xl sm:text-2xl md:text-3xl tracking-[-0.02em] text-ink uppercase">
              {EVENT_CONFIG.tagline}
            </p>

            {/* Editorial Summary */}
            <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed max-w-xl font-sans">
              {EVENT_CONFIG.heroSummary}
            </p>

            {/* Actions */}
            <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href={registerHref}
                target={isExternalRegister ? "_blank" : undefined}
                rel={isExternalRegister ? "noopener noreferrer" : undefined}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>Register Now</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#about"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl border border-line-strong bg-surface/70 hover:bg-elevated hover:border-signal/50 text-ink font-mono text-xs font-medium uppercase tracking-[0.16em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              >
                <span>Explore GLITCH 2.0</span>
                <ArrowDownRight className="w-4 h-4 text-muted group-hover:text-signal transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Sculptural Artifact Column */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: easeOutExpo }}
          >
            <GlitchMonolith />
          </motion.div>
        </div>

        {/* Bottom Verified Status Rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: easeOutExpo }}
          className="mt-14 sm:mt-16 lg:mt-20 pt-7 border-t border-line flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 flex-1">
            {statusItems.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                  {item.label}
                </dt>
                <dd className="font-display font-medium text-sm sm:text-base text-ink tracking-tight">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {EVENT_CONFIG.dates.startIso ? (
            <VerifiedCountdown targetIso={EVENT_CONFIG.dates.startIso} />
          ) : (
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-line bg-surface/80 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted self-start lg:self-center">
              <span className="w-1.5 h-1.5 rounded-full bg-prism" aria-hidden="true" />
              <span>Countdown activates upon date confirmation</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

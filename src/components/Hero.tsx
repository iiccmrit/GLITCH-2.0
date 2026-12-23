"use client";

import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { QuestionDefaultScene } from "@/components/illustrations/StickFigures";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative bg-paper bg-paper-dots overflow-hidden pt-12 sm:pt-16 lg:pt-20 pb-14 sm:pb-20"
    >
      {/* Very soft tonal gradient so paper texture stays quiet behind text */}
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,246,242,0.75)_0%,rgba(247,246,242,0.45)_55%,rgba(247,246,242,0.95)_100%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typographic Identity */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Edition & Organizer Label */}
            <div className="inline-flex flex-col sm:flex-row sm:items-center gap-y-0.5 sm:gap-x-2.5 px-4 py-2 sm:py-1.5 rounded-2xl sm:rounded-full border border-rule-strong bg-chalk text-ink-soft mb-6">
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full bg-violet-accent shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                  {EVENT_CONFIG.edition}
                </span>
              </span>
              <span className="hidden sm:inline text-rule-strong" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.11em] sm:tracking-[0.12em] text-ink-muted">
                {EVENT_CONFIG.organizer.name} ({EVENT_CONFIG.organizer.shortName})
              </span>
            </div>

            {/* Dominant Display Title — Single Semantic H1 */}
            <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-ink">
              <span className="glitch-title-accent block text-[clamp(3.5rem,11.5vw,7.4rem)]">
                GLITCH
              </span>
              <span className="flex items-baseline gap-3 sm:gap-4 mt-1">
                <span className="text-[clamp(3.1rem,10vw,6.4rem)] text-violet-accent leading-[0.9]">
                  2.0
                </span>
                <span
                  className="hidden sm:inline-block h-[3px] w-14 lg:w-20 bg-cyan-accent self-center rounded-full"
                  aria-hidden="true"
                />
                <span
                  className="font-mono text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-ink-muted self-center"
                  aria-hidden="true"
                >
                  {EVENT_CONFIG.editionCode}
                </span>
              </span>
            </h1>

            {/* Primary Slogan */}
            <p className="mt-6 font-display font-bold text-2xl sm:text-3xl md:text-[2.1rem] tracking-[-0.025em] text-ink leading-tight">
              Break the{" "}
              <span className="relative inline-block">
                <span className="relative z-10">default.</span>
                <span
                  className="absolute left-0 right-0 bottom-0.5 h-2.5 bg-cyan-bright/30 -z-0 -rotate-1 rounded-sm"
                  aria-hidden="true"
                />
              </span>
            </p>

            {/* Concise Editorial Intro */}
            <p className="mt-4 text-ink-soft text-base sm:text-[17.5px] leading-[1.68] max-w-[54ch] font-sans">
              {EVENT_CONFIG.heroSummary}
            </p>

            {/* Honest, Functional Actions (never "Register Now" until a real URL exists) */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-ink hover:bg-violet-accent text-on-dark text-sm font-semibold transition-colors"
              >
                <span>Explore the event</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#registration"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-ink/25 bg-chalk hover:border-ink text-ink text-sm font-semibold transition-colors"
              >
                <span>Registration status</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Original Stick-Figure Composition */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[440px] rounded-[28px] border border-rule bg-chalk/90 p-5 sm:p-6 sketch-card">
              <div className="flex items-center justify-between mb-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                <span>Ch. 01</span>
                <span className="text-cyan-accent">Question the default</span>
              </div>
              <QuestionDefaultScene tone="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

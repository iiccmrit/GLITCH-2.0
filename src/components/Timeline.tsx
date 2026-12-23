"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, LayoutList, Play } from "lucide-react";
import { TIMELINE_MILESTONES } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const activeStage = TIMELINE_MILESTONES[activeIndex];
  const total = TIMELINE_MILESTONES.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section
      id="timeline"
      className="relative bg-canvas py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + View Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <SectionHeader
            index="04"
            eyebrow="Timeline"
            title={
              <>
                The signal <span className="text-prism-soft">path</span> to
                launch.
              </>
            }
            description="Every stage from opening registrations to final results. Unconfirmed dates are marked honestly as Announcing Soon."
          />

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line-strong bg-surface hover:bg-elevated text-ink font-mono text-[11px] uppercase tracking-[0.16em] transition-colors self-end shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          >
            {showAll ? (
              <>
                <Play className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
                <span>Interactive Stepper</span>
              </>
            ) : (
              <>
                <LayoutList className="w-3.5 h-3.5 text-prism-soft" aria-hidden="true" />
                <span>View All Milestones</span>
              </>
            )}
          </button>
        </div>

        {/* Desktop Interactive Signal Path Stepper */}
        <div className="hidden lg:block">
          {!showAll ? (
            <div className="grid grid-cols-12 gap-10 items-stretch">
              {/* Left Vertical Signal Track */}
              <div className="col-span-5 relative py-2">
                {/* Base Rail */}
                <div
                  className="absolute left-[19px] top-6 bottom-6 w-[2px] bg-line"
                  aria-hidden="true"
                />
                {/* Illuminated Active Progress Rail */}
                <motion.div
                  className="absolute left-[19px] top-6 w-[2px] bg-gradient-to-b from-signal to-prism origin-top"
                  animate={{ height: `calc(${progressPercent}% - 24px)` }}
                  transition={{ duration: 0.45, ease: easeOutExpo }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col gap-2">
                  {TIMELINE_MILESTONES.map((stage, idx) => {
                    const isActive = idx === activeIndex;
                    const isPast = idx < activeIndex;
                    const isPrism = idx % 2 === 1;

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`group flex items-center gap-4 text-left px-1.5 py-2.5 rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                          isActive ? "bg-surface/90" : "hover:bg-surface/40"
                        }`}
                        aria-current={isActive ? "step" : undefined}
                      >
                        <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                          {isActive && (
                            <motion.span
                              layoutId="signalPacketRing"
                              className={`absolute inset-0 rounded-full border-2 ${
                                isPrism ? "border-prism" : "border-signal"
                              } bg-canvas`}
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 30,
                              }}
                            />
                          )}
                          <span
                            className={`relative z-10 font-mono text-[10px] font-semibold w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                              isActive
                                ? isPrism
                                  ? "bg-prism text-void border-prism"
                                  : "bg-signal text-void border-signal"
                                : isPast
                                ? "bg-elevated text-ink border-signal/50"
                                : "bg-canvas text-dim border-line-strong group-hover:text-ink"
                            }`}
                          >
                            {stage.number}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0 flex items-center justify-between gap-4">
                          <span
                            className={`font-display font-semibold text-base tracking-tight truncate transition-colors ${
                              isActive
                                ? "text-ink"
                                : isPast
                                ? "text-ink/80"
                                : "text-muted group-hover:text-ink"
                            }`}
                          >
                            {stage.title}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim shrink-0">
                            {stage.dateLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Active Technical Window Card */}
              <div className="col-span-7 flex flex-col justify-between">
                <div className="relative rounded-[24px] border border-line-strong bg-surface overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] flex-1 flex flex-col">
                  {/* Window Header Bar alternating subtle signal / prism tint */}
                  <div
                    className={`flex items-center justify-between px-6 py-4 border-b border-line-strong transition-colors duration-300 ${
                      activeIndex % 2 === 1 ? "bg-prism/12" : "bg-signal/12"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[11px] font-semibold uppercase tracking-[0.2em] ${
                          activeIndex % 2 === 1 ? "text-prism-soft" : "text-signal"
                        }`}
                      >
                        {activeStage.code}
                      </span>
                      <span className="text-line-strong" aria-hidden="true">
                        /
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                        MILESTONE WINDOW
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-signal/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-prism/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
                    </div>
                  </div>

                  {/* Animated Active Content */}
                  <div className="relative p-8 xl:p-10 flex-1 flex flex-col justify-between bg-glitch-dots">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStage.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.28, ease: easeOutExpo }}
                      >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line-strong bg-canvas font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink mb-6">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              activeIndex % 2 === 1 ? "bg-prism" : "bg-signal"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{activeStage.dateLabel}</span>
                        </div>

                        <h3 className="font-display font-bold text-3xl xl:text-4xl tracking-[-0.03em] text-ink uppercase">
                          {activeStage.title}
                        </h3>

                        <p className="mt-4 text-muted text-base xl:text-lg leading-relaxed max-w-xl font-sans">
                          {activeStage.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    {/* Station Metadata Footer */}
                    <div className="mt-12 pt-5 border-t border-line flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim">
                      <span>
                        STAGE {activeStage.number} OF{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                      <span className="text-muted">
                        {activeStage.isPrimary
                          ? "FLAGSHIP MILESTONE"
                          : "OFFICIAL SCHEDULE"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tactile Station Navigation Controls */}
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous milestone"
                      className="w-11 h-11 rounded-full border border-line-strong bg-surface hover:bg-elevated hover:border-signal/60 flex items-center justify-center text-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next milestone"
                      className="w-11 h-11 rounded-full border border-line-strong bg-surface hover:bg-elevated hover:border-signal/60 flex items-center justify-center text-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Stepper Dots */}
                  <div className="flex items-center gap-2" role="tablist" aria-label="Milestone selector">
                    {TIMELINE_MILESTONES.map((stage, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Jump to ${stage.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                            active
                              ? idx % 2 === 1
                                ? "w-7 bg-prism"
                                : "w-7 bg-signal"
                              : "w-2 bg-line-strong hover:bg-muted"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted tabular-nums">
                    {activeIndex + 1} / {total} STATIONS
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Expanded All-Milestones Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {TIMELINE_MILESTONES.map((stage, idx) => (
                <article
                  key={stage.id}
                  className={`rounded-2xl border p-6 flex flex-col justify-between bg-surface ${
                    stage.isPrimary ? "border-signal/60" : "border-line"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] ${
                          idx % 2 === 1 ? "text-prism-soft" : "text-signal"
                        }`}
                      >
                        {stage.code}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                        {stage.dateLabel}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-ink tracking-tight mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-9">
          <div
            className="absolute left-[13px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-signal via-prism/70 to-line"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-5">
            {TIMELINE_MILESTONES.map((stage, idx) => (
              <motion.article
                key={stage.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: easeOutExpo,
                }}
                className={`relative rounded-2xl border p-5 bg-surface ${
                  stage.isPrimary ? "border-signal/60" : "border-line"
                }`}
              >
                <span
                  className={`absolute -left-[34px] top-5 w-6 h-6 rounded-full border-2 flex items-center justify-center font-mono text-[9.5px] font-bold bg-canvas ${
                    idx % 2 === 1
                      ? "border-prism text-prism-soft"
                      : "border-signal text-signal"
                  }`}
                  aria-hidden="true"
                >
                  {stage.number}
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                    {stage.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted px-2.5 py-0.5 rounded-full border border-line bg-canvas">
                    {stage.dateLabel}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-ink tracking-tight mb-1.5">
                  {stage.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {stage.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

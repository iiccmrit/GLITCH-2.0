"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Sparkles } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import DotMatrixCanvas from "@/components/ui/DotMatrixCanvas";
import ArchiveModal from "@/components/ui/ArchiveModal";
import PosterHeroArt from "@/components/illustrations/PosterHeroArt";

/**
 * Matches dsudevhack3.tech's Hero + Hanging Plaques continuous dot-matrix section:
 * - Interactive radial bulge dot-matrix background canvas
 * - Left: IIC CMRIT PRESENTS, giant stacked Caprasimo white-outlined title,
 *   pixel "HACK TILL DAWN" subtitle, two side-by-side CTAs, tilted bordered date banner
 * - Directly below date banner: braided vertical ropes suspending two kraft/cream
 *   info plaques ("1. WHAT IS GLITCH 2.0?" & "2. WHY PARTICIPATE?")
 * - Right: sticky poster-inspired GLITCH isometric illustration
 */
export default function Hero() {
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <>
      <section
        id="hero"
        className="relative bg-cream overflow-x-clip pt-24 sm:pt-28 pb-20 sm:pb-28"
      >
        {/* Dynamic Interactive Radial Bulge Dot-Matrix Canvas */}
        <DotMatrixCanvas className="absolute inset-0 w-full h-full z-0" />

        {/* Subtle Top/Bottom Gradient Fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-cream/80 pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* LEFT COLUMN: Hero Stack + Hanging Rope Plaques */}
            <div className="lg:col-span-6 flex flex-col items-start">
              {/* Presents Label */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border-2 border-ink brutal-shadow-sm mb-5"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-navy-poster text-white font-display text-[10px]">
                  IIC
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink">
                  CMRIT HYDERABAD · PRESENTS
                </span>
              </motion.div>

              {/* Giant Stacked White-Outlined Caprasimo Hero Title */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-display uppercase leading-[0.88] tracking-[-0.01em] select-none"
              >
                <span className="hero-title-outline block text-[clamp(3.6rem,11vw,6.8rem)]">
                  GLITCH
                </span>
                <span className="flex items-center gap-3 sm:gap-4 mt-1">
                  <span className="hero-title-outline text-[clamp(3.2rem,9.5vw,5.8rem)]">
                    2.0
                  </span>
                  <span className="inline-block -rotate-6 px-3 py-1 rounded-xl bg-yellow-bright border-[3px] border-ink brutal-shadow-sm font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-ink">
                    24 HRS
                  </span>
                </span>
              </motion.h1>

              {/* Pixel Tagline Nod to Last Year's Poster */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 bg-ink text-yellow-bright border-2 border-ink brutal-shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-orange shrink-0" aria-hidden="true" />
                <span
                  className="text-sm sm:text-base font-bold tracking-[0.14em]"
                  style={{ fontFamily: "var(--font-pixel), monospace" }}
                >
                  {EVENT_CONFIG.subtitlePixel}
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-4 text-ink/85 text-base sm:text-lg font-medium leading-relaxed max-w-[46ch]"
              >
                {EVENT_CONFIG.organizer.institution}&apos;s flagship 24-hour
                innovation hackathon by the{" "}
                <span className="font-bold text-ink">
                  Institute Innovation Council ({EVENT_CONFIG.organizer.shortName})
                </span>
                . Planning our second edition for{" "}
                <span className="font-bold underline decoration-orange decoration-2 underline-offset-4">
                  January 2027
                </span>
                .
              </motion.p>

              {/* Side-by-Side CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => setArchiveOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-ink text-white border-2 border-ink font-sans font-bold text-sm hover:bg-orange hover:text-ink transition-colors brutal-shadow-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View 1.0 Brief &amp; Archive</span>
                </button>

                <a
                  href="#timeline"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-orange text-ink border-2 border-ink font-sans font-bold text-sm hover:bg-yellow-bright transition-colors brutal-shadow-sm"
                >
                  <span>January 2027 Roadmap</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </motion.div>

              {/* Slightly Rotated Bordered Cream Date Banner */}
              <motion.div
                initial={{ opacity: 0, rotate: -4, y: 10 }}
                animate={{ opacity: 1, rotate: -2, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative mt-8 w-full max-w-[430px] z-20"
              >
                <div className="bg-cream-light border-[3px] border-ink px-6 py-4 rounded-xl brutal-shadow text-center">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-orange mb-1">
                    {EVENT_CONFIG.eligibilityBadge}
                  </div>
                  <div className="font-display text-xl sm:text-2xl uppercase text-ink tracking-wide">
                    {EVENT_CONFIG.tentativeDateBanner}
                  </div>
                </div>

                {/* Braided Vertical Ropes Connecting Banner to Hanging Plaques */}
                <div
                  className="flex justify-between px-12 sm:px-16 -my-1 pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-10 bg-repeating-rope border-x-2 border-ink bg-[#d4a36a]" />
                  <span className="w-2.5 h-10 bg-repeating-rope border-x-2 border-ink bg-[#d4a36a]" />
                </div>

                {/* Hanging Plaque 1: 1. WHAT IS GLITCH 2.0? */}
                <motion.div
                  initial={{ opacity: 0, y: 20, rotate: 1.5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
                  viewport={{ once: true, amount: 0.35 }}
                  whileHover={{ rotate: 0, scale: 1.015 }}
                  transition={{ duration: 0.45 }}
                  className="relative bg-[#ecd9b4] border-[3px] border-ink rounded-2xl p-5 sm:p-6 brutal-shadow"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-ink border-2 border-cream-light absolute top-3 left-11"
                    aria-hidden="true"
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-ink border-2 border-cream-light absolute top-3 right-11"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg sm:text-xl uppercase text-ink mt-3">
                    1. What is GLITCH 2.0?
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink/85 font-medium">
                    A 24-hour &ldquo;Hack Till Dawn&rdquo; build sprint hosted by
                    IIC CMRIT where student teams break familiar defaults, test
                    bold prototypes, and demo working solutions by morning.
                  </p>
                </motion.div>

                {/* Braided Ropes to Plaque 2 */}
                <div
                  className="flex justify-between px-12 sm:px-16 -my-1 pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-9 border-x-2 border-ink bg-[#d4a36a]" />
                  <span className="w-2.5 h-9 border-x-2 border-ink bg-[#d4a36a]" />
                </div>

                {/* Hanging Plaque 2: 2. WHY PARTICIPATE? */}
                <motion.div
                  initial={{ opacity: 0, y: 20, rotate: -1 }}
                  whileInView={{ opacity: 1, y: 0, rotate: -1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  whileHover={{ rotate: 0, scale: 1.015 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="relative bg-[#e6cea2] border-[3px] border-ink rounded-2xl p-5 sm:p-6 brutal-shadow"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-ink border-2 border-cream-light absolute top-3 left-11"
                    aria-hidden="true"
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-ink border-2 border-cream-light absolute top-3 right-11"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg sm:text-xl uppercase text-ink mt-3">
                    2. Why Participate?
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink/85 font-medium">
                    Ship a real prototype in 24 hours, collaborate with campus
                    builders, get mentor feedback, and compete in Edition 02
                    following GLITCH 1.0&apos;s buzzing debut.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Sticky Poster-Inspired Isometric Hero Art */}
            <div className="lg:col-span-6 lg:sticky lg:top-28 pt-2 lg:pt-8">
              <PosterHeroArt />
            </div>
          </div>
        </div>
      </section>

      <ArchiveModal open={archiveOpen} onClose={() => setArchiveOpen(false)} />
    </>
  );
}

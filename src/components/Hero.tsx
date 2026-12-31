"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Sparkles } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import StarMatrixCanvas from "@/components/ui/StarMatrixCanvas";
import ArchiveModal from "@/components/ui/ArchiveModal";
import PosterHeroArt from "@/components/illustrations/PosterHeroArt";

/**
 * Citrus Club Hero + Hanging Rope Plaques preserving exact two-column composition:
 * - Lime Ivory background with subtle 4-point starfield (no dot pattern)
 * - Left: IIC CMRIT PRESENTS, stacked Caprasimo GLITCH 2.0 with 3D hover, Tangerine 24 HRS badge,
 *   HACK TILL DAWN pixel tag, registration window description, Deep Purple & Citrus Green CTAs,
 *   tilted REGISTRATIONS OPENING SOON banner, braided ropes suspending two info plaques
 * - Right: sticky recolored GLITCH illustration with functional HACK TILL DAWN button
 */
export default function Hero() {
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <>
      <section
        id="hero"
        className="relative bg-lime-ivory overflow-x-clip pt-24 sm:pt-28 pb-20 sm:pb-28"
      >
        {/* Interactive Radial Bulge Starfield Canvas */}
        <StarMatrixCanvas className="absolute inset-0 w-full h-full z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* LEFT COLUMN: Hero Stack + Hanging Rope Plaques */}
            <div className="lg:col-span-6 flex flex-col items-start">
              {/* Presents Label */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full bg-soft-white border-2 border-ink brutal-shadow-sm mb-5"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-deep-purple text-soft-white font-display text-[10px]">
                  IIC
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink">
                  CMRIT HYDERABAD · PRESENTS
                </span>
              </motion.div>

              {/* Giant Stacked White-Outlined Caprasimo Hero Title with 3D Hover */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="heading-3d-stage font-display uppercase leading-[0.88] tracking-[-0.01em] select-none cursor-default"
              >
                <span className="heading-3d-hero hero-title-outline block text-[clamp(3.6rem,11vw,6.8rem)]">
                  GLITCH
                </span>
                <span className="flex items-center gap-3 sm:gap-4 mt-1">
                  <span className="heading-3d-hero hero-title-outline text-[clamp(3.2rem,9.5vw,5.8rem)]">
                    2.0
                  </span>
                  <span className="inline-block -rotate-6 px-3 py-1 rounded-xl bg-tangerine border-[3px] border-ink brutal-shadow-sm font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-ink">
                    24 HRS
                  </span>
                </span>
              </motion.h1>

              {/* Pixel Tagline */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 bg-ink text-citrus-green border-2 border-ink brutal-shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-tangerine shrink-0" aria-hidden="true" />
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
                className="mt-4 text-ink/90 text-base sm:text-lg font-medium leading-relaxed max-w-[46ch]"
              >
                {EVENT_CONFIG.organizer.institution}&apos;s two-round, 24-hour
                offline innovation hackathon by the{" "}
                <span className="font-bold text-ink">
                  Institute Innovation Council ({EVENT_CONFIG.organizer.shortName})
                </span>
                .{" "}
                <span className="font-bold underline decoration-deep-purple decoration-[3px] underline-offset-4">
                  Registrations open in the first week of January 2027.
                </span>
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
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-deep-purple text-soft-white border-2 border-ink font-sans font-bold text-sm hover:bg-ink hover:text-citrus-green transition-colors brutal-shadow-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View 2.0 Brief &amp; Archive</span>
                </button>

                <a
                  href="#timeline"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-citrus-green text-ink border-2 border-ink font-sans font-bold text-sm hover:bg-tangerine transition-colors brutal-shadow-sm"
                >
                  <span>Two-Round Roadmap</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </motion.div>

              {/* Slightly Rotated Bordered Soft White Date & Registration Banner */}
              <motion.div
                initial={{ opacity: 0, rotate: -4, y: 10 }}
                animate={{ opacity: 1, rotate: -2, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative mt-8 w-full max-w-[430px] z-20"
              >
                <div className="bg-soft-white border-[3px] border-ink px-6 py-4 rounded-xl brutal-shadow-purple text-center">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-deep-purple mb-1">
                    {EVENT_CONFIG.registrationStatus}
                  </div>
                  <div className="font-display text-lg sm:text-xl uppercase text-ink tracking-wide leading-snug">
                    {EVENT_CONFIG.tentativeDateBanner}
                  </div>
                  <div className="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-citrus-green border-[1.5px] border-ink font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                    {EVENT_CONFIG.eligibilityBadge}
                  </div>
                  <p className="mt-2 font-mono text-[10.5px] font-bold text-ink/75">
                    {EVENT_CONFIG.registrationWindow}
                  </p>
                </div>

                {/* Braided Vertical Ropes Connecting Banner to Hanging Plaques */}
                <div
                  className="flex justify-between px-12 sm:px-16 -my-1 pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-10 border-x-2 border-ink bg-muted-purple" />
                  <span className="w-2.5 h-10 border-x-2 border-ink bg-muted-purple" />
                </div>

                {/* Hanging Plaque 1: Event Introduction (scroll target for HACK TILL DAWN button) */}
                <motion.div
                  id="about"
                  initial={{ opacity: 0, y: 20, rotate: 1.5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
                  viewport={{ once: true, amount: 0.35 }}
                  whileHover={{ rotate: 0, scale: 1.015 }}
                  transition={{ duration: 0.45 }}
                  className="relative bg-soft-white border-[3px] border-ink rounded-2xl p-5 sm:p-6 brutal-shadow scroll-mt-24"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-deep-purple border-2 border-ink absolute top-3 left-11"
                    aria-hidden="true"
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-deep-purple border-2 border-ink absolute top-3 right-11"
                    aria-hidden="true"
                  />
                  <div className="mt-3 inline-block px-2.5 py-0.5 rounded-full bg-citrus-green border-[1.5px] border-ink font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                    ROUND 01 — FREE ENTRY
                  </div>
                  <h2 className="font-display text-lg sm:text-xl uppercase text-ink mt-2">
                    Round 01 — Idea Submission
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-ink/90 font-semibold">
                    &ldquo;Bring your idea. Present your innovation. Get shortlisted for the finals.&rdquo;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink/80 font-medium">
                    Completely free entry. Open Innovation only — build your team with 2–4 members (larger groups are encouraged to form two separate teams) and bring your own idea using our PPT template. Need a problem statement? Reach out to us!
                  </p>
                </motion.div>

                {/* Braided Ropes to Plaque 2 */}
                <div
                  className="flex justify-between px-12 sm:px-16 -my-1 pointer-events-none"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-9 border-x-2 border-ink bg-muted-purple" />
                  <span className="w-2.5 h-9 border-x-2 border-ink bg-muted-purple" />
                </div>

                {/* Hanging Plaque 2: 2. WHY PARTICIPATE? */}
                <motion.div
                  initial={{ opacity: 0, y: 20, rotate: -1 }}
                  whileInView={{ opacity: 1, y: 0, rotate: -1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  whileHover={{ rotate: 0, scale: 1.015 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="relative bg-citrus-green border-[3px] border-ink rounded-2xl p-5 sm:p-6 brutal-shadow"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-ink border-2 border-soft-white absolute top-3 left-11"
                    aria-hidden="true"
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-ink border-2 border-soft-white absolute top-3 right-11"
                    aria-hidden="true"
                  />
                  <div className="mt-3 inline-block px-2.5 py-0.5 rounded-full bg-tangerine border-[1.5px] border-ink font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                    ₹550 PER PARTICIPANT
                  </div>
                  <h2 className="font-display text-lg sm:text-xl uppercase text-ink mt-2">
                    Round 02 — The Final 24 Hours
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-ink font-semibold">
                    &ldquo;Earn your place. Build your solution. Hack Till Dawn.&rdquo;
                  </p>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink/90 font-medium">
                    24-hour offline hackathon at CMR Institute of Technology, Hyderabad for shortlisted participants only. Fee is ₹550 per individual participant (not per team). Offline finals: 19–20 February 2027.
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

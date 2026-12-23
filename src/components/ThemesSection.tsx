"use client";

import React from "react";
import { motion } from "framer-motion";
import { THEMES_LIST } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";
import { ThemeIcon } from "@/components/illustrations/ThemeIcons";

/**
 * Matches dsudevhack3.tech's signature Themes section:
 * - Warm cream backdrop with soft blurred peach radial glow in upper corner
 * - 3×2 grid of notched folder-tab neo-brutalist cards:
 *   white rounded body, thick orange border, hard black offset shadow,
 *   top-left ice-blue pill tab header, and flat colorful outlined SVG icon.
 */
export default function ThemesSection() {
  return (
    <section
      id="themes"
      className="relative bg-cream py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle blurred peach/orange ambient radial glow in upper corner */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-orange/15 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-[360px] h-[360px] rounded-full bg-yellow-bright/15 blur-[90px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          title="THEMES"
          barColor="black"
          textColor="black"
          subtitle="Proposed focus tracks for GLITCH 2.0 — final problem statements will drop before registrations open."
          subtitleClassName="text-ink/75"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
          {THEMES_LIST.map((theme, idx) => (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, x: -2 }}
              className="group relative pt-6"
            >
              {/* Notched Folder-Tab Header Pill */}
              <div className="absolute top-0 left-4 z-10 px-4 py-1.5 rounded-t-2xl bg-tab-ice border-[3px] border-b-0 border-orange">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink whitespace-nowrap">
                  {theme.title}
                </span>
              </div>

              {/* Main Card Body */}
              <div className="relative rounded-[24px] rounded-tl-none bg-white border-[3px] border-orange brutal-shadow p-7 flex flex-col items-center text-center min-h-[260px] justify-between transition-shadow group-hover:shadow-[8px_8px_0_#1a1a1a]">
                <span className="self-end font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-cream text-ink/75 border border-ink/20">
                  {theme.status}
                </span>

                <div className="my-2 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
                  <ThemeIcon iconKey={theme.iconKey} />
                </div>

                <p className="text-sm font-semibold text-ink/80 leading-snug max-w-[24ch]">
                  {theme.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

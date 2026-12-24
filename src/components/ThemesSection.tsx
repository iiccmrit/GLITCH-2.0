"use client";

import React from "react";
import { motion } from "framer-motion";
import { THEMES_LIST, type StationAccent } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";
import Starfield from "@/components/ui/Starfield";
import { ThemeIcon } from "@/components/illustrations/ThemeIcons";

const TAB_STYLES: Record<StationAccent, { tab: string; text: string; shadow: string }> = {
  purple: {
    tab: "bg-deep-purple",
    text: "text-soft-white",
    shadow: "group-hover:shadow-[8px_8px_0_#6845a5]",
  },
  green: {
    tab: "bg-citrus-green",
    text: "text-ink",
    shadow: "group-hover:shadow-[8px_8px_0_#b6d957]",
  },
  tangerine: {
    tab: "bg-tangerine",
    text: "text-ink",
    shadow: "group-hover:shadow-[8px_8px_0_#ff754b]",
  },
};

/**
 * Citrus Club Themes section:
 * - Lime Ivory background with subtle 4-point starfield
 * - 3×2 grid of notched folder-tab neo-brutalist Soft White cards
 * - Citrus Green, Deep Purple, and Tangerine tabs with Ink Black borders
 */
export default function ThemesSection() {
  return (
    <section
      id="themes"
      className="relative bg-lime-ivory py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <Starfield density="medium" className="z-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          title="THEMES"
          barColor="ink"
          textColor="ink"
          subtitle="Proposed focus tracks for GLITCH 2.0 — final problem statements will drop before registrations open."
          subtitleClassName="text-ink/80"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
          {THEMES_LIST.map((theme, idx) => {
            const style = TAB_STYLES[theme.accent];
            return (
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
                <div
                  className={`absolute top-0 left-4 z-10 px-4 py-1.5 rounded-t-2xl ${style.tab} border-[3px] border-b-0 border-ink`}
                >
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap ${style.text}`}
                  >
                    {theme.title}
                  </span>
                </div>

                {/* Main Card Body */}
                <div
                  className={`relative rounded-[24px] rounded-tl-none bg-soft-white border-[3px] border-ink brutal-shadow p-7 flex flex-col items-center text-center min-h-[260px] justify-between transition-shadow ${style.shadow}`}
                >
                  <span className="self-end font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-lime-ivory text-ink border-[1.5px] border-ink/30">
                    {theme.status}
                  </span>

                  <div className="my-2 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
                    <ThemeIcon iconKey={theme.iconKey} />
                  </div>

                  <p className="text-sm font-semibold text-ink/85 leading-snug max-w-[24ch]">
                    {theme.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

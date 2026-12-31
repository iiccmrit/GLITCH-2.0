"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { EVENT_CONFIG, THEMES_LIST, type StationAccent } from "@/config/event";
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
          title="DOMAINS"
          barColor="ink"
          textColor="ink"
          subtitle="Open Innovation only — bring your own idea! Build in any of the 5 focus domains below (or pitch something totally original). Need a problem statement from our side? Contact us and we'll share the PPT template to submit."
          subtitleClassName="text-ink/80"
        />

        {/* Open Innovation Callout + Contact for Problem Statement & PPT Template */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-soft-white border-[3px] border-ink brutal-shadow-sm p-5 sm:p-6">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-tangerine border-[1.5px] border-ink font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
              OPEN INNOVATION ONLY
            </span>
            <h3 className="mt-2.5 font-display text-xl sm:text-2xl uppercase text-ink">
              Bring Your Own Idea
            </h3>
            <p className="mt-1.5 text-sm text-ink/80 font-medium leading-relaxed">
              Dream it, scope it, and submit your own innovative idea via our official PPT template in Round 01 (free entry).
            </p>
          </div>

          <div className="rounded-2xl bg-citrus-green border-[3px] border-ink brutal-shadow-sm p-5 sm:p-6">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-deep-purple border-[1.5px] border-ink font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-soft-white">
              PPT TEMPLATE PROVIDED
            </span>
            <h3 className="mt-2.5 font-display text-xl sm:text-2xl uppercase text-ink">
              Need a Problem Statement?
            </h3>
            <p className="mt-1.5 text-sm text-ink/90 font-medium leading-relaxed">
              If your team needs a problem statement from our side, contact us at{" "}
              <a
                href={`mailto:${EVENT_CONFIG.contact.generalEmail}`}
                className="font-bold underline decoration-deep-purple decoration-2 underline-offset-2 hover:text-deep-purple transition-colors break-all"
              >
                {EVENT_CONFIG.contact.generalEmail}
              </a>{" "}
              or DM{" "}
              <a
                href={EVENT_CONFIG.organizer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline decoration-deep-purple decoration-2 underline-offset-2 hover:text-deep-purple transition-colors"
              >
                {EVENT_CONFIG.organizer.handle}
              </a>{" "}
              — we&apos;ll share the PPT template for you to submit.
            </p>
            <a
              href="/GLITCH-2.0-Idea-Submission-Template.pptx"
              download="GLITCH-2.0-Idea-Submission-Template.pptx"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-deep-purple text-soft-white border-2 border-ink brutal-shadow-sm font-mono text-xs font-bold uppercase tracking-[0.12em] hover:bg-ink hover:text-citrus-green transition-colors"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Download PPT Template</span>
            </a>
          </div>
        </div>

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

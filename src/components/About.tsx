"use client";

import React from "react";
import { motion } from "framer-motion";
import { ABOUT_PRINCIPLES, EVENT_CONFIG } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function About() {
  const dossierRows = [
    { label: "Event", value: EVENT_CONFIG.name },
    { label: "Edition", value: EVENT_CONFIG.edition },
    {
      label: "Organizing Body",
      value: `${EVENT_CONFIG.organizer.name} (${EVENT_CONFIG.organizer.shortName})`,
    },
    {
      label: "Organizing Team",
      value: EVENT_CONFIG.organizingTeamName || "Announcing Soon",
    },
    {
      label: "Dates",
      value: EVENT_CONFIG.dates.displayLabel || "Announcing Soon",
    },
    {
      label: "Venue",
      value: EVENT_CONFIG.venue.name || "Announcing Soon",
    },
    {
      label: "Team Size",
      value: EVENT_CONFIG.participation.teamSizeLabel || "Announcing Soon",
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-void px-3 sm:px-6 py-10 sm:py-14"
    >
      {/* Rounded obsidian architectural plate inspired by modular editorial framing */}
      <div className="plate-rim relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] border border-line bg-surface overflow-hidden px-6 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 bg-glitch-dots opacity-45 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative Story */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <SectionHeader
              index="01"
              eyebrow="About GLITCH 2.0"
              title={
                <>
                  Built for ideas that{" "}
                  <span className="text-signal">break</span> the mold.
                </>
              }
            />

            <div className="mt-8 space-y-5 text-muted text-base sm:text-lg leading-relaxed max-w-2xl">
              <p className="font-display font-medium text-xl sm:text-2xl text-ink leading-snug tracking-[-0.015em]">
                GLITCH 2.0 returns for its second edition — shaped as an
                experimental hackathon for builders who refuse to settle for the
                obvious first answer.
              </p>
              <p>
                Organized under the{" "}
                <span className="text-ink font-medium">
                  {EVENT_CONFIG.organizer.name} ({EVENT_CONFIG.organizer.shortName})
                </span>
                , GLITCH 2.0 treats disruption as a constructive discipline:
                questioning brittle defaults, testing sharp technical ideas, and
                turning unconventional concepts into real, working solutions.
              </p>
              <p>
                This edition marks a fresh identity built specifically for its
                second chapter. Official event logistics, tracks, and schedule
                details will be published here as soon as they are confirmed.
              </p>
            </div>
          </motion.div>

          {/* Architectural Event Dossier */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: easeOutExpo }}
          >
            <div className="rounded-2xl border border-line-strong bg-canvas/90 overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-line bg-elevated/60">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-signal" aria-hidden="true" />
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink">
                    Event Dossier
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                  {EVENT_CONFIG.editionCode} {"//"} VERIFIED
                </span>
              </div>

              <dl className="divide-y divide-line">
                {dossierRows.map((row) => {
                  const isPending = row.value === "Announcing Soon";
                  return (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 px-5 py-4"
                    >
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim shrink-0">
                        {row.label}
                      </dt>
                      <dd
                        className={`text-right text-sm font-medium ${
                          isPending ? "font-mono text-xs text-muted uppercase tracking-[0.1em]" : "font-display text-ink"
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </motion.div>
        </div>

        {/* Three Editorial Principles */}
        <div className="relative z-10 mt-16 sm:mt-20 pt-12 border-t border-line grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {ABOUT_PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: easeOutExpo }}
              className="group flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-medium text-signal tracking-[0.18em]">
                  {principle.number} — {principle.label}
                </span>
                <span
                  className="w-2 h-2 rounded-full border border-line-strong group-hover:bg-prism group-hover:border-prism transition-colors"
                  aria-hidden="true"
                />
              </div>
              <p className="text-muted text-sm sm:text-[15px] leading-relaxed font-sans">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { EVENT_CONFIG, UNCONFIRMED_LABEL } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Tracks() {
  const hasConfirmedTracks =
    EVENT_CONFIG.tracksConfirmed && EVENT_CONFIG.confirmedTracks.length > 0;

  return (
    <section
      id="tracks"
      className="relative bg-paper py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          chapter="04"
          label="Tracks & Domains"
          title={
            <>
              Tracks for the{" "}
              <span className="text-cyan-accent">second edition</span>.
            </>
          }
          description="Only officially confirmed tracks and problem areas are published here."
          className="mb-10 sm:mb-12"
        />

        {hasConfirmedTracks ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EVENT_CONFIG.confirmedTracks.map((track, idx) => (
              <motion.article
                key={track.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease }}
                className="rounded-[22px] border border-rule bg-chalk p-6 sm:p-7 flex flex-col justify-between sketch-card"
              >
                <div>
                  <span
                    className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${
                      track.accent === "cyan"
                        ? "text-cyan-accent"
                        : "text-violet-accent"
                    }`}
                  >
                    Track {track.number}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-2xl text-ink tracking-[-0.02em]">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-ink-soft text-[15px] leading-[1.65]">
                    {track.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-stone text-ink-soft font-mono text-[10.5px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {track.href && (
                    <a
                      href={track.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-violet-accent hover:underline"
                    >
                      <span>View details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* Single clear announcement panel (no empty placeholder grid) */
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease }}
            className="rounded-[24px] border border-rule bg-chalk p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 sketch-card"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5 max-w-2xl">
              <span
                className="w-12 h-12 rounded-2xl border border-cyan-accent/30 bg-cyan-accent/8 flex items-center justify-center text-cyan-accent shrink-0"
                aria-hidden="true"
              >
                <Compass className="w-5 h-5" />
              </span>
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-violet-accent shrink-0" aria-hidden="true" />
                  <span>Status · {UNCONFIRMED_LABEL}</span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-[-0.025em]">
                  Official tracks are being finalized.
                </h3>
                <p className="mt-2.5 text-ink-soft text-[15.5px] leading-[1.65]">
                  Domains and challenge themes for GLITCH 2.0 will appear right
                  here once confirmed by the {EVENT_CONFIG.organizer.name} (
                  {EVENT_CONFIG.organizer.shortName}).
                </p>
              </div>
            </div>

            <a
              href="#timeline"
              className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-rule-strong bg-paper hover:border-ink text-sm font-semibold text-ink transition-colors shrink-0 self-start md:self-center"
            >
              See event timeline
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}

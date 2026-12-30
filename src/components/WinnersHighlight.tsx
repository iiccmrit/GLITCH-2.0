"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Clock, Sparkles, Users } from "lucide-react";
import { EDITION_1_ARCHIVE } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Light Citrus Club Edition 1.0 Legacy sheet:
 * - Soft White rounded sheet with delicate Muted Purple isometric grid
 * - Thick Ink Black frame with Deep Purple offset shadow (no dark full-width slabs or gradients)
 * - 3-column podium cards + Edition 1.0 backers row
 */
export default function WinnersHighlight() {
  return (
    <section className="relative bg-lime-ivory py-10 sm:py-14 px-3 sm:px-5">
      <div className="max-w-7xl mx-auto bg-isometric-citrus rounded-[36px] sm:rounded-[48px] border-[4px] sm:border-[6px] border-ink brutal-shadow-purple-lg overflow-hidden py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="GLITCH 1.0 LEGACY"
            barColor="purple"
            textColor="ink"
            subtitle="Celebrating the spirit of our debut 24-hour edition — GLITCH 2.0 finals return 19–20 Feb 2027."
            subtitleClassName="text-ink/75"
          />

          {/* 3-Column Podium Cards */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-end">
            {/* Left Podium Card */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border-[3px] border-ink bg-lime-ivory overflow-hidden brutal-shadow"
            >
              <div className="h-44 bg-citrus-green flex flex-col items-center justify-center p-6 text-center border-b-[3px] border-ink">
                <Clock className="w-14 h-14 text-ink mb-2" strokeWidth={2.2} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/85">
                  20 &amp; 21 FEB 2026
                </span>
              </div>
              <div className="p-6 text-center bg-soft-white">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-deep-purple">
                  SIGNATURE FORMAT
                </div>
                <div className="font-display text-2xl sm:text-3xl text-ink mt-1.5">
                  24-Hour Sprint
                </div>
              </div>
            </motion.div>

            {/* Center Taller Highlighted Podium Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border-[4px] border-ink bg-soft-white overflow-hidden brutal-shadow-purple-lg md:-mt-8"
            >
              <div className="h-56 bg-deep-purple flex flex-col items-center justify-center p-6 text-center border-b-[4px] border-ink">
                <Award className="w-20 h-20 text-citrus-green mb-2" strokeWidth={2.2} />
                <span
                  className="text-sm font-bold text-soft-white tracking-[0.15em]"
                  style={{ fontFamily: "var(--font-pixel), monospace" }}
                >
                  HACK TILL DAWN
                </span>
              </div>
              <div className="p-7 text-center bg-soft-white">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-deep-purple">
                  EDITION 1.0 PRIZE POOL
                </div>
                <div className="font-display text-4xl text-ink mt-1.5">
                  ₹10,000+
                </div>
                <p className="text-xs text-ink/70 mt-1 font-medium">
                  GLITCH 2.0: ₹45,000 (T&C applies)
                </p>
              </div>
            </motion.div>

            {/* Right Podium Card */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border-[3px] border-ink bg-soft-white overflow-hidden brutal-shadow"
            >
              <div className="h-44 bg-tangerine flex flex-col items-center justify-center p-6 text-center border-b-[3px] border-ink">
                <Users className="w-14 h-14 text-ink mb-2" strokeWidth={2.2} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/85">
                  CMRGI CAMPUS
                </span>
              </div>
              <div className="p-6 text-center bg-soft-white">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-deep-purple">
                  ORGANIZED BY
                </div>
                <div className="font-display text-2xl sm:text-3xl text-ink mt-1.5">
                  IIC · CMRIT
                </div>
              </div>
            </motion.div>
          </div>

          {/* Subheading Row: Past Edition Sponsors (honestly labeled as Edition 1.0) */}
          <div className="mt-16 pt-12 border-t-2 border-dashed border-ink/25 text-center">
            <h3 className="font-display text-2xl sm:text-3xl uppercase text-ink tracking-wide inline-flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-deep-purple" aria-hidden="true" />
              <span>Edition 1.0 Backers</span>
            </h3>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {EDITION_1_ARCHIVE.pastSponsors.map((name, idx) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl border-[3px] border-ink bg-lime-ivory px-6 py-6 flex flex-col items-center justify-center brutal-shadow-sm"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-deep-purple font-bold">
                    GLITCH 1.0 Sponsor
                  </span>
                  <span className="font-display text-2xl text-ink mt-1.5">
                    {name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

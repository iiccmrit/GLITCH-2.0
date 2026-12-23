"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Clock, Sparkles, Users } from "lucide-react";
import { EDITION_1_ARCHIVE } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Rounded-top/bottom dark sheet framed with thick orange border over the
 * repeating gold isometric triangle SVG grid (exact dsudevhack3.tech Winners sheet).
 * Showcases GLITCH 1.0 legacy highlights & past poster sponsors transparently.
 */
export default function WinnersHighlight() {
  return (
    <section className="relative bg-cream py-6 sm:py-10 px-2 sm:px-4">
      <div className="bg-isometric-gold rounded-[36px] sm:rounded-[48px] border-[7px] sm:border-[10px] border-orange overflow-hidden py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="GLITCH 1.0 LEGACY"
            barColor="white"
            textColor="white"
            subtitle="Celebrating the spirit of our debut 24-hour edition as we gear up for January 2027"
            subtitleClassName="text-yellow-bright"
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
              className="rounded-3xl border-[3px] border-white/25 bg-charcoal overflow-hidden"
            >
              <div className="h-44 bg-[#144272] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                <Clock className="w-14 h-14 text-yellow-bright mb-2" strokeWidth={2.2} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  20 &amp; 21 FEB 2026
                </span>
              </div>
              <div className="p-6 text-center bg-charcoal border-t border-white/10">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-yellow-bright">
                  SIGNATURE FORMAT
                </div>
                <div className="font-display text-2xl sm:text-3xl text-white mt-1.5">
                  24-Hour Sprint
                </div>
              </div>
            </motion.div>

            {/* Center Taller Glowing Gold Podium Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border-[4px] border-yellow-bright bg-charcoal overflow-hidden brutal-shadow-yellow md:-mt-8"
            >
              <div className="h-56 bg-gradient-to-br from-orange via-[#d85719] to-ink flex flex-col items-center justify-center p-6 text-center relative">
                <Award className="w-20 h-20 text-yellow-bright drop-shadow-[0_4px_14px_rgba(0,0,0,0.4)] mb-2" strokeWidth={2.2} />
                <span
                  className="text-sm font-bold text-white tracking-[0.15em]"
                  style={{ fontFamily: "var(--font-pixel), monospace" }}
                >
                  HACK TILL DAWN
                </span>
              </div>
              <div className="p-7 text-center bg-charcoal border-t-2 border-yellow-bright/50">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-yellow-bright">
                  EDITION 1.0 PRIZE POOL
                </div>
                <div className="font-display text-4xl text-yellow-bright glow-yellow-text mt-1.5">
                  ₹10,000+
                </div>
                <p className="text-xs text-white/65 mt-1 font-medium">
                  GLITCH 2.0 pool revealing soon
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
              className="rounded-3xl border-[3px] border-white/25 bg-charcoal overflow-hidden"
            >
              <div className="h-44 bg-[#23232a] flex flex-col items-center justify-center p-6 text-center">
                <Users className="w-14 h-14 text-pink mb-2" strokeWidth={2.2} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  CMRGI CAMPUS
                </span>
              </div>
              <div className="p-6 text-center bg-charcoal border-t border-white/10">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-yellow-bright">
                  ORGANIZED BY
                </div>
                <div className="font-display text-2xl sm:text-3xl text-white mt-1.5">
                  IIC · CMRIT
                </div>
              </div>
            </motion.div>
          </div>

          {/* Subheading Row: Past Edition Sponsors (honestly labeled as Edition 1.0) */}
          <div className="mt-16 pt-12 border-t border-yellow-bright/25 text-center">
            <h3 className="font-display text-2xl sm:text-3xl uppercase text-yellow-bright tracking-wide inline-flex items-center gap-2.5">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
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
                  className="rounded-2xl border-2 border-white/20 bg-charcoal/90 px-6 py-6 flex flex-col items-center justify-center"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange font-bold">
                    GLITCH 1.0 Sponsor
                  </span>
                  <span className="font-display text-2xl text-white mt-1.5">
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

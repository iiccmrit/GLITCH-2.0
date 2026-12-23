"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lock, Trophy } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function Rewards() {
  const { prizePool } = EVENT_CONFIG;

  return (
    <section
      id="prizes"
      className="relative bg-void px-3 sm:px-6 py-10 sm:py-14"
    >
      <div className="plate-rim relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] border border-line bg-surface overflow-hidden px-6 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28">
        {/* Isometric technical grid background */}
        <div
          className="absolute inset-0 bg-glitch-iso opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_55%,rgba(83,109,255,0.12),transparent_70%)] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <SectionHeader
            index="05"
            eyebrow="Prizes & Rewards"
            title={
              <>
                Recognition worth{" "}
                <span className="text-signal">building</span> for.
              </>
            }
            description="Official prize pool figures, awards, and confirmed rewards will be published here once finalized by the Institute Innovation Council."
            align="center"
            className="mb-12 sm:mb-16"
          />

          {/* Obsidian Reward Vault Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="relative max-w-4xl mx-auto rounded-[26px] border border-line-strong bg-canvas/95 overflow-hidden shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)]"
          >
            {/* Corner registration marks */}
            <span className="absolute top-3 left-3.5 font-mono text-[10px] text-line-strong select-none" aria-hidden="true">+</span>
            <span className="absolute top-3 right-3.5 font-mono text-[10px] text-line-strong select-none" aria-hidden="true">+</span>
            <span className="absolute bottom-3 left-3.5 font-mono text-[10px] text-line-strong select-none" aria-hidden="true">+</span>
            <span className="absolute bottom-3 right-3.5 font-mono text-[10px] text-line-strong select-none" aria-hidden="true">+</span>

            {/* Vault Telemetry Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-3.5 border-b border-line font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              <span>VAULT // REWARDS_ED.02</span>
              <span className="hidden sm:inline text-muted">
                {EVENT_CONFIG.name} · {EVENT_CONFIG.organizer.shortName}
              </span>
              <span className={prizePool.revealed ? "text-signal" : "text-prism-soft"}>
                {prizePool.revealed ? "UNLOCKED" : "LOCKED"}
              </span>
            </div>

            {/* Centerpiece Display */}
            <div className="px-6 sm:px-12 py-14 sm:py-20 text-center flex flex-col items-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-line-strong bg-surface flex items-center justify-center mb-6">
                {prizePool.revealed ? (
                  <Trophy className="w-6 h-6 text-signal" aria-hidden="true" />
                ) : (
                  <Lock className="w-6 h-6 text-prism-soft" aria-hidden="true" />
                )}
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted mb-3">
                Official Prize Pool
              </span>

              {prizePool.revealed && prizePool.amountLabel ? (
                <div className="font-display font-bold text-5xl sm:text-7xl tracking-[-0.04em] text-ink">
                  {prizePool.amountLabel}
                </div>
              ) : (
                <div className="vault-mask-shimmer font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.02em] uppercase select-none">
                  Announcing Soon
                </div>
              )}

              <div className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-line-strong bg-surface font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink">
                <span className="w-1.5 h-1.5 rounded-full bg-signal" aria-hidden="true" />
                <span>
                  {prizePool.revealed ? "Confirmed Pool" : "Details Pending Reveal"}
                </span>
              </div>

              <p className="mt-6 text-muted text-sm sm:text-base leading-relaxed max-w-lg font-sans">
                {prizePool.summary}
              </p>
            </div>

            {/* Confirmed Prize Tiers Grid (rendered only when officially populated) */}
            {prizePool.revealed && prizePool.categories.length > 0 && (
              <div className="border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
                {prizePool.categories.map((cat) => (
                  <div key={cat.id} className="p-6 sm:p-8 text-center">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim mb-1.5">
                      {cat.rank}
                    </div>
                    <div className="font-display font-bold text-2xl sm:text-3xl text-ink mb-1">
                      {cat.amountLabel}
                    </div>
                    <div className="font-sans text-xs text-muted">{cat.title}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 px-6 sm:px-8 py-3.5 border-t border-line bg-surface/60 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              <span>Status: Configurable</span>
              <span>Zero unconfirmed amounts published</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

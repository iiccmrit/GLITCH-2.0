"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, RotateCw, Shield, Trophy } from "lucide-react";
import { PRIZE_PODIUM, REWARD_CARDS, type RewardFlipCard } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

function TrophyGraphic({ tier }: { tier: "silver" | "gold" | "bronze" | "blue" }) {
  const styles = {
    gold: {
      bg: "from-[#fde047] via-[#f59e0b] to-[#b45309]",
      ring: "border-yellow-bright shadow-[0_0_32px_rgba(251,191,36,0.45)]",
      size: "w-28 h-28 sm:w-32 sm:h-32",
      Icon: Trophy,
    },
    silver: {
      bg: "from-[#f8fafc] via-[#cbd5e1] to-[#64748b]",
      ring: "border-slate-300/80 shadow-[0_0_24px_rgba(203,213,225,0.28)]",
      size: "w-24 h-24 sm:w-28 sm:h-28",
      Icon: Trophy,
    },
    bronze: {
      bg: "from-[#fdba74] via-[#d97706] to-[#7c2d12]",
      ring: "border-amber-500/80 shadow-[0_0_22px_rgba(217,119,6,0.3)]",
      size: "w-22 h-22 sm:w-26 sm:h-26",
      Icon: Award,
    },
    blue: {
      bg: "from-[#7dd3fc] via-[#0284c7] to-[#0c4a6e]",
      ring: "border-sky-300/80 shadow-[0_0_22px_rgba(56,189,248,0.3)]",
      size: "w-22 h-22 sm:w-24 sm:h-24",
      Icon: Shield,
    },
  }[tier];

  const Icon = styles.Icon;

  return (
    <div
      className={`rounded-3xl bg-gradient-to-br ${styles.bg} ${styles.size} border-[3px] ${styles.ring} flex items-center justify-center mx-auto relative overflow-hidden`}
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.55),transparent_55%)] pointer-events-none"
        aria-hidden="true"
      />
      <Icon className="w-12 h-12 sm:w-14 sm:h-14 text-ink drop-shadow-md relative z-10" strokeWidth={2.2} />
    </div>
  );
}

function FlipRewardCard({ card }: { card: RewardFlipCard }) {
  const [flipped, setFlipped] = useState(false);

  const stripColor =
    card.accent === "pink"
      ? "bg-pink"
      : card.accent === "orange"
      ? "bg-orange"
      : "bg-yellow-bright";

  return (
    <div
      className="perspective-1000 h-[270px] cursor-pointer group"
      onClick={() => setFlipped((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${card.brand} reward card. Click to flip for details.`}
    >
      <div
        className={`relative w-full h-full preserve-3d transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Face (Polaroid Style) */}
        <div className="absolute inset-0 backface-hidden rounded-xl bg-cream p-3 border-2 border-ink/80 flex flex-col justify-between shadow-[4px_4px_0_rgba(249,112,40,0.65)] group-hover:-translate-y-1 transition-transform">
          <div className="flex-1 rounded-md bg-black flex flex-col items-center justify-center px-3 text-center">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
              {card.brand}
            </span>
            <span className="font-display text-3xl sm:text-4xl text-yellow-bright glow-yellow-text mt-2">
              {card.valueLabel}
            </span>
          </div>
          <div className="pt-2.5 pb-0.5 text-center">
            <div className="font-bold text-sm text-ink leading-tight">
              {card.brand}
            </div>
            <div className="mt-1 inline-flex items-center gap-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink/55">
              <RotateCw className="w-2.5 h-2.5" aria-hidden="true" />
              <span>Flip for details</span>
            </div>
          </div>
        </div>

        {/* Back Face (Amber/Accent Trim Reward Details) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl bg-cream border-2 border-ink overflow-hidden flex flex-col justify-between shadow-[4px_4px_0_#f97028]">
          <div className={`h-2.5 w-full ${stripColor} border-b border-ink`} />
          <div className="px-4 py-3 flex-1 flex flex-col items-center justify-center text-center">
            <div className="px-2.5 py-1 rounded bg-ink text-cream font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] mb-2.5">
              {card.brand}
            </div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-orange mb-1.5">
              {card.detailHeading}
            </div>
            <p className="text-[11.5px] leading-snug text-ink/85 font-medium">
              {card.description}
            </p>
            <div className="mt-3 px-3 py-1 rounded-full bg-ink text-yellow-bright font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
              {card.badgeText}
            </div>
          </div>
          <div className={`h-2.5 w-full ${stripColor} border-t border-ink`} />
        </div>
      </div>
    </div>
  );
}

/**
 * Matches dsudevhack3.tech's rounded-top/bottom dark Prizes & Sponsor Rewards sheet:
 * - Thick orange border + repeating gold isometric triangle SVG grid
 * - 4 trophy tiers with vivid orange neon text-shadow glow
 * - Tapering golden horizontal divider
 * - 5-column Polaroid 3D flip reward cards
 */
export default function PrizesSection() {
  return (
    <section id="prizes" className="relative bg-cream py-6 sm:py-10 px-2 sm:px-4">
      <div className="bg-isometric-gold rounded-[36px] sm:rounded-[48px] border-[7px] sm:border-[10px] border-orange overflow-hidden py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="PRIZES"
            barColor="white"
            textColor="white"
            subtitle="GLITCH 1.0 awarded ₹10,000 in cash — GLITCH 2.0 awards announcing soon!"
            subtitleClassName="text-yellow-bright/95"
          />

          {/* 4 Trophy Pedestals */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-end">
            {PRIZE_PODIUM.map((prize, idx) => (
              <motion.div
                key={prize.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className={`text-center ${prize.heightClass}`}
              >
                <TrophyGraphic tier={prize.tier} />
                <div className="mt-5 font-display text-3xl sm:text-4xl text-white glow-orange-text">
                  {prize.amount}
                </div>
                <div className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-yellow-bright">
                  {prize.rankLabel}
                </div>
                <div className="mt-0.5 text-[11px] text-white/65 font-medium">
                  {prize.sublabel}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tapering Golden Horizontal Divider */}
          <div
            className="my-16 sm:my-20 h-[2px] w-full max-w-4xl mx-auto bg-gradient-to-r from-transparent via-yellow-bright to-transparent opacity-70"
            aria-hidden="true"
          />

          {/* Sponsor Reward 3D Polaroid Flip Cards */}
          <SectionHeading
            title="SPONSOR REWARDS"
            barColor="orange"
            textColor="white"
            subtitle="Click any Polaroid card to flip it for perk details"
            subtitleClassName="text-white/75"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {REWARD_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <FlipRewardCard card={card} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

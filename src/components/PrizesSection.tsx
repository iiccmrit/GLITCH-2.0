"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, RotateCw, Shield, Trophy } from "lucide-react";
import { PRIZE_PODIUM, REWARD_CARDS, type RewardFlipCard } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

function TrophyGraphic({ tier }: { tier: "silver" | "gold" | "bronze" | "purple" }) {
  const styles = {
    gold: {
      bg: "bg-tangerine",
      iconColor: "text-ink",
      shadow: "brutal-shadow-purple",
      size: "w-28 h-28 sm:w-32 sm:h-32",
      Icon: Trophy,
    },
    silver: {
      bg: "bg-soft-white",
      iconColor: "text-ink",
      shadow: "brutal-shadow",
      size: "w-24 h-24 sm:w-28 sm:h-28",
      Icon: Trophy,
    },
    bronze: {
      bg: "bg-muted-purple",
      iconColor: "text-ink",
      shadow: "brutal-shadow",
      size: "w-22 h-22 sm:w-26 sm:h-26",
      Icon: Award,
    },
    purple: {
      bg: "bg-deep-purple",
      iconColor: "text-soft-white",
      shadow: "brutal-shadow",
      size: "w-22 h-22 sm:w-24 sm:h-24",
      Icon: Shield,
    },
  }[tier];

  const Icon = styles.Icon;

  return (
    <div
      className={`rounded-3xl ${styles.bg} ${styles.size} border-[3px] border-ink ${styles.shadow} flex items-center justify-center mx-auto relative overflow-hidden`}
    >
      <Icon className={`w-12 h-12 sm:w-14 sm:h-14 ${styles.iconColor}`} strokeWidth={2.2} />
    </div>
  );
}

function FlipRewardCard({ card }: { card: RewardFlipCard }) {
  const [flipped, setFlipped] = useState(false);

  const stripColor =
    card.accent === "tangerine"
      ? "bg-tangerine"
      : card.accent === "purple"
      ? "bg-deep-purple"
      : "bg-muted-purple";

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
        <div className="absolute inset-0 backface-hidden rounded-xl bg-soft-white p-3 border-[3px] border-ink flex flex-col justify-between shadow-[5px_5px_0_#202020] group-hover:-translate-y-1 transition-transform">
          <div className="flex-1 rounded-md bg-ink flex flex-col items-center justify-center px-3 text-center">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-lime-ivory/80">
              {card.brand}
            </span>
            <span className="font-display text-3xl sm:text-4xl text-citrus-green mt-2">
              {card.valueLabel}
            </span>
          </div>
          <div className="pt-2.5 pb-0.5 text-center">
            <div className="font-bold text-sm text-ink leading-tight">
              {card.brand}
            </div>
            <div className="mt-1 inline-flex items-center gap-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink/60">
              <RotateCw className="w-2.5 h-2.5" aria-hidden="true" />
              <span>Flip for details</span>
            </div>
          </div>
        </div>

        {/* Back Face (Citrus Club Trim Reward Details) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl bg-soft-white border-[3px] border-ink overflow-hidden flex flex-col justify-between shadow-[5px_5px_0_#6845a5]">
          <div className={`h-3 w-full ${stripColor} border-b-2 border-ink`} />
          <div className="px-4 py-3 flex-1 flex flex-col items-center justify-center text-center">
            <div className="px-2.5 py-1 rounded bg-ink text-lime-ivory font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] mb-2.5">
              {card.brand}
            </div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-deep-purple mb-1.5">
              {card.detailHeading}
            </div>
            <p className="text-[11.5px] leading-snug text-ink/85 font-medium">
              {card.description}
            </p>
            <div className="mt-3 px-3 py-1 rounded-full bg-deep-purple text-soft-white font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
              {card.badgeText}
            </div>
          </div>
          <div className={`h-3 w-full ${stripColor} border-t-2 border-ink`} />
        </div>
      </div>
    </div>
  );
}

/**
 * Secondary Citrus Green sheet for Prizes & Sponsor Rewards:
 * - Preserves 4-tier trophy pedestals + 5-column 3D Polaroid flip cards
 * - Uses flat Citrus Club solid surfaces & Tangerine sparingly for prize highlight
 */
export default function PrizesSection() {
  return (
    <section id="prizes" className="relative bg-lime-ivory py-10 sm:py-14 px-3 sm:px-5">
      <div className="max-w-7xl mx-auto bg-isometric-green rounded-[36px] sm:rounded-[48px] border-[4px] sm:border-[6px] border-ink brutal-shadow-lg overflow-hidden py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="PRIZES"
            barColor="ink"
            textColor="ink"
            onGreen
            subtitle="Total prize pool: ₹45,000 (T&C applies) — Winner ₹20,000 · 1st Runner Up ₹15,000 · 2nd Runner Up ₹10,000."
            subtitleClassName="text-ink/85"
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
                <div className="mt-5 font-display text-3xl sm:text-4xl text-ink">
                  {prize.amount}
                </div>
                <div className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.16em] text-deep-purple">
                  {prize.rankLabel}
                </div>
                <div className="mt-0.5 text-[11px] text-ink/80 font-semibold">
                  {prize.sublabel}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Solid Dashed Divider */}
          <div
            className="my-16 sm:my-20 border-t-[3px] border-dashed border-ink/30 w-full max-w-4xl mx-auto"
            aria-hidden="true"
          />

          {/* Sponsor Reward 3D Polaroid Flip Cards */}
          <SectionHeading
            title="SPONSOR REWARDS"
            barColor="purple"
            textColor="ink"
            onGreen
            subtitle="Click any Polaroid card to flip it for perk details"
            subtitleClassName="text-ink/85"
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

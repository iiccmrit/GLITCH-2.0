"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Download,
} from "lucide-react";
import {
  TIMELINE_STATIONS,
  type StationAccent,
  type TimelineStation,
} from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

const ACCENT_MAP: Record<
  StationAccent,
  { bg: string; text: string; border: string; pill: string; dot: string }
> = {
  orange: {
    bg: "bg-orange",
    text: "text-orange",
    border: "border-orange",
    pill: "bg-orange",
    dot: "#bfa6c3",
  },
  pink: {
    bg: "bg-pink",
    text: "text-pink",
    border: "border-pink",
    pill: "bg-pink",
    dot: "#f489a3",
  },
  yellow: {
    bg: "bg-yellow",
    text: "text-yellow",
    border: "border-yellow",
    pill: "bg-yellow",
    dot: "#f3a20f",
  },
};

function RetroSteamLocomotive({
  accentColor,
  badgeText,
}: {
  accentColor: string;
  badgeText: string;
}) {
  return (
    <div className="relative flex flex-col items-center pointer-events-none select-none">
      {/* Animated Smoke Puffs */}
      <div className="absolute -top-6 left-4 flex items-center" aria-hidden="true">
        <span className="w-3.5 h-3.5 rounded-full bg-ink/25 animate-smoke-1" />
        <span className="w-3 h-3 rounded-full bg-ink/20 animate-smoke-2 -ml-2" />
        <span className="w-2.5 h-2.5 rounded-full bg-ink/15 animate-smoke-3 -ml-1" />
      </div>

      {/* Tiny Retro SVG Steam Locomotive */}
      <svg
        width="68"
        height="42"
        viewBox="0 0 68 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[2px_3px_0_rgba(26,26,26,0.4)]"
        aria-hidden="true"
      >
        {/* Smokestack */}
        <rect x="44" y="6" width="9" height="12" rx="2" fill="#1A1A1A" />
        <rect x="42" y="4" width="13" height="4" rx="1.5" fill={accentColor} stroke="#1A1A1A" strokeWidth="2" />
        {/* Cab */}
        <rect x="8" y="10" width="20" height="20" rx="3" fill={accentColor} stroke="#1A1A1A" strokeWidth="2.5" />
        <rect x="13" y="14" width="10" height="8" rx="1.5" fill="#FAF6E8" stroke="#1A1A1A" strokeWidth="2" />
        {/* Boiler */}
        <rect x="26" y="16" width="30" height="14" rx="3" fill="#1A1A1A" />
        <rect x="28" y="19" width="24" height="3" rx="1.5" fill="#FAF6E8" opacity="0.5" />
        {/* Cowcatcher */}
        <polygon points="56,22 65,30 56,30" fill={accentColor} stroke="#1A1A1A" strokeWidth="2" />
        {/* Wheels */}
        <circle cx="17" cy="33" r="6" fill="#FAF6E8" stroke="#1A1A1A" strokeWidth="2.5" />
        <circle cx="17" cy="33" r="2" fill="#1A1A1A" />
        <circle cx="34" cy="34" r="5" fill="#FAF6E8" stroke="#1A1A1A" strokeWidth="2.5" />
        <circle cx="48" cy="34" r="5" fill="#FAF6E8" stroke="#1A1A1A" strokeWidth="2.5" />
      </svg>

      {/* Date Badge Underneath */}
      <span
        className="mt-1 px-2.5 py-0.5 rounded font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-ink border-2 border-ink brutal-shadow-sm whitespace-nowrap"
        style={{ backgroundColor: accentColor }}
      >
        {badgeText}
      </span>
    </div>
  );
}

function StationCard({
  station,
  isActive,
  isReached,
  onSelect,
  onCalendarDownload,
}: {
  station: TimelineStation;
  isActive: boolean;
  isReached: boolean;
  onSelect: () => void;
  onCalendarDownload: (s: TimelineStation) => void;
}) {
  const palette = ACCENT_MAP[station.accent];

  if (!isReached && !isActive) {
    return (
      <button
        type="button"
        onClick={onSelect}
        className="w-[270px] sm:w-[295px] h-[220px] shrink-0 border-2 border-dashed border-ink/30 bg-cream-light/60 hover:border-ink/60 hover:bg-white/70 transition-colors p-5 flex flex-col items-center justify-center text-center cursor-pointer"
      >
        <div className="flex items-center gap-2 text-ink/40 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
          <span className="w-4 h-[2px] bg-ink/30" />
          <span className="w-2.5 h-2.5 rounded-full border-2 border-ink/40" />
          <span className="w-4 h-[2px] bg-ink/30" />
        </div>
        <div className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
          {station.platform}
        </div>
        <div className="mt-1 font-display text-lg text-ink/50">
          {station.title}
        </div>
        <div className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/40">
          NEXT STATION →
        </div>
      </button>
    );
  }

  return (
    <motion.div
      layout
      onClick={onSelect}
      whileHover={{ y: -4 }}
      className={`relative w-[278px] sm:w-[308px] shrink-0 bg-white border-[3px] border-ink cursor-pointer transition-all ${
        isActive ? "brutal-shadow scale-[1.02]" : "shadow-[3px_3px_0_#1a1a1a] opacity-95"
      }`}
    >
      {/* Corner Rivets */}
      <span className="w-1.5 h-1.5 rounded-full bg-ink/40 absolute top-1.5 left-1.5" aria-hidden="true" />
      <span className="w-1.5 h-1.5 rounded-full bg-ink/40 absolute top-1.5 right-1.5" aria-hidden="true" />
      <span className="w-1.5 h-1.5 rounded-full bg-ink/40 absolute bottom-1.5 left-1.5" aria-hidden="true" />
      <span className="w-1.5 h-1.5 rounded-full bg-ink/40 absolute bottom-1.5 right-1.5" aria-hidden="true" />

      {/* Colored Retro Window Header */}
      <div
        className={`${palette.bg} px-4 py-2 border-b-[3px] border-ink flex items-center justify-between`}
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
          {station.platform}
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white border-2 border-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-cream border-2 border-ink" />
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        {/* Split Date Block */}
        <div className="inline-flex items-center divide-x-2 divide-ink border-2 border-ink bg-cream-light font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink mb-3">
          <span className="px-2 py-0.5">{station.day}</span>
          <span className="px-2 py-0.5">{station.month}</span>
          <span className="px-2 py-0.5">{station.year}</span>
        </div>

        <h3 className="font-display text-xl text-ink leading-tight">
          {station.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-[13px] text-ink/75 font-medium leading-snug">
          {station.description}
        </p>

        {/* Dashed Footer Rule */}
        <div className="mt-4 pt-3 border-t-2 border-dashed border-ink/25 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className={`w-2.5 h-2.5 rounded-full ${palette.bg} border border-ink shrink-0`}
            />
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink/70 truncate">
              {station.status}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {station.hasBriefDownload && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onCalendarDownload(station);
                }}
                title="Download milestone reminder"
                className="w-8 h-8 flex items-center justify-center bg-cream border-2 border-ink hover:bg-orange hover:text-white transition-colors cursor-pointer"
                aria-label={`Download reminder for ${station.title}`}
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCalendarDownload(station);
              }}
              title="Add tentative reminder"
              className="w-8 h-8 flex items-center justify-center bg-white border-2 border-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
              aria-label={`Save reminder for ${station.title}`}
            >
              <CalendarPlus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Matches dsudevhack3.tech's Interactive Railway Timeline:
 * - Cycling Orange / Pink / Yellow stations (PLATFORM 01 → 08)
 * - Retro steam locomotive riding along the glowing orange rail trail
 * - Soft horizontal edge fade mask
 * - Alternating retro window station cards with rivets & dashed footers
 * - Pale beige silhouette hills & triangle pines at bottom
 * - Circular arrow buttons, stretching colored pill pagination dots, X / 8 counter
 */
export default function RailwayTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const total = TIMELINE_STATIONS.length;
  const activeStation = TIMELINE_STATIONS[activeIndex];
  const activePalette = ACCENT_MAP[activeStation.accent];

  const handlePrev = () => setActiveIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => setActiveIndex((prev) => Math.min(total - 1, prev + 1));

  const handleCalendarDownload = (station: TimelineStation) => {
    setToast(`${station.platform} (${station.title}) — Exact date announcing soon!`);
    window.setTimeout(() => setToast(null), 2600);
  };

  // Compute horizontal rail progress percentage
  const progressPct = (activeIndex / (total - 1)) * 100;

  return (
    <section
      id="timeline"
      className="relative bg-cream py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle Pale Beige Hill & Triangle Pine Silhouettes at Bottom */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-36 sm:h-44 opacity-60"
        aria-hidden="true"
      >
        <path
          d="M0,160 Q240,80 500,140 T1060,115 T1440,145 L1440,200 L0,200 Z"
          fill="#e6ddc0"
        />
        <path
          d="M0,175 Q360,110 720,165 T1440,150 L1440,200 L0,200 Z"
          fill="#dfd3af"
        />
        <polygon points="110,160 132,102 154,160" fill="#d7c99f" />
        <polygon points="145,162 164,118 183,162" fill="#cfc093" />
        <polygon points="1180,154 1205,94 1230,154" fill="#d7c99f" />
        <polygon points="1220,158 1242,110 1264,158" fill="#cfc093" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          title="TIMELINE"
          barColor="orange"
          textColor="black"
          subtitle="Ride the GLITCH 2.0 express toward January 2027 — exact dates locked in soon."
          subtitleClassName="text-ink/75"
        />

        {/* Desktop & Mobile Horizontal Railway Stage */}
        <div className="relative mt-14 timeline-edge-mask py-6 overflow-hidden">
          <motion.div
            animate={{
              x: `calc(50% - ${activeIndex * 332 + 154}px)`,
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col relative w-max"
          >
            {/* Upper Row: Even Index Station Cards (0, 2, 4, 6) */}
            <div className="flex items-end gap-6 mb-5 min-h-[250px]">
              {TIMELINE_STATIONS.map((station, idx) => (
                <div key={`top-${station.id}`} className="w-[308px] flex justify-center shrink-0">
                  {idx % 2 === 0 ? (
                    <StationCard
                      station={station}
                      isActive={idx === activeIndex}
                      isReached={idx <= activeIndex}
                      onSelect={() => setActiveIndex(idx)}
                      onCalendarDownload={handleCalendarDownload}
                    />
                  ) : (
                    <div className="h-[220px]" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>

            {/* Horizontal Railway Track + Locomotive */}
            <div className="relative h-20 flex items-center">
              {/* Dashed Gray Base Rail */}
              <div
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[4px] border-t-4 border-dashed border-ink/25"
                aria-hidden="true"
              />

              {/* Glowing Orange Active Rail Trail */}
              <motion.div
                animate={{
                  width: `${activeIndex * 332 + 154}px`,
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 top-1/2 -translate-y-1/2 h-[6px] rounded-full bg-orange shadow-[0_0_16px_rgba(191,166,195,0.85)]"
                aria-hidden="true"
              />

              {/* Station Nodes */}
              <div className="flex items-center gap-6 relative z-10">
                {TIMELINE_STATIONS.map((station, idx) => {
                  const nodeColor = ACCENT_MAP[station.accent].dot;
                  const reached = idx <= activeIndex;
                  const current = idx === activeIndex;
                  return (
                    <div
                      key={`node-${station.id}`}
                      className="w-[308px] flex justify-center shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Jump to ${station.platform}: ${station.title}`}
                        className={`rounded-full border-[3px] border-ink transition-all cursor-pointer ${
                          current ? "w-6 h-6 scale-110" : "w-4.5 h-4.5"
                        }`}
                        style={{
                          backgroundColor: reached ? nodeColor : "#FAF6E8",
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Animated Steam Locomotive Riding the Active Node */}
              <motion.div
                animate={{
                  x: activeIndex * 332 + 120,
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -top-8 left-0 z-20"
              >
                <RetroSteamLocomotive
                  accentColor={activePalette.dot}
                  badgeText={activeStation.shortBadge}
                />
              </motion.div>
            </div>

            {/* Lower Row: Odd Index Station Cards (1, 3, 5, 7) */}
            <div className="flex items-start gap-6 mt-5 min-h-[250px]">
              {TIMELINE_STATIONS.map((station, idx) => (
                <div key={`bot-${station.id}`} className="w-[308px] flex justify-center shrink-0">
                  {idx % 2 === 1 ? (
                    <StationCard
                      station={station}
                      isActive={idx === activeIndex}
                      isReached={idx <= activeIndex}
                      onSelect={() => setActiveIndex(idx)}
                      onCalendarDownload={handleCalendarDownload}
                    />
                  ) : (
                    <div className="h-[220px]" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Controls Bar: Circular Arrows, Stretching Dots, X / 8 Counter */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous station"
              className="w-11 h-11 rounded-full bg-white border-[3px] border-ink brutal-shadow-sm flex items-center justify-center text-ink hover:bg-orange hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex === total - 1}
              aria-label="Next station"
              className="w-11 h-11 rounded-full bg-white border-[3px] border-ink brutal-shadow-sm flex items-center justify-center text-ink hover:bg-orange hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Pagination Dots — Active stretches into colored pill */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Timeline stations">
            {TIMELINE_STATIONS.map((station, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={station.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`${station.platform}: ${station.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-3 rounded-full border-2 border-ink transition-all duration-300 cursor-pointer ${
                    isCurrent ? "w-9" : "w-3 bg-white hover:bg-ink/20"
                  }`}
                  style={
                    isCurrent
                      ? { backgroundColor: ACCENT_MAP[station.accent].dot }
                      : undefined
                  }
                />
              );
            })}
          </div>

          <div className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-ink">
            <span style={{ color: activePalette.dot }}>{activeIndex + 1}</span>
            <span> / {total} STATIONS</span>
            <span className="sr-only"> ({Math.round(progressPct)}% complete)</span>
          </div>
        </div>

        {/* Tiny Toast Feedback */}
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 mx-auto w-fit px-4 py-2 rounded-full bg-ink text-cream border-2 border-orange font-mono text-xs font-bold"
          >
            {toast}
          </motion.div>
        )}
      </div>
    </section>
  );
}

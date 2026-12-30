"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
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
import Starfield from "@/components/ui/Starfield";

const CARD_WIDTH = 308;
const CARD_GAP = 24;
const STRIDE = CARD_WIDTH + CARD_GAP; // 332px
const CARD_HALF = CARD_WIDTH / 2; // 154px
const RUNNER_HALF = 30; // RunningStickman width is 60px

const ACCENT_MAP: Record<
  StationAccent,
  { bg: string; headerText: string; text: string; border: string; dot: string }
> = {
  purple: {
    bg: "bg-deep-purple",
    headerText: "text-soft-white",
    text: "text-deep-purple",
    border: "border-deep-purple",
    dot: "#6845a5",
  },
  green: {
    bg: "bg-citrus-green",
    headerText: "text-ink",
    text: "text-ink",
    border: "border-citrus-green",
    dot: "#b6d957",
  },
  tangerine: {
    bg: "bg-tangerine",
    headerText: "text-ink",
    text: "text-ink",
    border: "border-tangerine",
    dot: "#ff754b",
  },
};

function RunningStickman({
  accentColor,
  badgeText,
  lightText,
  stridePhase,
  reducedMotion,
}: {
  accentColor: string;
  badgeText: string;
  lightText: boolean;
  stridePhase: MotionValue<number>;
  reducedMotion: boolean;
}) {
  // Smooth scroll-linked running stride cycle (zero extra React re-renders)
  const legFrontAngle = useTransform(stridePhase, (p) => Math.sin(p) * 38);
  const legBackAngle = useTransform(stridePhase, (p) => -Math.sin(p) * 38);
  const kneeFrontAngle = useTransform(stridePhase, (p) => Math.max(8, Math.cos(p) * 44 + 22));
  const kneeBackAngle = useTransform(stridePhase, (p) => Math.max(8, -Math.cos(p) * 44 + 22));
  const armFrontAngle = useTransform(stridePhase, (p) => -Math.sin(p) * 42);
  const armBackAngle = useTransform(stridePhase, (p) => Math.sin(p) * 42);
  const bodyBobY = useTransform(stridePhase, (p) => -Math.abs(Math.sin(p)) * 4.5);

  return (
    <div className="relative flex flex-col items-center pointer-events-none select-none w-[60px]">
      {/* Subtle dust puff + speed lines behind runner */}
      <div className="absolute top-[22px] -left-5 flex flex-col gap-1.5 opacity-70" aria-hidden="true">
        <span className="w-4 h-[2.5px] rounded-full bg-deep-purple/60" />
        <span className="w-6 h-[2.5px] rounded-full bg-muted-purple -ml-2" />
        <span className="w-3 h-[2.5px] rounded-full bg-citrus-green" />
      </div>
      <div className="absolute top-[42px] -left-2 flex items-center" aria-hidden="true">
        <span className="w-3 h-3 rounded-full bg-muted-purple/45 animate-smoke-1" />
        <span className="w-2.5 h-2.5 rounded-full bg-citrus-green/50 animate-smoke-2 -ml-1.5" />
      </div>

      {/* Animated Citrus Club Running Stickman (matching PosterHeroArt character style) */}
      <svg
        width="60"
        height="58"
        viewBox="0 0 60 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible drop-shadow-[2px_2px_0_rgba(32,32,32,0.22)]"
        aria-hidden="true"
      >
        <motion.g
          style={reducedMotion ? undefined : { y: bodyBobY }}
          transform="rotate(9 30 30)"
        >
          {/* Back Arm */}
          <motion.g
            style={{
              transformOrigin: "30px 26px",
              rotate: reducedMotion ? -26 : armBackAngle,
            }}
          >
            <path
              d="M30 26 L23 34 L28 38"
              stroke="#202020"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Back Leg */}
          <motion.g
            style={{
              transformOrigin: "29px 39px",
              rotate: reducedMotion ? -28 : legBackAngle,
            }}
          >
            <line
              x1="29"
              y1="39"
              x2="29"
              y2="47"
              stroke="#202020"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <motion.g
              style={{
                transformOrigin: "29px 47px",
                rotate: reducedMotion ? 32 : kneeBackAngle,
              }}
            >
              <path
                d="M29 47 L29 54 L34 54"
                stroke="#202020"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.g>

          {/* Small Accent Backpack */}
          <rect
            x="20"
            y="24"
            width="9"
            height="13"
            rx="3"
            fill={accentColor}
            stroke="#202020"
            strokeWidth="2.4"
          />

          {/* Torso */}
          <line
            x1="30"
            y1="23"
            x2="29"
            y2="39"
            stroke="#202020"
            strokeWidth="3.6"
            strokeLinecap="round"
          />

          {/* Front Leg */}
          <motion.g
            style={{
              transformOrigin: "29px 39px",
              rotate: reducedMotion ? 30 : legFrontAngle,
            }}
          >
            <line
              x1="29"
              y1="39"
              x2="29"
              y2="47"
              stroke="#202020"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <motion.g
              style={{
                transformOrigin: "29px 47px",
                rotate: reducedMotion ? 18 : kneeFrontAngle,
              }}
            >
              <path
                d="M29 47 L29 54 L34 54"
                stroke="#202020"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.g>

          {/* Front Arm */}
          <motion.g
            style={{
              transformOrigin: "30px 26px",
              rotate: reducedMotion ? 32 : armFrontAngle,
            }}
          >
            <path
              d="M30 26 L36 33 L41 29"
              stroke="#202020"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Rounded-Square Head + Accent Cap (matching PosterHeroArt) */}
          <rect
            x="23"
            y="8"
            width="16"
            height="16"
            rx="5"
            fill="#FFFDF2"
            stroke="#202020"
            strokeWidth="2.8"
          />
          <path
            d="M22.5 13.5 Q31 4 39.5 12.5 L43.5 13.5 Z"
            fill={accentColor}
            stroke="#202020"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Focused Eyes & Determined Grin */}
          <circle cx="31.5" cy="16.5" r="1.25" fill="#202020" />
          <circle cx="36" cy="16.5" r="1.25" fill="#202020" />
          <path
            d="M31 20 Q34 22 36.5 20"
            stroke="#202020"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>

      {/* Station Badge Underneath */}
      <span
        className={`mt-1 px-2.5 py-0.5 rounded font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] border-2 border-ink brutal-shadow-sm whitespace-nowrap ${
          lightText ? "text-soft-white" : "text-ink"
        }`}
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
        className="w-[270px] sm:w-[295px] h-[196px] shrink-0 border-2 border-dashed border-ink/30 bg-soft-white/65 hover:border-deep-purple hover:bg-soft-white transition-colors p-4 flex flex-col items-center justify-center text-center cursor-pointer"
      >
        <div className="flex items-center gap-2 text-ink/45 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
          <span className="w-4 h-[2px] bg-muted-purple" />
          <span className="w-2.5 h-2.5 rounded-full border-2 border-deep-purple/60" />
          <span className="w-4 h-[2px] bg-muted-purple" />
        </div>
        <div className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-deep-purple/75">
          {station.platform}
        </div>
        <div className="mt-1 font-display text-lg text-ink/55">
          {station.title}
        </div>
        <div className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/45">
          NEXT STATION →
        </div>
      </button>
    );
  }

  return (
    <motion.div
      onClick={onSelect}
      initial={{ opacity: 0.7, scale: 0.96 }}
      animate={{ opacity: 1, scale: isActive ? 1.02 : 0.99 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-[278px] sm:w-[308px] shrink-0 bg-soft-white border-[3px] border-ink cursor-pointer transition-shadow ${
        isActive ? "brutal-shadow-purple" : "shadow-[3px_3px_0_#202020] opacity-95"
      }`}
    >
      {/* Colored Retro Window Header */}
      <div
        className={`${palette.bg} px-4 py-1.5 border-b-[3px] border-ink flex items-center justify-between`}
      >
        <span
          className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${palette.headerText}`}
        >
          {station.platform}
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-soft-white border-2 border-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-lime-ivory border-2 border-ink" />
        </div>
      </div>

      {/* Card Content */}
      <div className="p-3.5 sm:p-4">
        {/* Split Date Block */}
        <div className="inline-flex items-center divide-x-2 divide-ink border-2 border-ink bg-lime-ivory font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink mb-2">
          <span className="px-2 py-0.5">{station.day}</span>
          <span className="px-2 py-0.5">{station.month}</span>
          <span className="px-2 py-0.5">{station.year}</span>
        </div>

        <h3 className="font-display text-lg sm:text-xl text-ink leading-tight">
          {station.title}
        </h3>
        <p className="mt-1 text-xs text-ink/80 font-medium leading-snug line-clamp-2">
          {station.description}
        </p>

        {/* Dashed Footer Rule */}
        <div className="mt-3 pt-2.5 border-t-2 border-dashed border-ink/25 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className={`w-2.5 h-2.5 rounded-full ${palette.bg} border border-ink shrink-0`}
            />
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink/75 truncate">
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
                className="w-7 h-7 flex items-center justify-center bg-citrus-green text-ink border-2 border-ink hover:bg-deep-purple hover:text-soft-white transition-colors cursor-pointer"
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
              title="Save tentative reminder"
              className="w-7 h-7 flex items-center justify-center bg-soft-white text-ink border-2 border-ink hover:bg-deep-purple hover:text-soft-white transition-colors cursor-pointer"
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
 * Scroll-Linked Sticky Interactive Railway Timeline (Citrus Club Edition):
 * - Pins cleanly in the viewport while the user scrolls vertically
 * - Vertical scroll smoothly drives the locomotive & Deep Purple rail trail from PLATFORM 01 → 08
 * - Once PLATFORM 08 is reached, scrolling continues naturally into the Sponsors section
 */
export default function RailwayTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const total = TIMELINE_STATIONS.length;
  const totalTravel = (total - 1) * STRIDE;
  const activeStation = TIMELINE_STATIONS[activeIndex];
  const activePalette = ACCENT_MAP[activeStation.accent];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  const scrollTrackX = useTransform(
    smoothProgress,
    [0, 1],
    [-CARD_HALF, -(totalTravel + CARD_HALF)]
  );
  const scrollTrailWidth = useTransform(
    smoothProgress,
    [0, 1],
    [0, totalTravel]
  );
  const scrollRunnerX = useTransform(
    smoothProgress,
    [0, 1],
    [CARD_HALF - RUNNER_HALF, totalTravel + CARD_HALF - RUNNER_HALF]
  );
  // 2 full running stride cycles between each station across the 7 intervals
  const stridePhase = useTransform(
    smoothProgress,
    [0, 1],
    [0, Math.PI * 2 * (total - 1) * 2]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReducedMotion) return;
    const nextIdx = Math.min(
      total - 1,
      Math.max(0, Math.round(latest * (total - 1)))
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const scrollToStation = (idx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    const el = sectionRef.current;
    if (prefersReducedMotion || !el) {
      setActiveIndex(clamped);
      return;
    }
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) {
      setActiveIndex(clamped);
      return;
    }
    const targetY = sectionTop + (clamped / (total - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const handlePrev = () => scrollToStation(activeIndex - 1);
  const handleNext = () => scrollToStation(activeIndex + 1);

  const handleCalendarDownload = (station: TimelineStation) => {
    setToast(
      station.isoDate
        ? `${station.platform} (${station.title}) — ${station.day} ${station.month} ${station.year} at CMRIT Hyderabad.`
        : `${station.platform} (${station.title}) — Exact milestone date announcing soon.`
    );
    window.setTimeout(() => setToast(null), 2600);
  };

  const progressPct = (activeIndex / (total - 1)) * 100;

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className={
        prefersReducedMotion
          ? "relative bg-lime-ivory py-20 sm:py-28 overflow-hidden"
          : "relative bg-lime-ivory scroll-mt-0"
      }
      style={
        prefersReducedMotion
          ? undefined
          : { height: `${100 + (total - 1) * 40}vh` }
      }
    >
      <div
        className={
          prefersReducedMotion
            ? "relative"
            : "sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-12 pb-6 sm:pt-14 sm:pb-8"
        }
      >
        <Starfield density="light" className="z-0" />

        {/* Subtle On-Palette Hill Silhouettes at Bottom */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-32 sm:h-40 opacity-55"
          aria-hidden="true"
        >
          <path
            d="M0,160 Q240,80 500,140 T1060,115 T1440,145 L1440,200 L0,200 Z"
            fill="#e4e2c1"
          />
          <path
            d="M0,175 Q360,110 720,165 T1440,150 L1440,200 L0,200 Z"
            fill="#a995c8"
            opacity="0.22"
          />
          <polygon points="110,160 132,102 154,160" fill="#a995c8" opacity="0.3" />
          <polygon points="145,162 164,118 183,162" fill="#b6d957" opacity="0.4" />
          <polygon points="1180,154 1205,94 1230,154" fill="#a995c8" opacity="0.3" />
          <polygon points="1220,158 1242,110 1264,158" fill="#b6d957" opacity="0.4" />
        </svg>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            title="TIMELINE"
            barColor="purple"
            textColor="ink"
            subtitle="Scroll through both rounds — registrations open in the first week of January 2027. Offline finals: 19–20 February 2027."
            subtitleClassName="text-ink/80"
          />

          {/* Horizontal Railway Stage */}
          <div className="relative mt-5 sm:mt-8 timeline-edge-mask py-3 overflow-hidden">
            <motion.div
              style={prefersReducedMotion ? undefined : { x: scrollTrackX }}
              animate={
                prefersReducedMotion
                  ? { x: -(activeIndex * STRIDE + CARD_HALF) }
                  : undefined
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                  : undefined
              }
              className="flex flex-col relative w-max ml-[50%]"
            >
              {/* Upper Row: Even Index Station Cards (0, 2, 4, 6) */}
              <div className="flex items-end gap-6 mb-7 min-h-[205px]">
                {TIMELINE_STATIONS.map((station, idx) => (
                  <div
                    key={`top-${station.id}`}
                    className="w-[308px] flex justify-center shrink-0"
                  >
                    {idx % 2 === 0 ? (
                      <StationCard
                        station={station}
                        isActive={idx === activeIndex}
                        isReached={idx <= activeIndex}
                        onSelect={() => scrollToStation(idx)}
                        onCalendarDownload={handleCalendarDownload}
                      />
                    ) : (
                      <div className="h-[196px]" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>

              {/* Horizontal Railway Track + Locomotive */}
              <div className="relative h-16 flex items-center">
                {/* Dashed Base Rail */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 h-[4px] border-t-4 border-dashed border-ink/25"
                  style={{ left: CARD_HALF, width: totalTravel }}
                  aria-hidden="true"
                />

                {/* Solid Deep Purple Active Rail Connector */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? { left: CARD_HALF }
                      : { left: CARD_HALF, width: scrollTrailWidth }
                  }
                  animate={
                    prefersReducedMotion
                      ? { width: activeIndex * STRIDE }
                      : undefined
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                      : undefined
                  }
                  className="absolute top-1/2 -translate-y-1/2 h-[6px] rounded-full bg-deep-purple"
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
                          onClick={() => scrollToStation(idx)}
                          aria-label={`Jump to ${station.platform}: ${station.title}`}
                          className={`rounded-full border-[3px] border-ink transition-all cursor-pointer ${
                            current ? "w-6 h-6 scale-110" : "w-4.5 h-4.5"
                          }`}
                          style={{
                            backgroundColor: reached ? nodeColor : "#FFFDF2",
                          }}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Scroll-Driven Running Stickman Sprinting Along the Track */}
                <motion.div
                  style={
                    prefersReducedMotion ? undefined : { x: scrollRunnerX }
                  }
                  animate={
                    prefersReducedMotion
                      ? { x: activeIndex * STRIDE + CARD_HALF - RUNNER_HALF }
                      : undefined
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                      : undefined
                  }
                  className="absolute -top-[22px] left-0 z-20"
                >
                  <RunningStickman
                    accentColor={activePalette.dot}
                    badgeText={activeStation.shortBadge}
                    lightText={activeStation.accent === "purple"}
                    stridePhase={stridePhase}
                    reducedMotion={Boolean(prefersReducedMotion)}
                  />
                </motion.div>
              </div>

              {/* Lower Row: Odd Index Station Cards (1, 3, 5, 7) */}
              <div className="flex items-start gap-6 mt-4 min-h-[205px]">
                {TIMELINE_STATIONS.map((station, idx) => (
                  <div
                    key={`bot-${station.id}`}
                    className="w-[308px] flex justify-center shrink-0"
                  >
                    {idx % 2 === 1 ? (
                      <StationCard
                        station={station}
                        isActive={idx === activeIndex}
                        isReached={idx <= activeIndex}
                        onSelect={() => scrollToStation(idx)}
                        onCalendarDownload={handleCalendarDownload}
                      />
                    ) : (
                      <div className="h-[196px]" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                aria-label="Previous station"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-soft-white border-[3px] border-ink brutal-shadow-sm flex items-center justify-center text-ink hover:bg-deep-purple hover:text-soft-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex === total - 1}
                aria-label="Next station"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-soft-white border-[3px] border-ink brutal-shadow-sm flex items-center justify-center text-ink hover:bg-deep-purple hover:text-soft-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Pagination Dots — Active stretches into colored pill */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Timeline stations"
            >
              {TIMELINE_STATIONS.map((station, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={station.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`${station.platform}: ${station.title}`}
                    onClick={() => scrollToStation(idx)}
                    className={`h-3 rounded-full border-2 border-ink transition-all duration-300 cursor-pointer ${
                      isCurrent ? "w-9" : "w-3 bg-soft-white hover:bg-citrus-green"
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

            <div className="flex items-center gap-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-ink">
              {!prefersReducedMotion && (
                <span className="hidden md:inline text-[10.5px] tracking-[0.14em] text-ink/60">
                  {activeIndex === total - 1 ? "END OF LINE ↓" : "SCROLL TO RUN ↓"}
                </span>
              )}
              <span>
                <span className="text-deep-purple">{activeIndex + 1}</span>
                <span> / {total} STATIONS</span>
                <span className="sr-only">
                  {" "}
                  ({Math.round(progressPct)}% complete)
                </span>
              </span>
            </div>
          </div>

          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 mx-auto w-fit px-4 py-1.5 rounded-full bg-ink text-citrus-green border-2 border-deep-purple font-mono text-xs font-bold"
            >
              {toast}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

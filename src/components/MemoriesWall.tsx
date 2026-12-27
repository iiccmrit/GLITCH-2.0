"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface TileData {
  id: string;
  bg: string;
  text: string;
  border: string;
  label: string;
  sub: string;
  height: string;
  pattern?: "checker" | "stars" | "grid" | "solid";
}

const COLUMNS: TileData[][] = [
  [
    { id: "c1-1", bg: "bg-ink", text: "text-citrus-green", border: "border-ink", label: "GLITCH 1.0", sub: "20 & 21 FEB 2026", height: "h-48", pattern: "grid" },
    { id: "c1-2", bg: "bg-soft-white", text: "text-ink", border: "border-ink/25", label: "CMRIT", sub: "HYDERABAD CAMPUS", height: "h-60", pattern: "checker" },
    { id: "c1-3", bg: "bg-citrus-green", text: "text-ink", border: "border-ink", label: "24 HRS", sub: "NON-STOP BUILD", height: "h-44", pattern: "stars" },
    { id: "c1-4", bg: "bg-deep-purple", text: "text-soft-white", border: "border-ink", label: "IIC", sub: "@iic_cmrithyd", height: "h-52", pattern: "grid" },
  ],
  [
    { id: "c2-1", bg: "bg-muted-purple", text: "text-ink", border: "border-ink", label: "HACK", sub: "TILL DAWN", height: "h-56", pattern: "stars" },
    { id: "c2-2", bg: "bg-soft-white", text: "text-deep-purple", border: "border-ink/25", label: "BUILD", sub: "TEST · SHIP · DEMO", height: "h-44", pattern: "grid" },
    { id: "c2-3", bg: "bg-tangerine", text: "text-ink", border: "border-ink", label: "₹10K+", sub: "1.0 PRIZE POOL", height: "h-56", pattern: "checker" },
    { id: "c2-4", bg: "bg-ink", text: "text-lime-ivory", border: "border-ink", label: "CODE", sub: "BREAK THE DEFAULT", height: "h-48", pattern: "stars" },
  ],
  [
    { id: "c3-1", bg: "bg-lime-ivory-deep", text: "text-ink", border: "border-ink/25", label: "CMRGI", sub: "STUDENT CREW", height: "h-44", pattern: "checker" },
    { id: "c3-2", bg: "bg-citrus-green", text: "text-ink", border: "border-ink", label: "IDEA →", sub: "PROTOTYPE", height: "h-56", pattern: "grid" },
    { id: "c3-3", bg: "bg-deep-purple", text: "text-lime-ivory", border: "border-ink", label: "DAWN", sub: "DEMO MORNING", height: "h-48", pattern: "stars" },
    { id: "c3-4", bg: "bg-soft-white", text: "text-ink", border: "border-ink/25", label: "2.0", sub: "STAY TUNED", height: "h-56", pattern: "checker" },
  ],
  [
    { id: "c4-1", bg: "bg-muted-purple", text: "text-ink", border: "border-ink", label: "SQUADS", sub: "LATE NIGHT SPRINTS", height: "h-56", pattern: "grid" },
    { id: "c4-2", bg: "bg-soft-white", text: "text-tangerine", border: "border-ink/25", label: "!!!", sub: "SHIP SOMETHING WILD", height: "h-48", pattern: "checker" },
    { id: "c4-3", bg: "bg-ink", text: "text-citrus-green", border: "border-ink", label: "PITCH", sub: "LIVE JURY DEMOS", height: "h-56", pattern: "stars" },
    { id: "c4-4", bg: "bg-citrus-green", text: "text-ink", border: "border-ink", label: "ED.02", sub: "OPENING SOON", height: "h-44", pattern: "grid" },
  ],
];

const MEMORIES_LETTERS = "Memories".split("");

/**
 * Light Citrus Club Memories Wall:
 * - 4-column staggered parallax scroll gallery on a Lime Ivory canvas
 * - Uses four-point star pattern accents instead of dots
 * - Centered giant outlined Caprasimo "Memories" with per-letter reveal + 3D hover
 */
export default function MemoriesWall() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const colShiftEven = useTransform(scrollYProgress, [0, 1], [-28, 36]);
  const colShiftOdd = useTransform(scrollYProgress, [0, 1], [34, -30]);

  return (
    <section
      ref={sectionRef}
      aria-label="Memories from GLITCH 1.0"
      className="relative bg-lime-ivory border-y-[4px] border-ink overflow-hidden py-10 sm:py-14"
    >
      {/* 4-Column Staggered Parallax Grid */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 opacity-90">
        {COLUMNS.map((tiles, colIdx) => (
          <motion.div
            key={colIdx}
            style={{ y: colIdx % 2 === 0 ? colShiftEven : colShiftOdd }}
            className="flex flex-col gap-3 sm:gap-4"
          >
            {tiles.map((tile) => (
              <div
                key={tile.id}
                className={`relative rounded-xl overflow-hidden border-2 p-4 sm:p-5 flex flex-col justify-between ${tile.height} ${tile.bg} ${tile.border} ${
                  tile.pattern === "checker" ? "bg-poster-checker" : ""
                }`}
              >
                {tile.pattern === "grid" && (
                  <div
                    className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                {tile.pattern === "stars" && (
                  <div
                    className="absolute inset-0 opacity-25 pointer-events-none"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Cpath d='M14 6C14.6 10.6 17.4 13.4 22 14C17.4 14.6 14.6 17.4 14 22C13.4 17.4 10.6 14.6 6 14C10.6 13.4 13.4 10.6 14 6Z' fill='%23202020' fill-opacity='0.38'/%3E%3C/svg%3E\")",
                      backgroundSize: "28px 28px",
                    }}
                    aria-hidden="true"
                  />
                )}
                <span className={`relative z-10 font-mono text-[10px] font-bold uppercase tracking-[0.2em] opacity-80 ${tile.text}`}>
                  GLITCH
                </span>
                <div className="relative z-10">
                  <div
                    className={`font-display text-2xl sm:text-3xl uppercase leading-none ${tile.text}`}
                  >
                    {tile.label}
                  </div>
                  <div className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] mt-1.5 opacity-85 ${tile.text}`}>
                    {tile.sub}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Subtle Soft White center veil so giant "Memories" pops cleanly */}
      <div
        className="pointer-events-none absolute inset-0 bg-lime-ivory/40"
        aria-hidden="true"
      />

      {/* Centered Giant Per-Letter Animated Caprasimo Word */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center heading-3d-stage">
        <div
          className="pointer-events-auto heading-3d-hero flex items-center justify-center select-none cursor-default"
          aria-label="Memories"
        >
          {MEMORIES_LETTERS.map((char, idx) => (
            <motion.span
              key={`${char}-${idx}`}
              initial={{ opacity: 0, y: 38, rotate: idx % 2 === 0 ? -8 : 8 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display hero-title-outline text-[clamp(3.6rem,11vw,8.5rem)] leading-none"
            >
              {char}
            </motion.span>
          ))}
        </div>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-4 px-4 py-1.5 rounded-full bg-ink text-citrus-green font-mono text-[11px] font-bold uppercase tracking-[0.2em] border-2 border-soft-white brutal-shadow-purple"
        >
          Throwback to GLITCH 1.0 · Final Round — Date Reveal Coming Soon
        </motion.span>
      </div>
    </section>
  );
}

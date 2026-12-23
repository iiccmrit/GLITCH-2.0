"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface TileData {
  id: string;
  bg: string;
  text: string;
  label: string;
  sub: string;
  height: string;
  pattern?: "checker" | "dots" | "grid" | "solid";
}

const COLUMNS: TileData[][] = [
  [
    { id: "c1-1", bg: "bg-[#1e1e22]", text: "text-yellow-bright", label: "GLITCH 1.0", sub: "20 & 21 FEB 2026", height: "h-48", pattern: "grid" },
    { id: "c1-2", bg: "bg-[#f3ecd2]", text: "text-ink", label: "CMRIT", sub: "HYDERABAD CAMPUS", height: "h-60", pattern: "checker" },
    { id: "c1-3", bg: "bg-orange", text: "text-ink", label: "24 HRS", sub: "NON-STOP BUILD", height: "h-44", pattern: "dots" },
    { id: "c1-4", bg: "bg-[#144272]", text: "text-white", label: "IIC", sub: "@iic_cmrithyd", height: "h-52", pattern: "grid" },
  ],
  [
    { id: "c2-1", bg: "bg-[#f489a3]", text: "text-ink", label: "HACK", sub: "TILL DAWN", height: "h-56", pattern: "dots" },
    { id: "c2-2", bg: "bg-[#111114]", text: "text-cream", label: "BUILD", sub: "TEST · SHIP · DEMO", height: "h-44", pattern: "grid" },
    { id: "c2-3", bg: "bg-yellow-bright", text: "text-ink", label: "₹10K+", sub: "1.0 PRIZE POOL", height: "h-56", pattern: "checker" },
    { id: "c2-4", bg: "bg-[#222227]", text: "text-orange", label: "CODE", sub: "BREAK THE DEFAULT", height: "h-48", pattern: "dots" },
  ],
  [
    { id: "c3-1", bg: "bg-[#e5dfd0]", text: "text-ink", label: "CMRGI", sub: "STUDENT CREW", height: "h-44", pattern: "checker" },
    { id: "c3-2", bg: "bg-[#f97028]", text: "text-white", label: "IDEA →", sub: "PROTOTYPE", height: "h-56", pattern: "grid" },
    { id: "c3-3", bg: "bg-[#19191d]", text: "text-yellow-bright", label: "DAWN", sub: "DEMO MORNING", height: "h-48", pattern: "dots" },
    { id: "c3-4", bg: "bg-[#f489a3]", text: "text-ink", label: "2.0", sub: "JAN 2027", height: "h-56", pattern: "checker" },
  ],
  [
    { id: "c4-1", bg: "bg-[#144272]", text: "text-yellow-bright", label: "SQUADS", sub: "LATE NIGHT SPRINTS", height: "h-56", pattern: "grid" },
    { id: "c4-2", bg: "bg-cream", text: "text-ink", label: "!!!", sub: "SHIP SOMETHING WILD", height: "h-48", pattern: "checker" },
    { id: "c4-3", bg: "bg-[#1c1c20]", text: "text-white", label: "PITCH", sub: "LIVE JURY DEMOS", height: "h-56", pattern: "dots" },
    { id: "c4-4", bg: "bg-yellow-bright", text: "text-ink", label: "ED.02", sub: "COMING SOON", height: "h-44", pattern: "grid" },
  ],
];

const MEMORIES_LETTERS = "Memories".split("");

/**
 * Full-bleed pitch-black Memories Wall matching dsudevhack3.tech:
 * - 4-column staggered parallax scroll gallery
 * - Centered giant white Caprasimo "Memories" with per-letter reveal animations
 * - Stylized poster-inspired throwback tiles (replace with real photos when ready)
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
      className="relative bg-black overflow-hidden py-10 sm:py-14"
    >
      {/* 4-Column Staggered Parallax Grid */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 opacity-75">
        {COLUMNS.map((tiles, colIdx) => (
          <motion.div
            key={colIdx}
            style={{ y: colIdx % 2 === 0 ? colShiftEven : colShiftOdd }}
            className="flex flex-col gap-3 sm:gap-4"
          >
            {tiles.map((tile) => (
              <div
                key={tile.id}
                className={`relative rounded-xl overflow-hidden border border-white/10 p-4 sm:p-5 flex flex-col justify-between ${tile.height} ${tile.bg} ${
                  tile.pattern === "checker" ? "bg-poster-checker" : ""
                }`}
              >
                {tile.pattern === "grid" && (
                  <div
                    className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:22px_22px] pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                {tile.pattern === "dots" && (
                  <div
                    className="absolute inset-0 opacity-25 bg-[radial-gradient(#1a1a1a_1.5px,transparent_1.5px)] bg-[size:14px_14px] pointer-events-none"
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
                  <div className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] mt-1.5 opacity-80 ${tile.text}`}>
                    {tile.sub}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Subtle Vignette so Giant "Memories" Pops */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.72)_100%)]"
        aria-hidden="true"
      />

      {/* Centered Giant Per-Letter Animated Caprasimo Word */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <div
          className="flex items-center justify-center select-none"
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
              className="font-display text-white text-[clamp(3.6rem,11vw,8.5rem)] leading-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.9)]"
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
          className="mt-3 px-4 py-1.5 rounded-full bg-orange text-ink font-mono text-[11px] font-bold uppercase tracking-[0.2em] border-2 border-white"
        >
          Throwback to GLITCH 1.0 · Next Stop Jan 2027
        </motion.span>
      </div>
    </section>
  );
}

"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface MediaTile {
  id: string;
  kind: "image" | "video" | "callout";
  src?: string;
  poster?: string;
  alt: string;
  label: string;
  sub: string;
  height: string;
  objectPos?: string;
  accent?: string;
}

const COLUMNS: MediaTile[][] = [
  [
    {
      id: "c1-1",
      kind: "image",
      src: "/memories/courtyard-lights.jpg",
      alt: "String lights glowing over the CMRIT courtyard during GLITCH 1.0",
      label: "CAMPUS NIGHTS",
      sub: "CMRIT COURTYARD",
      height: "h-56 sm:h-64",
      objectPos: "object-center",
    },
    {
      id: "c1-2",
      kind: "image",
      src: "/memories/booth-squad.jpg",
      alt: "Four smiling students posing together inside the GLITCH Hack Till Dawn photo booth frame",
      label: "THE SQUAD",
      sub: "GLITCH 1.0 CREW",
      height: "h-60 sm:h-72",
      objectPos: "object-[50%_28%]",
    },
    {
      id: "c1-3",
      kind: "video",
      src: "/memories/bonfire-clip.mp4",
      poster: "/memories/bonfire-clip.jpg",
      alt: "Students gathered around a glowing bonfire during the GLITCH 1.0 overnight sprint",
      label: "BONFIRE",
      sub: "MIDNIGHT BREAK",
      height: "h-44 sm:h-52",
      objectPos: "object-center",
    },
    {
      id: "c1-4",
      kind: "image",
      src: "/memories/prize-stage-1.jpg",
      alt: "Winning team receiving their prize on stage beside the CMR logo and GLITCH 1.0 banner",
      label: "WINNERS",
      sub: "ON STAGE · 1.0",
      height: "aspect-[16/10]",
      objectPos: "object-center",
    },
  ],
  [
    {
      id: "c2-1",
      kind: "video",
      src: "/memories/jam-flashlights.mp4",
      poster: "/memories/jam-flashlights.jpg",
      alt: "Acoustic guitar and cajon jam session with crowd holding phone flashlights under string lights",
      label: "LIVE JAM",
      sub: "FLASHLIGHTS ON",
      height: "h-64 sm:h-72",
      objectPos: "object-[50%_28%]",
    },
    {
      id: "c2-2",
      kind: "image",
      src: "/memories/stage-screen.jpg",
      alt: "GLITCH 1.0 Hack Till Dawn auditorium stage screen displaying Red Bull and sponsor logos",
      label: "MAIN STAGE",
      sub: "AUDITORIUM · 1.0",
      height: "aspect-[16/10]",
      objectPos: "object-center",
    },
    {
      id: "c2-3",
      kind: "image",
      src: "/memories/booth-rockon.jpg",
      alt: "Participant throwing rock-on hand signs inside the GLITCH photo booth frame",
      label: "PURE ENERGY",
      sub: "GLITCH 1.0",
      height: "h-52 sm:h-60",
      objectPos: "object-[50%_28%]",
    },
    {
      id: "c2-4",
      kind: "image",
      src: "/memories/booth-duo-1.jpg",
      alt: "Two participants smiling in front of courtyard lights inside the GLITCH booth frame",
      label: "NIGHT ONE",
      sub: "GOOD VIBES ONLY",
      height: "h-56 sm:h-64",
      objectPos: "object-[50%_26%]",
    },
  ],
  [
    {
      id: "c3-1",
      kind: "image",
      src: "/memories/bonfire-circle.jpg",
      alt: "Wide view of students sitting around a bonfire under fairy lights at CMRIT",
      label: "TOGETHER",
      sub: "20 & 21 FEB 2026",
      height: "h-44 sm:h-52",
      objectPos: "object-center",
    },
    {
      id: "c3-2",
      kind: "image",
      src: "/memories/booth-lights.jpg",
      alt: "Student smiling under warm fairy lights inside the GLITCH Hack Till Dawn frame",
      label: "FAIRYLIGHTS",
      sub: "CMRIT HYDERABAD",
      height: "h-64 sm:h-72",
      objectPos: "object-[50%_28%]",
    },
    {
      id: "c3-3",
      kind: "image",
      src: "/memories/acoustic-crew.jpg",
      alt: "Acoustic band with guitar, flute, and cajon smiling under string lights",
      label: "JAM CREW",
      sub: "SOUNDTRACK",
      height: "h-56 sm:h-64",
      objectPos: "object-[50%_26%]",
    },
    {
      id: "c3-4",
      kind: "image",
      src: "/memories/booth-friends.jpg",
      alt: "Two smiling students posing together inside the glowing GLITCH Hack Till Dawn photo booth frame",
      label: "ALL SMILES",
      sub: "PHOTO BOOTH",
      height: "h-56 sm:h-60",
      objectPos: "object-[50%_40%]",
    },
  ],
  [
    {
      id: "c4-1",
      kind: "video",
      src: "/memories/jam-night.mp4",
      poster: "/memories/jam-night.jpg",
      alt: "Live singing, guitar, and cajon session under string lights at GLITCH 1.0",
      label: "UNPLUGGED",
      sub: "AFTER HOURS",
      height: "h-60 sm:h-68",
      objectPos: "object-[50%_25%]",
    },
    {
      id: "c4-2",
      kind: "image",
      src: "/memories/prize-stage-2.jpg",
      alt: "Second winning team receiving their prize cheque on stage at the GLITCH 1.0 finale",
      label: "PRIZE DAY",
      sub: "GLITCH 1.0 FINALE",
      height: "aspect-[16/10]",
      objectPos: "object-center",
    },
    {
      id: "c4-3",
      kind: "video",
      src: "/memories/bonfire-2998.mp4",
      poster: "/memories/bonfire-2998.jpg",
      alt: "Night pan from fairy-light canopy across bonfire circles in front of the CMRIT campus building",
      label: "CAMPFIRE",
      sub: "NIGHT PAN · 2998",
      height: "h-56 sm:h-64",
      objectPos: "object-[50%_68%]",
    },
    {
      id: "c4-4",
      kind: "image",
      src: "/memories/booth-duo-2.jpg",
      alt: "Two friends posing inside the GLITCH Hack Till Dawn frame under night lights",
      label: "MEMORIES",
      sub: "GLITCH 1.0",
      height: "h-56 sm:h-64",
      objectPos: "object-[50%_28%]",
    },
  ],
];

const MEMORIES_LETTERS = "Memories".split("");

/**
 * Citrus Club Memories Wall featuring real GLITCH 1.0 photos and looping muted video moments:
 * - 4-column staggered parallax scroll gallery on a Lime Ivory canvas
 * - Respects prefers-reduced-motion (shows video posters instead of autoplaying)
 * - Centered giant outlined Caprasimo "Memories" with per-letter reveal + 3D hover
 */
export default function MemoriesWall() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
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
      {/* 4-Column Staggered Parallax Gallery */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {COLUMNS.map((tiles, colIdx) => (
          <motion.div
            key={colIdx}
            style={{ y: colIdx % 2 === 0 ? colShiftEven : colShiftOdd }}
            className="flex flex-col gap-3 sm:gap-4"
          >
            {tiles.map((tile) => {
              if (tile.kind === "callout") {
                return (
                  <div
                    key={tile.id}
                    className={`relative rounded-xl overflow-hidden border-[3px] border-ink p-4 sm:p-5 flex flex-col justify-between brutal-shadow-sm ${tile.height} ${tile.accent ?? "bg-citrus-green text-ink"}`}
                  >
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Cpath d='M14 6C14.6 10.6 17.4 13.4 22 14C17.4 14.6 14.6 17.4 14 22C13.4 17.4 10.6 14.6 6 14C10.6 13.4 13.4 10.6 14 6Z' fill='%23202020' fill-opacity='0.45'/%3E%3C/svg%3E\")",
                        backgroundSize: "28px 28px",
                      }}
                      aria-hidden="true"
                    />
                    <span className="relative z-10 font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                      GLITCH
                    </span>
                    <div className="relative z-10">
                      <div className="font-display text-3xl sm:text-4xl uppercase leading-none">
                        {tile.label}
                      </div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] mt-1.5 opacity-85">
                        {tile.sub}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={tile.id}
                  className={`relative rounded-xl overflow-hidden border-[3px] border-ink bg-ink brutal-shadow-sm group ${tile.height}`}
                >
                  {tile.kind === "video" && !prefersReducedMotion ? (
                    <video
                      src={tile.src}
                      poster={tile.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={tile.alt}
                      className={`w-full h-full object-cover ${tile.objectPos ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                    />
                  ) : (
                    <img
                      src={tile.kind === "video" ? tile.poster : tile.src}
                      alt={tile.alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${tile.objectPos ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                    />
                  )}

                  {/* Top-left badge for looping video moments */}
                  {tile.kind === "video" && (
                    <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ink/85 border border-citrus-green font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-citrus-green">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-tangerine animate-pulse"
                        aria-hidden="true"
                      />
                      VIDEO
                    </span>
                  )}

                  {/* Compact crisp caption chip */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex items-end justify-between pointer-events-none">
                    <span className="inline-flex flex-col px-2.5 py-1 rounded-lg bg-soft-white/95 border-2 border-ink leading-tight">
                      <span className="font-display text-xs sm:text-sm uppercase text-ink tracking-wide">
                        {tile.label}
                      </span>
                      <span className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-deep-purple">
                        {tile.sub}
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        ))}
      </div>

      {/* Gentle central focus veil so "Memories" pops while surrounding shots stay vibrant */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(241,240,213,0.52) 0%, rgba(241,240,213,0.16) 46%, rgba(241,240,213,0) 75%)",
        }}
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

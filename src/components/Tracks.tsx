"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/** Minimal geometric vector marks for pending domain slots — abstract, no fake domain labels */
function SlotGlyph({ index, accent }: { index: number; accent: "signal" | "prism" }) {
  const stroke = accent === "signal" ? "#536DFF" : "#8B5CF6";
  const secondary = "#2F3A55";

  switch (index % 5) {
    case 0:
      return (
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="8" stroke={secondary} strokeWidth="1.5" />
          <rect x="18" y="18" width="28" height="28" rx="4" stroke={stroke} strokeWidth="1.5" />
          <rect x="27" y="27" width="10" height="10" fill={stroke} fillOpacity="0.25" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" stroke={secondary} strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="32" cy="32" r="12" stroke={stroke} strokeWidth="1.5" />
          <path d="M10 32H20M44 32H54M32 10V20M32 44V54" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none" aria-hidden="true">
          <path d="M10 46L24 30L36 38L54 18" stroke={stroke} strokeWidth="1.75" />
          <circle cx="24" cy="30" r="3" fill={stroke} />
          <circle cx="36" cy="38" r="3" fill={stroke} />
          <circle cx="54" cy="18" r="3" fill={stroke} />
          <path d="M10 52H54" stroke={secondary} strokeWidth="1.5" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none" aria-hidden="true">
          <path d="M32 10L52 21V43L32 54L12 43V21L32 10Z" stroke={secondary} strokeWidth="1.5" />
          <path d="M32 20L44 27V39L32 46L20 39V27L32 20Z" stroke={stroke} strokeWidth="1.5" />
          <circle cx="32" cy="33" r="3" fill={stroke} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none" aria-hidden="true">
          <rect x="10" y="14" width="24" height="24" rx="4" stroke={secondary} strokeWidth="1.5" />
          <rect x="26" y="26" width="28" height="24" rx="4" stroke={stroke} strokeWidth="1.5" fill="#0B0D12" />
          <path d="M34 38H46" stroke={stroke} strokeWidth="1.5" />
          <path d="M40 32V44" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function Tracks() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const hasConfirmedTracks =
    EVENT_CONFIG.tracksConfirmed && EVENT_CONFIG.confirmedTracks.length > 0;

  const cards = hasConfirmedTracks
    ? EVENT_CONFIG.confirmedTracks.map((t, idx) => ({
        id: t.slug,
        index: idx,
        number: t.number,
        tabLabel: `TRACK ${t.number}`,
        title: t.title,
        summary: t.summary,
        tags: t.tags,
        accent: t.accent,
        href: t.href,
        pending: false,
      }))
    : Array.from({ length: EVENT_CONFIG.pendingTrackSlots }, (_, idx) => ({
        id: `pending-track-${idx + 1}`,
        index: idx,
        number: String(idx + 1).padStart(2, "0"),
        tabLabel: `TRACK ${String(idx + 1).padStart(2, "0")}`,
        title: "Domain Announcing Soon",
        summary:
          "Official GLITCH 2.0 tracks and challenge briefs are being finalized by the Institute Innovation Council. Confirmed domains will unlock here prior to launch.",
        tags: ["Pending Confirmation", "IIC Official Release"],
        accent: (idx % 2 === 0 ? "signal" : "prism") as "signal" | "prism",
        href: undefined,
        pending: true,
      }));

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="tracks"
      className="relative bg-void px-3 sm:px-6 py-10 sm:py-14"
    >
      <div className="plate-rim relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] border border-line bg-surface overflow-hidden px-6 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 bg-glitch-grid opacity-50 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <SectionHeader
            index="03"
            eyebrow="Tracks & Domains"
            title={
              <>
                Where innovation{" "}
                <span className="text-signal">branches</span> out.
              </>
            }
            description={
              hasConfirmedTracks
                ? "Select any domain module below to inspect its focus area and scope."
                : "Official tracks for GLITCH 2.0 are being confirmed. Interactive domain slots below will unlock once released by the organizing committee."
            }
          />

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-line-strong bg-canvas/90 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted self-start lg:self-end shrink-0">
            <Lock className="w-3.5 h-3.5 text-prism-soft" aria-hidden="true" />
            <span>
              {hasConfirmedTracks
                ? `${cards.length} Confirmed Tracks`
                : "Lineup Announcing Soon"}
            </span>
          </div>
        </div>

        {/* Interactive Folder-Tab Module Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-start gap-5 sm:gap-6">
          {cards.map((card, idx) => {
            const isOpen = expandedId === card.id;
            const isLastOdd = cards.length % 2 === 1 && idx === cards.length - 1;
            const accentBorder =
              card.accent === "signal"
                ? isOpen
                  ? "border-signal/70"
                  : "hover:border-signal/50"
                : isOpen
                ? "border-prism/70"
                : "hover:border-prism/50";
            const accentText =
              card.accent === "signal" ? "text-signal" : "text-prism-soft";
            const accentTabBg =
              card.accent === "signal" ? "bg-signal/15" : "bg-prism/15";

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: easeOutExpo,
                }}
                className={`group rounded-[22px] border border-line-strong bg-canvas overflow-hidden transition-colors duration-250 ${accentBorder} ${
                  isLastOdd ? "md:col-span-2" : ""
                }`}
              >
                {/* Inset Folder-Tab Header Button */}
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-expanded={isOpen}
                  aria-controls={`track-panel-${card.id}`}
                  className="w-full text-left flex items-stretch justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal"
                >
                  <div className="flex items-center gap-3 px-5 sm:px-6 py-4 rounded-br-2xl border-r border-b border-line-strong bg-elevated/70">
                    <span
                      className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] ${accentText}`}
                    >
                      {card.tabLabel}
                    </span>
                  </div>

                  <div className="flex-1 flex items-center justify-end gap-3 px-5 py-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim hidden sm:inline">
                      {card.pending ? "Awaiting Release" : "Confirmed"}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full border border-line-strong ${accentTabBg} flex items-center justify-center ${accentText} transition-transform duration-250 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                {/* Card Body: Visual Emblem <-> Expanded Briefing */}
                <div className="px-6 sm:px-7 py-6 sm:py-7">
                  <div className="flex items-center justify-between gap-6">
                    <div className="min-w-0">
                      <h3
                        className={`font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] ${
                          card.pending ? "text-ink/90" : "text-ink"
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">
                        {card.pending
                          ? "Click to inspect release status"
                          : isOpen
                          ? "Collapse details"
                          : "Expand track overview"}
                      </p>
                    </div>

                    <div className="shrink-0 opacity-85 group-hover:opacity-100 transition-opacity">
                      <SlotGlyph index={card.index} accent={card.accent} />
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`track-panel-${card.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: {
                            height: { duration: 0.28, ease: easeOutExpo },
                            opacity: { duration: 0.2, delay: 0.05 },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: { duration: 0.22, ease: easeOutExpo },
                            opacity: { duration: 0.14 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 mt-5 border-t border-line">
                          <p className="text-muted text-sm sm:text-[15px] leading-relaxed font-sans max-w-2xl">
                            {card.summary}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-2">
                              {card.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-1 rounded-md border border-line bg-surface font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {card.href && (
                              <a
                                href={card.href}
                                className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.14em] ${accentText} hover:underline`}
                              >
                                <span>Explore Track</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

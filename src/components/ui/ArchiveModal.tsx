"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Search, X } from "lucide-react";
import { EDITION_1_ARCHIVE, EVENT_CONFIG } from "@/config/event";

interface ArchiveModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Citrus Club Edition 1.0 Archive & GLITCH 2.0 Event Brief modal:
 * blurred dark backdrop, sharp-cornered dialog, Deep Purple border/hard shadow,
 * Ink Black header bar, live search, downloadable text brief, and Escape close.
 */
export default function ArchiveModal({ open, onClose }: ArchiveModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EDITION_1_ARCHIVE.archiveRecords;
    return EDITION_1_ARCHIVE.archiveRecords.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.meta.toLowerCase().includes(q) ||
        r.tag.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q)
    );
  }, [query]);

  const handleDownloadBrief = () => {
    const text = [
      `${EVENT_CONFIG.name} — ${EVENT_CONFIG.subtitlePixel} (${EVENT_CONFIG.formatLabel})`,
      `Organizer: ${EVENT_CONFIG.organizer.name}, ${EVENT_CONFIG.organizer.institution}`,
      `Handle: ${EVENT_CONFIG.organizer.handle}`,
      `LinkedIn: ${EVENT_CONFIG.organizer.linkedinUrl}`,
      `YouTube: ${EVENT_CONFIG.organizer.youtubeUrl}`,
      `Contact: ${EVENT_CONFIG.contact.generalEmail}`,
      `Target Window: ${EVENT_CONFIG.dates.displayLabel}`,
      `Registration Window: ${EVENT_CONFIG.registrationWindow}`,
      `Registration Status: ${EVENT_CONFIG.registrationStatus}`,
      `Team Size: ${EVENT_CONFIG.participation.teamSizeLabel} (${EVENT_CONFIG.participation.teamSizeNote})`,
      `Format: Open Innovation — bring your own idea (domains: AI / ML, Agentic AI, IoT & Green Tech, Healthcare, FinTech & Web3). Contact us if you need a problem statement; PPT template provided.`,
      `Round 01 — Idea Submission (PPT Template): ${EVENT_CONFIG.participation.round1FeeLabel}`,
      `Round 02 — Final 24-Hour Offline Hackathon: ${EVENT_CONFIG.participation.round2FeeLabel} (shortlisted participants only)`,
      `Prize Pool (2.0): ₹45,000 (T&C applies) — Winner ₹20,000 | 1st Runner Up ₹15,000 | 2nd Runner Up ₹10,000`,
      `Accommodation: ${EVENT_CONFIG.accommodation.body} ${EVENT_CONFIG.accommodation.subnote}`,
      `Venue: ${EVENT_CONFIG.organizer.addressLines.join(", ")}`,
      "",
      "--- EDITION 1.0 ARCHIVE ---",
      `Dates: ${EDITION_1_ARCHIVE.dates}`,
      `Prize Pool (1.0): ${EDITION_1_ARCHIVE.prizeHighlight}`,
      `Past Sponsors: ${EDITION_1_ARCHIVE.pastSponsors.join(", ")}`,
      "",
      "Registrations open in the first week of January 2027. Offline finals: 19–20 February 2027 at CMRIT Hyderabad.",
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "GLITCH-2.0-Event-Brief.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="GLITCH 1.0 Archive and 2.0 Event Brief"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/70 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-lime-ivory border-[3px] border-ink brutal-shadow-purple-lg overflow-hidden max-h-[86vh] flex flex-col"
          >
            {/* Ink Black Header Bar */}
            <div className="bg-ink text-soft-white px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-deep-purple">
              <div className="min-w-0">
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide leading-none text-lime-ivory">
                  EDITION 1.0 &amp; BRIEF
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-citrus-green mt-1">
                  Regs: First Week of Jan 2027 · Offline Finals: 19–20 Feb 2027
                </p>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-lime-ivory/65 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search record..."
                    className="w-36 sm:w-48 pl-8 pr-3 py-2 bg-ink-soft border border-lime-ivory/30 text-soft-white text-xs placeholder:text-lime-ivory/50 focus:outline-none focus:border-citrus-green"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleDownloadBrief}
                  title="Download Event Brief"
                  className="w-9 h-9 flex items-center justify-center bg-citrus-green text-ink border border-ink hover:bg-tangerine transition-colors cursor-pointer"
                  aria-label="Download event brief"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  title="Close modal"
                  className="w-9 h-9 flex items-center justify-center bg-soft-white text-ink border border-ink hover:bg-deep-purple hover:text-soft-white transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {EDITION_1_ARCHIVE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="bg-soft-white border-2 border-ink p-3 brutal-shadow-sm"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-deep-purple font-bold">
                      {item.label}
                    </div>
                    <div className="font-display text-sm sm:text-base text-ink mt-1 leading-tight">
                      {item.value}
                    </div>
                    <div className="text-[11px] text-ink/70 mt-1 leading-snug">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-2 border-ink bg-soft-white overflow-hidden">
                <div className="bg-citrus-green px-4 py-2 border-b-2 border-ink flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-ink">
                  <span>Archive Ledger ({filtered.length})</span>
                  <span className="text-deep-purple">CMRIT · IIC</span>
                </div>
                <div className="divide-y divide-ink/15">
                  {filtered.length === 0 ? (
                    <div className="p-6 text-center text-sm text-ink/65 font-medium">
                      No matching archive entries for &ldquo;{query}&rdquo;.
                    </div>
                  ) : (
                    filtered.map((rec) => (
                      <div
                        key={rec.code}
                        className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 hover:bg-lime-ivory transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 bg-ink text-citrus-green">
                            {rec.code}
                          </span>
                          <div className="min-w-0">
                            <div className="font-bold text-sm text-ink leading-tight">
                              {rec.title}
                            </div>
                            <div className="text-xs text-ink/70">{rec.meta}</div>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 border border-ink bg-lime-ivory text-ink">
                          {rec.tag}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <p className="text-xs text-ink/75 font-medium">
                Registrations open in the first week of January 2027. Round 01 (PPT idea submission) is free; shortlisted participants pay ₹650 per participant for Round 02 on 19–20 February 2027.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

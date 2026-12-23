"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LinkedinIcon } from "@/components/ui/SocialIcons";
import { TEAM_MEMBERS, type TeamPerson } from "@/config/event";

const TABS: Array<{ id: TeamPerson["category"]; label: string }> = [
  { id: "PATRONS", label: "PATRONS" },
  { id: "FACULTY", label: "FACULTY (HODS)" },
  { id: "ORGANISING", label: "ORGANISING TEAM" },
  { id: "JURY", label: "JURY" },
];

/**
 * Matches dsudevhack3.tech's giant neo-brutalist bordered Team panel:
 * - Thick black outer border + massive hard black offset shadow
 * - Double full-width black horizontal rules framing MEET THE TEAM (black + orange)
 * - Category tabs with active charcoal fill + orange hard offset shadow
 * - Square 0px-radius grayscale cards with dashed internal rules & LinkedIn badge
 */
export default function TeamSection() {
  const [activeTab, setActiveTab] = useState<TeamPerson["category"]>("PATRONS");

  const visibleMembers = TEAM_MEMBERS.filter((m) => m.category === activeTab);

  return (
    <section
      id="team"
      className="relative bg-cream py-20 sm:py-28 px-4 sm:px-8 lg:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-cream-light border-4 border-ink brutal-shadow-lg p-5 sm:p-10 lg:p-12">
          {/* Double-Ruled Header */}
          <div className="border-y-4 border-ink py-5 sm:py-6 text-center">
            <h2 className="font-display uppercase text-[clamp(2.2rem,5vw,4rem)] leading-none tracking-wide">
              <span className="text-ink">MEET THE </span>
              <span className="text-orange">TEAM</span>
            </h2>
            <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink/65">
              CMR Institute of Technology · Institute Innovation Council
            </p>
          </div>

          {/* Category Tabs */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            role="tablist"
            aria-label="Team categories"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-5 py-2.5 border-[3px] border-ink font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    isActive
                      ? "bg-ink text-white brutal-shadow-orange -translate-y-0.5"
                      : "bg-white text-ink hover:bg-yellow-bright"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grid of Crisp Square 0px-Radius Grayscale Portrait Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {visibleMembers.map((person) => (
                <article
                  key={person.id}
                  className="bg-white border-[3px] border-ink brutal-shadow flex flex-col justify-between group"
                >
                  {/* Grayscale Square Initials Portrait Plate */}
                  <div className="aspect-square bg-[#2b2b2e] group-hover:bg-[#1a1a1a] transition-colors flex flex-col items-center justify-center p-6 border-b-[3px] border-ink relative overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] bg-[size:16px_16px]"
                      aria-hidden="true"
                    />
                    <span className="relative z-10 w-24 h-24 border-2 border-cream/60 flex items-center justify-center font-display text-4xl text-cream tracking-wider">
                      {person.initials}
                    </span>
                    {person.subteam && (
                      <span className="relative z-10 mt-3 px-2 py-0.5 bg-orange text-ink font-mono text-[9.5px] font-bold uppercase tracking-[0.18em]">
                        {person.subteam}
                      </span>
                    )}
                  </div>

                  {/* White Footer Box with Dashed Internal Line */}
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-sans font-extrabold text-sm uppercase tracking-wide text-ink leading-tight">
                        {person.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink/65">
                        {person.role}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t-2 border-dashed border-ink/25 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink/60 truncate">
                        {person.department || "CMRIT"}
                      </span>
                      <span
                        className="w-7 h-7 border-2 border-ink bg-cream flex items-center justify-center text-ink shrink-0"
                        aria-hidden="true"
                      >
                        <LinkedinIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          <p className="mt-8 text-center font-mono text-[11px] text-ink/60 uppercase tracking-[0.12em]">
            Leadership listed from GLITCH 1.0 poster · GLITCH 2.0 student crew announcing soon
          </p>
        </div>
      </div>
    </section>
  );
}

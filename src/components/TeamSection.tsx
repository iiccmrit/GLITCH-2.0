"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LinkedinIcon } from "@/components/ui/SocialIcons";
import Starfield from "@/components/ui/Starfield";
import { TEAM_MEMBERS, type TeamPerson } from "@/config/event";

const TABS: Array<{ id: TeamPerson["category"]; label: string }> = [
  { id: "ORGANISING", label: "ORGANISING TEAM" },
  { id: "JURY", label: "JURY" },
];

/**
 * Citrus Club Meet the Team section:
 * - Only ORGANISING TEAM and JURY categories (Patrons, Faculty, HODs completely removed)
 * - Soft White neo-brutalist double-ruled frame on Lime Ivory + Starfield background
 * - Crisp 0px-radius cards with Deep Purple border/accents and Citrus Green/Tangerine highlights
 */
export default function TeamSection() {
  const [activeTab, setActiveTab] = useState<TeamPerson["category"]>("ORGANISING");

  const visibleMembers = TEAM_MEMBERS.filter((m) => m.category === activeTab);

  return (
    <section
      id="team"
      className="relative bg-lime-ivory py-20 sm:py-28 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      <Starfield density="light" className="z-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="bg-soft-white border-4 border-ink brutal-shadow-purple-lg p-5 sm:p-10 lg:p-12">
          {/* Double-Ruled Header with 3D Hover */}
          <div className="heading-3d-stage border-y-4 border-ink py-5 sm:py-6 text-center">
            <h2 className="heading-3d font-display uppercase text-[clamp(2.2rem,5vw,4rem)] leading-none tracking-wide cursor-default">
              <span className="text-ink">MEET THE </span>
              <span className="text-deep-purple">TEAM</span>
            </h2>
            <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink/70">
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
                      ? "bg-deep-purple text-soft-white brutal-shadow-sm -translate-y-0.5"
                      : "bg-soft-white text-ink hover:bg-citrus-green"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grid of Crisp Square 0px-Radius Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {visibleMembers.map((person, idx) => {
                const badgeBg =
                  idx % 2 === 0 ? "bg-citrus-green text-ink" : "bg-tangerine text-ink";
                return (
                  <article
                    key={person.id}
                    className="bg-soft-white border-[3px] border-deep-purple brutal-shadow hover:-translate-y-1 transition-transform flex flex-col justify-between group"
                  >
                    {/* Ink Black Square Initials Plate with Subtle Star Pattern */}
                    <div className="aspect-square bg-ink group-hover:bg-ink-soft transition-colors flex flex-col items-center justify-center p-6 border-b-[3px] border-ink relative overflow-hidden">
                      <div
                        className="absolute inset-0 opacity-30 pointer-events-none"
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath d='M16 7C16.6 12.2 19.8 15.4 25 16C19.8 16.6 16.6 19.8 16 25C15.4 19.8 12.2 16.6 7 16C12.2 15.4 15.4 12.2 16 7Z' fill='%23A995C8' fill-opacity='0.55'/%3E%3C/svg%3E\")",
                          backgroundSize: "32px 32px",
                        }}
                        aria-hidden="true"
                      />
                      <span className="relative z-10 w-24 h-24 border-2 border-lime-ivory/75 bg-ink flex items-center justify-center font-display text-4xl text-lime-ivory tracking-wider">
                        {person.initials}
                      </span>
                      {person.subteam && (
                        <span
                          className={`relative z-10 mt-3 px-2.5 py-0.5 border border-ink font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] ${badgeBg}`}
                        >
                          {person.subteam}
                        </span>
                      )}
                    </div>

                    {/* Soft White Footer Box with Dashed Internal Line */}
                    <div className="p-4 flex flex-col justify-between flex-1 bg-soft-white">
                      <div>
                        <h3 className="font-sans font-extrabold text-sm uppercase tracking-wide text-ink leading-tight">
                          {person.name}
                        </h3>
                        <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-deep-purple font-bold">
                          {person.role}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t-2 border-dashed border-ink/20 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink/65 truncate">
                          {person.department || "CMRIT"}
                        </span>
                        <span
                          className="w-7 h-7 border-2 border-ink bg-lime-ivory flex items-center justify-center text-ink shrink-0"
                          aria-hidden="true"
                        >
                          <LinkedinIcon className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <p className="mt-8 text-center font-mono text-[11px] text-ink/65 uppercase tracking-[0.12em]">
            GLITCH 2.0 student organizing crew &amp; jury roster announcing soon
          </p>
        </div>
      </div>
    </section>
  );
}

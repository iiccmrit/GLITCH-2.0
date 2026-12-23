"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, UserRound } from "lucide-react";
import { EVENT_CONFIG, type TeamCategory } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function Team() {
  const { teamMembers, organizingTeamName, teamPlaceholderSlots } = EVENT_CONFIG;

  const availableCategories = Array.from(
    new Set(teamMembers.map((m) => m.category))
  ) as TeamCategory[];

  const tabs: TeamCategory[] =
    availableCategories.length > 0 ? availableCategories : ["Core Team"];

  const [activeTab, setActiveTab] = useState<TeamCategory>(tabs[0]);

  const visibleMembers =
    teamMembers.length > 0
      ? teamMembers.filter((m) => m.category === activeTab)
      : [];

  return (
    <section
      id="team"
      className="relative bg-void px-3 sm:px-6 py-10 sm:py-14"
    >
      {/* Framed Organizing Team Directory Plate */}
      <div className="plate-rim relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] border border-line-strong bg-surface overflow-hidden px-6 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 bg-glitch-dots opacity-35 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <SectionHeader
            index="07"
            eyebrow="Organizing Team"
            title={
              organizingTeamName ? (
                <>
                  {organizingTeamName}
                </>
              ) : (
                <>
                  The people behind{" "}
                  <span className="text-signal">GLITCH 2.0</span>
                </>
              )
            }
            description={
              organizingTeamName
                ? `Staging ${EVENT_CONFIG.name} under the ${EVENT_CONFIG.organizer.name} (${EVENT_CONFIG.organizer.shortName}).`
                : `Organized under the ${EVENT_CONFIG.organizer.name} (${EVENT_CONFIG.organizer.shortName}). Official organizing team identity and member roster will be published here once confirmed.`
            }
          />

          {/* Category Tab Bar */}
          <div
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-xl border border-line-strong bg-canvas self-start lg:self-end shrink-0"
            role="tablist"
            aria-label="Team categories"
          >
            {tabs.map((tab) => {
              const isActive = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                    isActive
                      ? "bg-signal text-void"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Team Identity Banner when team name is not yet published */}
        {!organizingTeamName && (
          <div className="relative z-10 mb-8 rounded-2xl border border-line bg-canvas/80 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
              <span className="w-2 h-2 rounded-full bg-prism" aria-hidden="true" />
              <span>Official Team Identity — Announcing Soon</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              {EVENT_CONFIG.organizer.name}
            </span>
          </div>
        )}

        {/* Roster Grid: Confirmed Members OR Clean Dossier Placeholders */}
        {visibleMembers.length > 0 ? (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleMembers.map((member, idx) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: easeOutExpo,
                }}
                className="group rounded-2xl border border-line-strong bg-canvas overflow-hidden flex flex-col transition-colors hover:border-signal/60"
              >
                <div className="aspect-[4/3] bg-elevated relative flex items-center justify-center border-b border-line">
                  <span className="font-display font-bold text-4xl text-ink/85 tracking-tight">
                    {member.initials}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-ink tracking-tight">
                      {member.name}
                    </h3>
                    <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                      {member.role}
                    </p>
                  </div>

                  {(member.linkedinUrl || member.email) && (
                    <div className="mt-4 pt-3 border-t border-line border-dotted flex items-center gap-3">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          aria-label={`Email ${member.name}`}
                          className="text-muted hover:text-signal transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn`}
                          className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted hover:text-signal transition-colors"
                        >
                          LinkedIn ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: teamPlaceholderSlots }, (_, idx) => (
              <motion.div
                key={`slot-${idx + 1}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: easeOutExpo,
                }}
                className="rounded-2xl border border-dashed border-line-strong bg-canvas/70 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-glitch-grid-fine flex flex-col items-center justify-center gap-3 border-b border-line/80">
                  <div className="w-12 h-12 rounded-xl border border-line-strong bg-surface flex items-center justify-center text-dim">
                    <UserRound className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                    SLOT // {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-5">
                  <div className="font-display font-semibold text-base text-ink/85">
                    Announcing Soon
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                    Role pending confirmation
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

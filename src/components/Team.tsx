"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { EVENT_CONFIG, UNCONFIRMED_LABEL } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";
import { CollaborateDuoScene } from "@/components/illustrations/StickFigures";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Team() {
  const { teamMembers, organizingTeamName, organizer } = EVENT_CONFIG;

  return (
    <section
      id="team"
      className="relative bg-stone py-18 sm:py-24 lg:py-28 border-y border-rule"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.32, ease }}
          >
            <ChapterHeading
              chapter="08"
              label="Organizing Team"
              title={
                organizingTeamName ? (
                  organizingTeamName
                ) : (
                  <>
                    Organized by{" "}
                    <span className="text-violet-accent">
                      {organizer.name}
                    </span>
                    .
                  </>
                )
              }
              description={
                teamMembers.length > 0
                  ? `The confirmed team bringing ${EVENT_CONFIG.name} to life under ${organizer.shortName}.`
                  : `${EVENT_CONFIG.name} is organized under the ${organizer.name} (${organizer.shortName}). The organizing team name and confirmed member list are ${UNCONFIRMED_LABEL}.`
              }
            />

            {teamMembers.length === 0 && (
              <div className="mt-7 rounded-2xl border border-rule bg-chalk px-6 py-5 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 sketch-card">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Team roster
                </span>
                <span className="text-rule-strong" aria-hidden="true">
                  /
                </span>
                <span className="font-display font-bold text-base text-ink">
                  {UNCONFIRMED_LABEL}
                </span>
              </div>
            )}
          </motion.div>

          {/* Collaborate Duo Stick-Figure Illustration */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] rounded-[24px] border border-rule bg-chalk p-5 sketch-card">
              <div className="flex items-center justify-between mb-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                <span>Ch. 05</span>
                <span className="text-cyan-accent">Collaborate</span>
              </div>
              <CollaborateDuoScene tone="light" />
            </div>
          </div>
        </div>

        {/* Confirmed Team Grid (only rendered when populated — zero empty profile slots) */}
        {teamMembers.length > 0 && (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="rounded-[22px] border border-rule bg-chalk p-6 flex flex-col justify-between sketch-card"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-stone border border-rule flex items-center justify-center font-display font-bold text-lg text-ink mb-4">
                    {member.initials}
                  </div>
                  <h3 className="font-display font-bold text-lg text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {member.role}
                  </p>
                </div>

                {(member.email || member.linkedinUrl) && (
                  <div className="mt-5 pt-3 border-t border-rule flex items-center gap-4">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        aria-label={`Email ${member.name}`}
                        className="text-ink-muted hover:text-violet-accent transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-ink-soft hover:text-violet-accent transition-colors"
                      >
                        LinkedIn
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

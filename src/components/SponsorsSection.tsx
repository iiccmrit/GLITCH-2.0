"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Handshake, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { EDITION_1_ARCHIVE, EVENT_CONFIG } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

function TierDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 my-10">
      <span className="h-[2px] flex-1 bg-deep-purple/30" aria-hidden="true" />
      <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-deep-purple text-center whitespace-nowrap">
        {label}
      </span>
      <span className="h-[2px] flex-1 bg-deep-purple/30" aria-hidden="true" />
    </div>
  );
}

/**
 * Light Soft White Sponsors sheet framed in Ink Black + Deep Purple offset shadow:
 * Preserves the exact layout & verified Edition 1.0 sponsors without inventing new tiers or partners.
 */
export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative bg-lime-ivory py-10 sm:py-14 px-3 sm:px-5"
    >
      <div className="max-w-7xl mx-auto bg-soft-white rounded-[36px] sm:rounded-[48px] border-[4px] sm:border-[6px] border-ink brutal-shadow-purple-lg overflow-hidden py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto text-center">
          <SectionHeading
            title="SPONSORS"
            barColor="purple"
            textColor="ink"
            subtitle="Partner with CMRIT's flagship two-round, 24-hour offline hackathon — 19–20 February 2027."
            subtitleClassName="text-ink/75"
          />

          <TierDivider label="EDITION 2.0 PARTNERS" />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-3xl border-[3px] border-dashed border-deep-purple/70 bg-lime-ivory px-6 py-10 max-w-2xl mx-auto"
          >
            <span className="w-16 h-16 rounded-2xl bg-citrus-green border-[3px] border-ink brutal-shadow-sm inline-flex items-center justify-center mb-4">
              <Handshake className="w-8 h-8 text-ink" />
            </span>
            <div className="font-display text-2xl sm:text-3xl text-ink">
              Sponsorship Slots Open
            </div>
            <p className="mt-2 text-sm text-ink/80 max-w-md mx-auto leading-relaxed font-medium">
              Partner opportunities for GLITCH 2.0 are open. Reach out to IIC
              CMRIT via email or Instagram for our official brochure.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/GLITCH-2.0-Sponsorship-Pitch-Deck.pdf"
                download="GLITCH-2.0-Sponsorship-Pitch-Deck.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-citrus-green text-ink border-2 border-ink brutal-shadow-sm font-mono text-xs font-bold uppercase tracking-[0.12em] hover:bg-tangerine transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Pitch Deck (PDF)</span>
              </a>
              <a
                href={`mailto:${EVENT_CONFIG.contact.sponsorEmail}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-purple text-soft-white border-2 border-ink brutal-shadow-sm font-mono text-xs font-bold uppercase tracking-[0.12em] hover:bg-citrus-green hover:text-ink transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{EVENT_CONFIG.contact.sponsorEmail}</span>
              </a>
              <a
                href={EVENT_CONFIG.organizer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-soft-white text-ink border-2 border-ink brutal-shadow-sm font-mono text-xs font-bold uppercase tracking-[0.15em] hover:bg-tangerine hover:text-ink transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>DM {EVENT_CONFIG.organizer.handle}</span>
              </a>
            </div>
          </motion.div>

          <TierDivider label="GLITCH 1.0 PAST SPONSORS" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center py-4">
            {EDITION_1_ARCHIVE.pastSponsors.map((name, idx) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.08 }}
                className="w-full rounded-2xl border-[3px] border-ink bg-lime-ivory px-6 py-5 text-center brutal-shadow-sm"
              >
                <div className="font-display text-2xl sm:text-3xl text-ink tracking-wide">
                  {name}
                </div>
                <div className="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-citrus-green border border-ink font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                  Edition 1.0 Backer
                </div>
              </motion.div>
            ))}
          </div>

          <TierDivider label="ORGANIZED BY" />
          <div className="py-2 flex flex-col items-center">
            <div className="font-display text-2xl sm:text-3xl text-ink">
              {EVENT_CONFIG.organizer.name} ({EVENT_CONFIG.organizer.shortName})
            </div>
            <div className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-deep-purple font-bold">
              {EVENT_CONFIG.organizer.institution} · Hyderabad
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

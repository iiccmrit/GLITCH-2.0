"use client";

import React from "react";
import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { EDITION_1_ARCHIVE, EVENT_CONFIG } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

function TierDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 my-10">
      <span className="h-[1.5px] flex-1 bg-orange/45" aria-hidden="true" />
      <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-orange text-center whitespace-nowrap">
        {label}
      </span>
      <span className="h-[1.5px] flex-1 bg-orange/45" aria-hidden="true" />
    </div>
  );
}

/**
 * Matches dsudevhack3.tech's matte dark charcoal Sponsors sheet
 * with thick orange border curves and wide-tracked orange tier headers.
 */
export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative bg-cream py-6 sm:py-10 px-2 sm:px-4"
    >
      <div className="bg-charcoal rounded-[36px] sm:rounded-[48px] border-[7px] sm:border-[10px] border-orange overflow-hidden py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto text-center">
          <SectionHeading
            title="SPONSORS"
            barColor="orange"
            textColor="cream"
            subtitle="Partner with CMRIT's flagship 24-hour student hackathon for January 2027."
            subtitleClassName="text-cream/70"
          />

          <TierDivider label="EDITION 2.0 PARTNERS" />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-3xl border-2 border-dashed border-orange/60 bg-charcoal-soft/70 px-6 py-10 max-w-2xl mx-auto"
          >
            <Handshake className="w-10 h-10 text-yellow-bright mx-auto mb-3" />
            <div className="font-display text-2xl sm:text-3xl text-white">
              Sponsorship Slots Open
            </div>
            <p className="mt-2 text-sm text-cream/75 max-w-md mx-auto leading-relaxed">
              Title, Platinum, Gold, and Community partner slots for GLITCH 2.0
              are open. Reach out to IIC CMRIT via Instagram for our brochure.
            </p>
            <a
              href={EVENT_CONFIG.organizer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream text-ink font-mono text-xs font-bold uppercase tracking-[0.15em] hover:bg-orange hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>DM {EVENT_CONFIG.organizer.handle}</span>
            </a>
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
                className="text-center"
              >
                <div className="font-display text-3xl sm:text-4xl text-white/95 tracking-wide">
                  {name}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-yellow-bright/80">
                  Edition 1.0 Backer
                </div>
              </motion.div>
            ))}
          </div>

          <TierDivider label="ORGANIZED BY" />
          <div className="py-2 flex flex-col items-center">
            <div className="font-display text-2xl sm:text-3xl text-cream">
              {EVENT_CONFIG.organizer.name} ({EVENT_CONFIG.organizer.shortName})
            </div>
            <div className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-cream/65">
              {EVENT_CONFIG.organizer.institution} · Hyderabad
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, RotateCw } from "lucide-react";
import { EVENT_CONFIG, type SponsorItem } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

function SponsorFlipCard({ sponsor }: { sponsor: SponsorItem }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1200 w-full max-w-[340px] h-[340px] sm:h-[360px]">
      <div
        className={`relative w-full h-full preserve-3d transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Face */}
        <div className="absolute inset-0 backface-hidden rounded-[24px] border border-line-strong bg-surface p-6 flex flex-col justify-between shadow-[0_24px_56px_-24px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal">
              {sponsor.category}
            </span>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              aria-label={`View details about ${sponsor.name}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line bg-canvas hover:border-signal/50 text-muted hover:text-ink font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              <RotateCw className="w-3 h-3" aria-hidden="true" />
              <span>Info</span>
            </button>
          </div>

          {/* Clickable Sponsor Logo Plate — light backing preserves dark logo legibility */}
          <a
            href={sponsor.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${sponsor.name} official website (opens in new tab)`}
            className={`group flex-1 my-5 rounded-2xl flex items-center justify-center p-6 transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
              sponsor.plateVariant === "light"
                ? "bg-ice border border-white/20"
                : "bg-canvas border border-line"
            }`}
          >
            <Image
              src={sponsor.logoUrl}
              alt={sponsor.altText}
              width={sponsor.logoWidth}
              height={sponsor.logoHeight}
              className="w-auto h-20 sm:h-24 max-w-[85%] object-contain"
            />
          </a>

          <div className="flex items-center justify-between pt-3 border-t border-line">
            <span className="font-display font-bold text-lg text-ink tracking-tight">
              {sponsor.name}
            </span>
            <a
              href={sponsor.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted hover:text-signal transition-colors"
            >
              <span>Website</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[24px] border border-signal/50 bg-elevated p-6 flex flex-col justify-between shadow-[0_24px_56px_-24px_rgba(0,0,0,0.85)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-prism-soft">
              Partner Profile
            </span>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              aria-label={`Return to ${sponsor.name} logo`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line-strong bg-canvas hover:border-prism/60 text-muted hover:text-ink font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              <RotateCw className="w-3 h-3" aria-hidden="true" />
              <span>Flip</span>
            </button>
          </div>

          <div className="my-auto space-y-3">
            <h3 className="font-display font-bold text-3xl text-ink tracking-tight">
              {sponsor.name}
            </h3>
            <p className="text-muted text-sm leading-relaxed font-sans">
              {sponsor.summary}
            </p>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim pt-1">
              {sponsor.websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </div>
          </div>

          <a
            href={sponsor.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <span>Visit {sponsor.name}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Sponsors() {
  const { sponsors, contact } = EVENT_CONFIG;
  const sponsorMailHref = contact.sponsorEmail
    ? `mailto:${contact.sponsorEmail}?subject=${encodeURIComponent(
        `Sponsorship Inquiry — ${EVENT_CONFIG.name}`
      )}`
    : null;

  return (
    <section
      id="sponsors"
      className="relative bg-canvas py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Header + Partnership CTA */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <SectionHeader
              index="06"
              eyebrow="Sponsors & Partners"
              title={
                <>
                  Partners joining{" "}
                  <span className="text-prism-soft">GLITCH 2.0.</span>
                </>
              }
              description="Official sponsors and partners for the second edition will be unveiled here once confirmed. This showcase scales cleanly as new partners come on board."
            />

            {/* Become a Sponsor Module */}
            <div className="mt-10 rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal mb-2.5">
                Partner With Us
              </div>
              <h3 className="font-display font-bold text-xl text-ink tracking-tight mb-2">
                Interested in sponsoring GLITCH 2.0?
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-5">
                Collaborate with the Institute Innovation Council to support
                student builders and emerging technical talent.
              </p>

              {sponsorMailHref ? (
                <a
                  href={sponsorMailHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Become a Sponsor</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-line-strong bg-canvas font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-prism" aria-hidden="true" />
                  <span>Sponsorship contact announcing soon</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Partner Showcase */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-center">
            {sponsors.length > 0 ? (
              <div
                className={`w-full grid gap-6 ${
                  sponsors.length === 1
                    ? "grid-cols-1 place-items-center lg:place-items-end"
                    : "grid-cols-1 sm:grid-cols-2 place-items-center"
                }`}
              >
                {sponsors.map((sponsor) => (
                  <motion.div
                    key={sponsor.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, ease: easeOutExpo }}
                    className="w-full flex justify-center lg:justify-end"
                  >
                    <SponsorFlipCard sponsor={sponsor} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="w-full rounded-[24px] border border-line-strong bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-line">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink">
                    Sponsor Lineup
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal" aria-hidden="true" />
                    Announcing Soon
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((slot) => (
                    <div
                      key={slot}
                      className="rounded-2xl border border-dashed border-line-strong bg-canvas/70 h-36 flex flex-col items-center justify-center gap-2"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">
                        PARTNER // 0{slot}
                      </span>
                      <span className="font-display font-medium text-sm text-muted">
                        Slot Available
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

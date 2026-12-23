"use client";

import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { EVENT_CONFIG, NAV_LINKS } from "@/config/event";
import BrandMark from "@/components/ui/BrandMark";
import GlitchText from "@/components/ui/GlitchText";

export default function Footer() {
  const { organizer, participation, contact, socials, dates, venue } = EVENT_CONFIG;
  const registerHref = participation.registrationUrl || "#register";
  const isExternalRegister = Boolean(participation.registrationUrl);
  const sponsorMailHref = contact.sponsorEmail
    ? `mailto:${contact.sponsorEmail}?subject=${encodeURIComponent(
        `Sponsorship Inquiry — ${EVENT_CONFIG.name}`
      )}`
    : "#sponsors";

  const hasConnectLinks = Boolean(contact.generalEmail) || socials.length > 0;

  return (
    <footer className="relative bg-void px-3 sm:px-6 pt-12 pb-6">
      <div className="plate-rim relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] border border-line-strong bg-surface overflow-hidden px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-10">
        <div
          className="absolute inset-0 bg-glitch-grid opacity-35 pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Closing Statement */}
        <div className="relative z-10 pb-14 border-b border-line flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-signal mb-4">
              {EVENT_CONFIG.edition} · {organizer.shortName}
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-ink uppercase leading-[0.94]">
              See you at{" "}
              <GlitchText className="text-ink">GLITCH 2.0</GlitchText>.
            </h2>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Dates: {dates.displayLabel || "Announcing Soon"} &nbsp;·&nbsp; Venue:{" "}
              {venue.name || "Announcing Soon"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={registerHref}
              target={isExternalRegister ? "_blank" : undefined}
              rel={isExternalRegister ? "noopener noreferrer" : undefined}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors whitespace-nowrap"
            >
              <span>Register Now</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={sponsorMailHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-line-strong bg-canvas hover:border-prism/60 text-ink font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition-colors whitespace-nowrap"
            >
              <span>Become a Sponsor</span>
            </a>
          </div>
        </div>

        {/* Identity, Links & Verified Connect */}
        <div className="relative z-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-line">
          {/* Organizer Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <BrandMark size="md" />
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg text-ink tracking-[-0.02em] leading-none">
                  GLITCH <span className="text-signal">2.0</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim mt-1">
                  {EVENT_CONFIG.edition}
                </span>
              </div>
            </div>

            <p className="text-muted text-sm leading-relaxed max-w-sm">
              Organized under the{" "}
              <span className="text-ink font-medium">
                {organizer.name} ({organizer.shortName})
              </span>
              . An experimental hackathon identity created for bold problem-solving
              and original engineering.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-dim mb-4">
              Navigate
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-ink transition-colors font-sans"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Connect Channels */}
          <div className="md:col-span-3">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-dim mb-4">
              Connect
            </div>
            {hasConnectLinks ? (
              <ul className="flex flex-col gap-2.5">
                {contact.generalEmail && (
                  <li>
                    <a
                      href={`mailto:${contact.generalEmail}`}
                      className="inline-flex items-center gap-2 text-sm text-muted hover:text-signal transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{contact.generalEmail}</span>
                    </a>
                  </li>
                )}
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-dim" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted leading-relaxed">
                Official contact email and social channels announcing soon.
              </p>
            )}
          </div>
        </div>

        {/* Colossal Typographic Brand Signature */}
        <div className="relative z-10 py-10 sm:py-12 text-center select-none overflow-hidden">
          <div
            className="font-display font-bold text-[clamp(3.2rem,14vw,10.5rem)] tracking-[-0.05em] leading-none uppercase text-elevated"
            aria-hidden="true"
            style={{
              textShadow: "-2px 0 rgba(83,109,255,0.18), 2px 0 rgba(139,92,246,0.18)",
            }}
          >
            GLITCH 2.0
          </div>
        </div>

        {/* Bottom Copyright Rail */}
        <div className="relative z-10 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">
          <span>
            © 2026 {EVENT_CONFIG.name} · {organizer.name} ({organizer.shortName})
          </span>
          <span>Second Edition · All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
}

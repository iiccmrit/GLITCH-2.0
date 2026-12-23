import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  EVENT_CONFIG,
  FOOTER_NAV_LINKS,
  UNCONFIRMED_LABEL,
} from "@/config/event";
import BrandMark from "@/components/ui/BrandMark";

export default function Footer() {
  const { organizer, contact, socials } = EVENT_CONFIG;
  const hasConnect = Boolean(contact.generalEmail) || socials.length > 0;

  return (
    <footer className="bg-carbon text-on-dark border-t border-slate-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-line">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3 mb-4">
              <BrandMark size="md" tone="dark" />
              <div>
                <div className="font-display font-bold text-xl text-on-dark leading-none">
                  GLITCH <span className="text-violet-bright">2.0</span>
                </div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-on-dark-muted mt-1">
                  {EVENT_CONFIG.edition} · {organizer.shortName}
                </div>
              </div>
            </div>

            <p className="font-display font-semibold text-2xl text-on-dark mt-3">
              {EVENT_CONFIG.tagline}
            </p>
            <p className="mt-3 text-on-dark-muted text-sm leading-relaxed max-w-sm">
              Organized by the {organizer.name} ({organizer.shortName}). Only
              confirmed event details are published on this site.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-on-dark-muted mb-4">
              Sections
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-on-dark/85 hover:text-cyan-bright transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-on-dark-muted mb-4">
              Contact &amp; Links
            </div>
            {hasConnect ? (
              <ul className="flex flex-col gap-2.5">
                {contact.generalEmail && (
                  <li>
                    <a
                      href={`mailto:${contact.generalEmail}`}
                      className="inline-flex items-center gap-2 text-sm text-on-dark/85 hover:text-violet-bright transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{contact.generalEmail}</span>
                    </a>
                  </li>
                )}
                {socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-on-dark/85 hover:text-cyan-bright transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-on-dark-muted leading-relaxed">
                Official contact and social links are {UNCONFIRMED_LABEL}.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-on-dark-muted">
          <span>
            © 2026 {EVENT_CONFIG.name} · {organizer.name} ({organizer.shortName})
          </span>
          <span>{EVENT_CONFIG.edition}</span>
        </div>
      </div>
    </footer>
  );
}

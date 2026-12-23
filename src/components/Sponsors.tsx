import React from "react";
import Image from "next/image";
import { ArrowUpRight, Handshake, Mail } from "lucide-react";
import { EVENT_CONFIG, UNCONFIRMED_LABEL } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";

export default function Sponsors() {
  const { sponsors, contact } = EVENT_CONFIG;
  const sponsorMail = contact.sponsorEmail
    ? `mailto:${contact.sponsorEmail}?subject=${encodeURIComponent(
        `Sponsorship — ${EVENT_CONFIG.name}`
      )}`
    : null;

  return (
    <section
      id="sponsors"
      className="relative bg-paper py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          chapter="07"
          label="Sponsors & Partners"
          title={
            <>
              Confirmed <span className="text-violet-accent">partners</span>.
            </>
          }
          description="Only officially confirmed sponsors and partners are listed here."
          className="mb-10 sm:mb-12"
        />

        {sponsors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.id}
                href={sponsor.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[22px] border border-rule bg-chalk p-6 flex flex-col justify-between sketch-card hover:border-ink transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                    {sponsor.category}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-ink-muted group-hover:text-violet-accent transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div className="h-24 flex items-center justify-center rounded-xl bg-paper p-4">
                  <Image
                    src={sponsor.logoUrl}
                    alt={sponsor.altText}
                    width={sponsor.logoWidth}
                    height={sponsor.logoHeight}
                    className="w-auto h-14 max-w-full object-contain"
                  />
                </div>
                <div className="mt-4 pt-3 border-t border-rule font-display font-bold text-lg text-ink">
                  {sponsor.name}
                </div>
              </a>
            ))}
          </div>
        ) : (
          /* Single honest panel — zero fake partner slots or invented logos */
          <div className="rounded-[24px] border border-rule bg-chalk p-8 sm:p-11 flex flex-col md:flex-row md:items-center justify-between gap-6 sketch-card">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5 max-w-2xl">
              <span
                className="w-12 h-12 rounded-2xl border border-violet-accent/30 bg-violet-accent/8 flex items-center justify-center text-violet-accent shrink-0"
                aria-hidden="true"
              >
                <Handshake className="w-5 h-5" />
              </span>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2 whitespace-nowrap">
                  Lineup · {UNCONFIRMED_LABEL}
                </div>
                <h3 className="font-display font-bold text-2xl text-ink tracking-[-0.02em]">
                  Partner announcements are coming soon.
                </h3>
                <p className="mt-2 text-ink-soft text-[15.5px] leading-[1.65]">
                  No sponsors are listed until partnerships are confirmed for
                  the second edition.
                </p>
              </div>
            </div>

            {sponsorMail ? (
              <a
                href={sponsorMail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink hover:bg-violet-accent text-on-dark text-sm font-semibold transition-colors shrink-0 self-start md:self-center"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Partner inquiry</span>
              </a>
            ) : (
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted shrink-0 self-start md:self-center">
                Contact · {UNCONFIRMED_LABEL}
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

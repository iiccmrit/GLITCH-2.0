import React from "react";
import { Mail, MapPin } from "lucide-react";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { EVENT_CONFIG } from "@/config/event";

/**
 * Citrus Club rounded-top Ink Black Footer anchor:
 * - Thick Citrus Green top/side framing strip
 * - Lime Ivory copy, Citrus Green headings, sparing Tangerine date highlight
 * - Deep Purple primary CTA pill (@iic_cmrithyd)
 */
export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-lime-ivory pt-6 px-2 sm:px-4"
    >
      <div className="bg-ink rounded-t-[36px] sm:rounded-t-[48px] border-t-[8px] border-x-[8px] border-citrus-green px-6 sm:px-10 lg:px-14 pt-14 pb-10 text-lime-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="font-display text-4xl sm:text-5xl text-lime-ivory leading-none">
                GLITCH 2.0
              </div>
              <div
                className="mt-2 text-xs font-bold text-citrus-green tracking-[0.16em]"
                style={{ fontFamily: "var(--font-pixel), monospace" }}
              >
                {EVENT_CONFIG.subtitlePixel}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase text-citrus-green">
                CONTACT
              </h3>
              <p className="mt-1.5 text-sm text-lime-ivory/80 leading-relaxed">
                Registrations open in the first week of January 2027. Reach out
                for event or sponsorship inquiries:
              </p>
              <a
                href={`mailto:${EVENT_CONFIG.contact.generalEmail}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-citrus-green underline underline-offset-4 hover:text-tangerine transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{EVENT_CONFIG.contact.generalEmail}</span>
              </a>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase text-citrus-green">
                ORGANIZERS
              </h3>
              <p className="mt-1.5 text-sm text-lime-ivory/85 leading-relaxed">
                {EVENT_CONFIG.organizer.name} ({EVENT_CONFIG.organizer.shortName})
                <br />
                {EVENT_CONFIG.organizer.institution}
              </p>
              <a
                href={EVENT_CONFIG.organizer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-tangerine underline underline-offset-4 hover:text-citrus-green transition-colors"
              >
                {EVENT_CONFIG.organizer.handle}
              </a>
            </div>
          </div>

          {/* CENTER COLUMN: Embedded Google Map */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border-[3px] border-citrus-green bg-ink-soft h-[220px] sm:h-[240px]">
              <iframe
                title="CMR Institute of Technology Hyderabad Map"
                src={EVENT_CONFIG.organizer.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                className="w-full h-full border-0 grayscale contrast-110"
              />
            </div>
            <p className="mt-3 text-center text-xs text-lime-ivory/70 leading-relaxed">
              Organised by {EVENT_CONFIG.organizer.institution} (UGC Autonomous)
              <br />
              Institute Innovation Council · Hyderabad
            </p>
          </div>

          {/* RIGHT COLUMN: Venue & Join Us */}
          <div className="lg:col-span-4 lg:text-right space-y-6">
            <div>
              <h3 className="font-display text-xl uppercase text-citrus-green">
                HACKATHON VENUE
              </h3>
              <address className="not-italic mt-2 space-y-1 text-sm text-soft-white/90">
                {EVENT_CONFIG.organizer.addressLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </address>
              <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-tangerine font-bold">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>OFFLINE FINALS: 19–20 FEB 2027</span>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase text-citrus-green mb-3">
                JOIN US
              </h3>
              <div className="flex flex-wrap lg:justify-end gap-2.5">
                <a
                  href={EVENT_CONFIG.organizer.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-purple text-soft-white font-mono text-xs font-bold uppercase tracking-[0.14em] border-2 border-soft-white hover:bg-citrus-green hover:text-ink hover:border-ink transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>{EVENT_CONFIG.organizer.handle}</span>
                </a>
                <a
                  href={EVENT_CONFIG.organizer.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ink-soft text-lime-ivory font-mono text-xs font-bold uppercase tracking-[0.14em] border-2 border-muted-purple hover:bg-deep-purple hover:text-soft-white transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={EVENT_CONFIG.organizer.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ink-soft text-lime-ivory font-mono text-xs font-bold uppercase tracking-[0.14em] border-2 border-tangerine hover:bg-tangerine hover:text-ink transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-lime-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-lime-ivory/60 font-mono">
          <span>© 2026–2027 GLITCH 2.0 · IIC CMRIT Hyderabad</span>
          <span>24-Hour Innovation Hackathon</span>
        </div>
      </div>
    </footer>
  );
}

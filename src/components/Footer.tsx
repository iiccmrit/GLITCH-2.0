import React from "react";
import { MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { EVENT_CONFIG } from "@/config/event";

/**
 * Matches dsudevhack3.tech's rounded-top matte dark charcoal Footer:
 * - Thick orange top border strip
 * - 3 columns: Left brand/contact, Center grayscale embedded Google Map of CMRIT,
 *   Right venue address & cream pill social CTA.
 */
export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-cream pt-6 px-2 sm:px-4"
    >
      <div className="bg-charcoal rounded-t-[36px] sm:rounded-t-[48px] border-t-[8px] border-x-[8px] border-orange px-6 sm:px-10 lg:px-14 pt-14 pb-10 text-cream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="font-display text-4xl sm:text-5xl text-white leading-none">
                GLITCH 2.0
              </div>
              <div
                className="mt-2 text-xs font-bold text-yellow-bright tracking-[0.16em]"
                style={{ fontFamily: "var(--font-pixel), monospace" }}
              >
                {EVENT_CONFIG.subtitlePixel}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase text-orange">
                CONTACT
              </h3>
              <p className="mt-1.5 text-sm text-cream/80 leading-relaxed">
                Official email &amp; student coordinator numbers announcing soon
                with registrations.
              </p>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase text-orange">
                ORGANIZERS
              </h3>
              <p className="mt-1.5 text-sm text-cream/85 leading-relaxed">
                {EVENT_CONFIG.organizer.name} ({EVENT_CONFIG.organizer.shortName})
                <br />
                {EVENT_CONFIG.organizer.institution}
              </p>
              <a
                href={EVENT_CONFIG.organizer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-yellow-bright underline underline-offset-4 hover:text-orange transition-colors"
              >
                {EVENT_CONFIG.organizer.handle}
              </a>
            </div>
          </div>

          {/* CENTER COLUMN: Grayscale Embedded Google Map */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border-2 border-orange bg-black h-[220px] sm:h-[240px]">
              <iframe
                title="CMR Institute of Technology Hyderabad Map"
                src={EVENT_CONFIG.organizer.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale contrast-110"
              />
            </div>
            <p className="mt-3 text-center text-xs text-cream/65 leading-relaxed">
              Organised by {EVENT_CONFIG.organizer.institution} (UGC Autonomous)
              <br />
              Institute Innovation Council · Hyderabad
            </p>
          </div>

          {/* RIGHT COLUMN: Venue & Join Us */}
          <div className="lg:col-span-4 lg:text-right space-y-6">
            <div>
              <h3 className="font-display text-xl uppercase text-orange">
                HACKATHON VENUE
              </h3>
              <address className="not-italic mt-2 space-y-1 text-sm text-white/90">
                {EVENT_CONFIG.organizer.addressLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </address>
              <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-yellow-bright">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Planned: January 2027</span>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl uppercase text-orange mb-3">
                JOIN US
              </h3>
              <a
                href={EVENT_CONFIG.organizer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream text-ink font-mono text-xs font-bold uppercase tracking-[0.16em] border-2 border-orange hover:bg-orange hover:text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{EVENT_CONFIG.organizer.handle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/55 font-mono">
          <span>© 2026–2027 GLITCH 2.0 · IIC CMRIT Hyderabad</span>
          <span>24-Hour Innovation Hackathon</span>
        </div>
      </div>
    </footer>
  );
}

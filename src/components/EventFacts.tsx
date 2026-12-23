import React from "react";
import { Calendar, MapPin, Layers, CircleDot } from "lucide-react";
import { EVENT_CONFIG, UNCONFIRMED_LABEL } from "@/config/event";

export default function EventFacts() {
  const hasRegistration = Boolean(EVENT_CONFIG.participation.registrationUrl);

  const facts = [
    {
      label: "Date",
      value: EVENT_CONFIG.dates.displayLabel || UNCONFIRMED_LABEL,
      icon: Calendar,
      confirmed: Boolean(EVENT_CONFIG.dates.displayLabel),
    },
    {
      label: "Venue",
      value: EVENT_CONFIG.venue.name || UNCONFIRMED_LABEL,
      icon: MapPin,
      confirmed: Boolean(EVENT_CONFIG.venue.name),
    },
    {
      label: "Edition",
      value: EVENT_CONFIG.edition,
      icon: Layers,
      confirmed: true,
    },
    {
      label: "Registration",
      value: hasRegistration ? "Open" : UNCONFIRMED_LABEL,
      icon: CircleDot,
      confirmed: hasRegistration,
    },
  ];

  return (
    <section
      aria-label="Key event facts"
      className="relative bg-paper pb-14 sm:pb-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <dl className="rounded-[24px] border border-rule bg-chalk grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-rule overflow-hidden sketch-card">
          {facts.map((fact, idx) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className={`p-6 sm:p-7 flex items-start gap-4 ${
                  idx % 2 === 1 ? "sm:border-l sm:border-rule" : ""
                } ${idx >= 2 ? "sm:border-t sm:border-rule lg:border-t-0" : ""} ${
                  idx >= 1 ? "lg:border-l lg:border-rule" : ""
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                    fact.confirmed
                      ? "border-violet-accent/30 bg-violet-accent/8 text-violet-accent"
                      : "border-rule bg-stone/70 text-ink-muted"
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="w-4 h-4 stroke-[1.9]" />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd
                    className={`mt-1 font-display font-bold text-base sm:text-[17px] leading-snug ${
                      fact.confirmed ? "text-ink" : "text-ink-soft"
                    }`}
                  >
                    {fact.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

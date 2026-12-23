"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function RegistrationBanner() {
  const { participation, dates, organizer } = EVENT_CONFIG;
  const hasUrl = Boolean(participation.registrationUrl);

  return (
    <section
      id="register"
      className="relative bg-void px-3 sm:px-6 pt-10 sm:pt-14 pb-4"
      aria-labelledby="register-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: easeOutExpo }}
        className="plate-rim relative max-w-7xl mx-auto rounded-[28px] sm:rounded-[36px] border border-line-strong bg-gradient-to-br from-elevated via-surface to-canvas overflow-hidden px-6 sm:px-10 lg:px-14 py-12 sm:py-16"
      >
        <div
          className="absolute inset-0 bg-glitch-grid-fine opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-signal/12 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line-strong bg-canvas/80 font-mono text-[10px] uppercase tracking-[0.2em] text-signal mb-4">
              <Clock className="w-3 h-3" aria-hidden="true" />
              <span>
                Registrations · {hasUrl ? "Open" : participation.registrationStatusLabel}
              </span>
            </div>

            <h2
              id="register-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ink uppercase leading-[0.98]"
            >
              Ready for the second edition?
            </h2>

            <p className="mt-4 text-muted text-sm sm:text-base leading-relaxed font-sans max-w-xl">
              {hasUrl
                ? `Official registration for ${EVENT_CONFIG.name} is now open.`
                : `The official registration portal, deadline, and fee details for ${EVENT_CONFIG.name} (${organizer.shortName}) will be announced soon and linked directly here.`}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            {hasUrl && participation.registrationUrl ? (
              <a
                href={participation.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-all"
              >
                <span>Register Now</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <div
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl border border-line-strong bg-canvas/90 text-ink font-mono text-xs font-medium uppercase tracking-[0.16em]"
                role="status"
              >
                <span className="w-2 h-2 rounded-full bg-prism" aria-hidden="true" />
                <span>Registration Link Announcing Soon</span>
              </div>
            )}

            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              Deadline: {dates.registrationDeadlineLabel || "Announcing Soon"}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

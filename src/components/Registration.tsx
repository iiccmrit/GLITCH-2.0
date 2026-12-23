"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EVENT_CONFIG, UNCONFIRMED_LABEL } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";
import { NextChapterScene } from "@/components/illustrations/StickFigures";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Registration() {
  const { participation, dates, organizer } = EVENT_CONFIG;
  const hasUrl = Boolean(participation.registrationUrl);

  return (
    <section
      id="registration"
      className="relative bg-paper px-3 sm:px-6 py-10 sm:py-14"
    >
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] bg-carbon bg-dark-dots border border-slate-line overflow-hidden px-6 sm:px-10 lg:px-14 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.32, ease }}
          >
            <ChapterHeading
              tone="dark"
              chapter="09"
              label="Next Chapter"
              title={
                hasUrl ? (
                  <>
                    Ready to break the{" "}
                    <span className="text-cyan-bright">default</span>?
                  </>
                ) : (
                  <>
                    Registrations are{" "}
                    <span className="text-cyan-bright">{UNCONFIRMED_LABEL}</span>.
                  </>
                )
              }
              description={
                hasUrl
                  ? `Official registration for ${EVENT_CONFIG.name} (${organizer.shortName}) is now open.`
                  : `No registration form or external link is live yet. Once the ${organizer.name} (${organizer.shortName}) confirms dates, eligibility, and the official portal, the real link will appear right here.`
              }
            />

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {hasUrl && participation.registrationUrl ? (
                <a
                  href={participation.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-on-dark hover:bg-violet-bright text-carbon text-sm font-semibold transition-colors"
                >
                  <span>Register Now</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <div
                  role="status"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-slate-line bg-graphite text-on-dark font-mono text-xs uppercase tracking-[0.14em]"
                >
                  <span
                    className="w-2 h-2 rounded-full bg-violet-bright"
                    aria-hidden="true"
                  />
                  <span>Registration · {UNCONFIRMED_LABEL}</span>
                </div>
              )}

              <a
                href="#faq"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-slate-line bg-transparent hover:border-on-dark-muted text-on-dark text-sm font-semibold transition-colors"
              >
                <span>Read FAQ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-on-dark-muted">
              Deadline: {dates.registrationDeadlineLabel || UNCONFIRMED_LABEL}
            </p>
          </motion.div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[360px] rounded-[24px] border border-slate-line bg-graphite p-5 sketch-card-dark">
              <div className="flex items-center justify-between mb-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-on-dark-muted">
                <span>Ch. 06</span>
                <span className="text-cyan-bright">Next chapter</span>
              </div>
              <NextChapterScene tone="dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

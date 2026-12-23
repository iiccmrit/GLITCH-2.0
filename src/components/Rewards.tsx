"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { EVENT_CONFIG, UNCONFIRMED_LABEL } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";
import { PresentUnveilScene } from "@/components/illustrations/StickFigures";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Rewards() {
  const { prizePool } = EVENT_CONFIG;

  return (
    <section
      id="prizes"
      className="relative bg-paper px-3 sm:px-6 py-10 sm:py-14"
    >
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] bg-carbon bg-dark-dots border border-slate-line overflow-hidden px-6 sm:px-10 lg:px-14 py-16 sm:py-22 lg:py-24">
        {prizePool.revealed && prizePool.amountLabel ? (
          <div className="text-center max-w-3xl mx-auto">
            <ChapterHeading
              tone="dark"
              align="center"
              chapter="06"
              label="Prizes & Rewards"
              title="Confirmed awards"
              description={prizePool.summary}
            />
            <div className="mt-8 inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-violet-bright/40 bg-graphite">
              <Trophy className="w-6 h-6 text-violet-bright" aria-hidden="true" />
              <span className="font-display font-extrabold text-3xl sm:text-5xl text-on-dark">
                {prizePool.amountLabel}
              </span>
            </div>
            {prizePool.categories.length > 0 && (
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {prizePool.categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-slate-line bg-graphite p-6"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-on-dark-muted">
                      {cat.rank}
                    </div>
                    <div className="mt-2 font-display font-bold text-2xl text-on-dark">
                      {cat.amountLabel}
                    </div>
                    <div className="mt-1 text-sm text-on-dark-muted">
                      {cat.title}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Single polished dark status panel with mystery-pedestal illustration */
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
                chapter="06"
                label="Prizes & Rewards"
                title={
                  <>
                    Awards are{" "}
                    <span className="text-violet-bright">{UNCONFIRMED_LABEL}</span>.
                  </>
                }
                description={prizePool.summary}
              />

              <div className="mt-7 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-line bg-graphite font-mono text-[11px] uppercase tracking-[0.14em] text-on-dark">
                <span className="w-2 h-2 rounded-full bg-cyan-bright" aria-hidden="true" />
                <span>Status · {UNCONFIRMED_LABEL}</span>
              </div>
            </motion.div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[360px] rounded-[24px] border border-slate-line bg-graphite p-5 sketch-card-dark">
                <div className="flex items-center justify-between mb-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-on-dark-muted">
                  <span>Ch. 04</span>
                  <span className="text-violet-bright">Reveal</span>
                </div>
                <PresentUnveilScene tone="dark" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, Sparkles, Presentation } from "lucide-react";
import { EXPERIENCE_PILLARS } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";
import { BuildPrototypeScene } from "@/components/illustrations/StickFigures";

const icons = [Compass, Layers, Sparkles, Presentation];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-paper px-3 sm:px-6 py-8 sm:py-12"
    >
      {/* Dramatic dark editorial chapter band for clear light ↔ dark rhythm */}
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[40px] bg-carbon bg-dark-dots border border-slate-line overflow-hidden px-6 sm:px-10 lg:px-14 py-16 sm:py-22 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Header + Build Stick-Figure Scene */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <ChapterHeading
              tone="dark"
              chapter="03"
              label="Event Experience"
              title={
                <>
                  Turning rough ideas into{" "}
                  <span className="text-cyan-bright">working</span> demos.
                </>
              }
              description="The spirit of GLITCH 2.0 is hands-on exploration. Specific schedule blocks, mentorship details, and event logistics are Announcing Soon."
            />

            <div className="mt-8 rounded-[22px] border border-slate-line bg-graphite p-5 max-w-[380px]">
              <div className="flex items-center justify-between mb-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-on-dark-muted">
                <span>Ch. 03</span>
                <span className="text-cyan-bright">Build</span>
              </div>
              <BuildPrototypeScene tone="dark" />
            </div>
          </div>

          {/* Four Scannable Experience Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {EXPERIENCE_PILLARS.map((pillar, idx) => {
              const Icon = icons[idx % icons.length];
              const isCyan = pillar.accent === "cyan";

              return (
                <motion.article
                  key={pillar.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease }}
                  className="rounded-[22px] border border-slate-line bg-graphite hover:border-slate-line/90 p-6 sm:p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-on-dark-muted">
                        {pillar.number} · {pillar.tag}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                          isCyan
                            ? "border-cyan-bright/30 bg-cyan-bright/10 text-cyan-bright"
                            : "border-violet-bright/30 bg-violet-bright/10 text-violet-bright"
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4 stroke-[1.9]" />
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-on-dark tracking-[-0.02em]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-on-dark-muted text-[15px] leading-[1.65]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

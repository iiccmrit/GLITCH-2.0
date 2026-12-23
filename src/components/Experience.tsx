"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FlaskConical,
  Cpu,
  Users,
  Compass,
  Network,
  Layers,
} from "lucide-react";
import { EXPERIENCE_PILLARS } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const pillarIcons = [
  FlaskConical,
  Cpu,
  Users,
  Compass,
  Network,
  Layers,
];

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-canvas py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <motion.div
            className="lg:col-span-5 lg:sticky lg:top-28"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <SectionHeader
              index="02"
              eyebrow="Event Experience"
              title={
                <>
                  More than code on a{" "}
                  <span className="text-prism-soft">clock.</span>
                </>
              }
              description="An environment shaped around experimentation, honest engineering, and collaboration under the Institute Innovation Council."
            />

            <div className="mt-8 pt-6 border-t border-line max-w-sm">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim leading-relaxed">
                Confirmed event logistics, schedule format, and any participant
                resources will be published once officially finalized.
              </p>
            </div>
          </motion.div>

          {/* Asymmetric Architectural Experience Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {EXPERIENCE_PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              const isWide = idx === 0 || idx === 5;
              const isPrismAccent = idx % 2 === 1;

              return (
                <motion.article
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: easeOutExpo,
                  }}
                  className={`group relative rounded-2xl border border-line bg-surface hover:bg-elevated/90 hover:border-line-strong p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                    isWide ? "sm:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-dim group-hover:text-ink transition-colors">
                        {pillar.code}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-xl border border-line bg-canvas flex items-center justify-center transition-colors ${
                          isPrismAccent
                            ? "text-prism-soft group-hover:border-prism/50"
                            : "text-signal group-hover:border-signal/50"
                        }`}
                      >
                        <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-ink tracking-[-0.02em] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-muted text-sm sm:text-[15px] leading-relaxed font-sans max-w-xl">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-line/80 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-dim">{pillar.tag}</span>
                    <span
                      className={`h-px w-6 transition-all duration-300 group-hover:w-12 ${
                        isPrismAccent ? "bg-prism" : "bg-signal"
                      }`}
                      aria-hidden="true"
                    />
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

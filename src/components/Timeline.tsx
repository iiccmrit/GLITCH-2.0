"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { TIMELINE_MILESTONES } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Timeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="timeline"
      className="relative bg-stone py-18 sm:py-24 lg:py-28 border-y border-rule"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <ChapterHeading
              chapter="05"
              label="Timeline"
              title={
                <>
                  How the story{" "}
                  <span className="text-violet-accent">unfolds</span>.
                </>
              }
              description="One clear sequence from opening registrations to final outcomes. Unconfirmed dates remain marked consistently as Announcing Soon."
            />
          </div>

          {/* Single Clear Vertical Timeline with Scroll-Drawn Progress Line */}
          <div ref={trackRef} className="lg:col-span-7 relative pl-9 sm:pl-11">
            {/* Static background guide rule */}
            <div
              className="absolute left-[13px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-rule-strong/70 rounded-full"
              aria-hidden="true"
            />
            {/* Scroll-linked progress stroke */}
            <motion.div
              className="absolute left-[13px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-violet-accent to-cyan-accent origin-top rounded-full"
              style={{ scaleY: lineScaleY }}
              aria-hidden="true"
            />

            <ol className="flex flex-col gap-5">
              {TIMELINE_MILESTONES.map((milestone, idx) => (
                <motion.li
                  key={milestone.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.03, ease }}
                  className={`relative rounded-[20px] border p-5 sm:p-6 transition-colors ${
                    milestone.isPrimary
                      ? "bg-chalk border-violet-accent/55 sketch-card"
                      : "bg-chalk/90 border-rule"
                  }`}
                >
                  {/* Numbered node marker */}
                  <span
                    className={`absolute -left-[36px] sm:-left-[44px] top-5 w-7 h-7 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-semibold bg-chalk ${
                      milestone.isPrimary
                        ? "border-violet-accent text-violet-accent"
                        : idx % 2 === 1
                        ? "border-cyan-accent text-cyan-accent"
                        : "border-ink text-ink"
                    }`}
                    aria-hidden="true"
                  >
                    {milestone.number}
                  </span>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted truncate">
                      {milestone.chapter}
                      {milestone.isPrimary ? (
                        <span className="hidden sm:inline"> · Main event</span>
                      ) : null}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-rule bg-paper font-mono text-[10.5px] text-ink-soft whitespace-nowrap shrink-0">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-cyan-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{milestone.dateLabel}</span>
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-ink tracking-[-0.02em]">
                    {milestone.title}
                  </h3>
                  <p className="mt-1.5 text-ink-soft text-[15px] leading-[1.6]">
                    {milestone.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

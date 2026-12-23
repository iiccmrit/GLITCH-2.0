"use client";

import React from "react";
import { motion } from "framer-motion";
import { ABOUT_PRINCIPLES, EVENT_CONFIG } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";
import { ExploreIdeaScene } from "@/components/illustrations/StickFigures";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-paper py-16 sm:py-24 lg:py-28 border-t border-rule/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Copy */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.32, ease }}
          >
            <ChapterHeading
              chapter="02"
              label="About"
              title={
                <>
                  Built to question{" "}
                  <span className="text-violet-accent">ordinary</span> answers.
                </>
              }
              description={`Organized by the ${EVENT_CONFIG.organizer.name} (${EVENT_CONFIG.organizer.shortName}), ${EVENT_CONFIG.name} is the second edition of an innovation hackathon centered on one simple idea: progress starts when you look past the default.`}
            />

            <p className="mt-4 text-ink-soft text-base sm:text-[17px] leading-[1.68] max-w-[58ch]">
              It brings curious thinkers together around experimentation, rough
              sketches, and working prototypes — welcoming participants who want
              to explore fresh angles on real problems without pretending every
              answer is obvious from the start.
            </p>
          </motion.div>

          {/* Recurring Guide Character — Explore */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] border border-rule bg-chalk p-5 sm:p-6 sketch-card max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
              <div className="flex items-center justify-between mb-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
                <span>Ch. 02</span>
                <span className="text-violet-accent">Explore</span>
              </div>
              <ExploreIdeaScene tone="light" />
            </div>
          </div>
        </div>

        {/* Three Clean Editorial Principles */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-rule grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {ABOUT_PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease }}
            >
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-cyan-accent">
                {item.number}
              </span>
              <h3 className="mt-2 font-display font-bold text-2xl text-ink tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-ink-soft text-[15.5px] leading-[1.65]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

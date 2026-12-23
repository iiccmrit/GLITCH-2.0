"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Coffee, Rocket, Trophy } from "lucide-react";
import { RUNBOOK_STEPS } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";

const PLAYBOOK_SLIDES = [
  {
    id: "prep",
    tag: "PHASE 01",
    title: "Form Squad & Ideate",
    desc: "Pick one of the proposed tracks, outline your prototype, and prepare for January 2027 shortlisting.",
    bg: "bg-[#144272]",
    accent: "text-yellow-bright",
    Icon: Rocket,
  },
  {
    id: "day1",
    tag: "PHASE 02",
    title: "Check-In & Kickoff",
    desc: "Arrive at CMRIT Campus, get your team desk set up, and lock your sprint backlog as the 24-hour clock starts.",
    bg: "bg-orange",
    accent: "text-ink",
    Icon: Clock,
  },
  {
    id: "night",
    tag: "PHASE 03",
    title: "Hack Till Dawn",
    desc: "Midnight mentoring, debugging breakthroughs, coffee runs, and shipping your core working features overnight.",
    bg: "bg-ink",
    accent: "text-yellow-bright",
    Icon: Coffee,
  },
  {
    id: "demo",
    tag: "PHASE 04",
    title: "Morning Demos & Awards",
    desc: "Freeze code, pitch live to the jury, and celebrate the builders who broke the default.",
    bg: "bg-pink",
    accent: "text-ink",
    Icon: Trophy,
  },
];

/**
 * Matches dsudevhack3.tech's Runbook section:
 * - Left: rounded orange-bordered showcase card with hard black offset shadow
 * - Right: rounded REGISTRATION PROCESS container with vertical numbered rail (01 → 08)
 *   where the active step dynamically tracks vertical scroll (IntersectionObserver scroll-spy).
 */
export default function RunbookSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const idx = Number(visible[0].target.getAttribute("data-step-idx"));
          if (!Number.isNaN(idx)) setActiveStep(idx);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: 0.2,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentSlide = PLAYBOOK_SLIDES[slideIdx];
  const SlideIcon = currentSlide.Icon;

  return (
    <section
      id="runbook"
      className="relative bg-cream py-20 sm:py-28 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="RUNBOOK"
          barColor="orange"
          textColor="black"
          subtitle="How the 24-hour Hack Till Dawn sprint flows from registration to morning demos."
          subtitleClassName="text-ink/75"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Sticky Orange-Bordered Interactive Playbook Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[26px] border-[4px] border-orange bg-ink overflow-hidden brutal-shadow">
              <div
                className={`${currentSlide.bg} p-7 sm:p-8 min-h-[300px] flex flex-col justify-between transition-colors duration-300`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-white/90 text-ink border-2 border-ink`}
                  >
                    {currentSlide.tag}
                  </span>
                  <span
                    className="text-xs font-bold text-white/90 tracking-[0.14em]"
                    style={{ fontFamily: "var(--font-pixel), monospace" }}
                  >
                    24 HRS
                  </span>
                </div>

                <div className="my-6">
                  <SlideIcon
                    className={`w-14 h-14 ${currentSlide.accent} mb-4`}
                    strokeWidth={2.2}
                  />
                  <h3
                    className={`font-display text-3xl leading-tight ${
                      currentSlide.bg === "bg-ink" || currentSlide.bg === "bg-[#144272]"
                        ? "text-white"
                        : "text-ink"
                    }`}
                  >
                    {currentSlide.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed font-medium ${
                      currentSlide.bg === "bg-ink" || currentSlide.bg === "bg-[#144272]"
                        ? "text-white/85"
                        : "text-ink/85"
                    }`}
                  >
                    {currentSlide.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {PLAYBOOK_SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      className={`h-2.5 rounded-full border border-ink transition-all cursor-pointer ${
                        i === slideIdx
                          ? "w-8 bg-yellow-bright"
                          : "w-2.5 bg-white/60 hover:bg-white"
                      }`}
                      aria-label={`View playbook phase ${i + 1}: ${s.title}`}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-ink px-6 py-4 flex items-center justify-between text-cream border-t-2 border-orange">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  GLITCH 2.0 Playbook
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev + 1) % PLAYBOOK_SLIDES.length)
                  }
                  className="px-3 py-1 rounded-full bg-orange text-ink font-mono text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-yellow-bright transition-colors cursor-pointer"
                >
                  Next Phase →
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Rounded REGISTRATION PROCESS Vertical Stepper Rail with Scroll-Spy */}
          <div className="lg:col-span-7">
            <div className="rounded-[26px] border-[3px] border-ink bg-cream-light brutal-shadow overflow-hidden">
              <div className="bg-white border-b-[3px] border-ink px-6 py-4">
                <h3 className="font-display text-2xl sm:text-3xl uppercase text-orange tracking-wide">
                  REGISTRATION PROCESS
                </h3>
              </div>

              <div className="relative p-5 sm:p-7 space-y-4">
                {/* Vertical Connecting Rail */}
                <div
                  className="hidden sm:block absolute left-[43px] top-10 bottom-10 w-[3px] bg-ink/15"
                  aria-hidden="true"
                />

                {RUNBOOK_STEPS.map((step, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <motion.div
                      key={step.number}
                      ref={(el) => {
                        stepRefs.current[idx] = el;
                      }}
                      data-step-idx={idx}
                      onClick={() => setActiveStep(idx)}
                      animate={{
                        scale: isActive ? 1.015 : 1,
                      }}
                      transition={{ duration: 0.25 }}
                      className={`relative z-10 flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        isActive
                          ? "bg-white border-ink brutal-shadow-sm"
                          : "bg-cream/60 border-ink/15 hover:border-ink/40"
                      }`}
                    >
                      <span
                        className={`shrink-0 w-9 h-9 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-orange border-ink text-white"
                            : "bg-cream border-ink/30 text-ink/60"
                        }`}
                      >
                        {step.number}
                      </span>

                      <div className="min-w-0">
                        <h4
                          className={`font-sans font-extrabold text-base leading-snug ${
                            isActive ? "text-ink" : "text-ink/75"
                          }`}
                        >
                          {step.title}
                        </h4>
                        <p
                          className={`mt-1 text-sm leading-relaxed ${
                            isActive ? "text-ink/85" : "text-ink/60"
                          }`}
                        >
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

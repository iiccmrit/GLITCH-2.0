"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Coffee, Rocket, Trophy } from "lucide-react";
import { RUNBOOK_STEPS } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";
import Starfield from "@/components/ui/Starfield";

const PLAYBOOK_SLIDES = [
  {
    id: "round1",
    tag: "ROUND 01 · FREE",
    title: "Idea Submission",
    desc: "Bring your idea. Present your innovation. Get shortlisted for the finals. Team size: 2–4 members (form two separate teams for larger groups).",
    bg: "bg-deep-purple",
    accent: "text-citrus-green",
    isDark: true,
    Icon: Rocket,
  },
  {
    id: "eval",
    tag: "PPT TEMPLATE",
    title: "Review & Shortlisting",
    desc: "Bring your own idea using our official PPT template (contact us if you need a problem statement from our side). Registration alone does not guarantee final-round entry.",
    bg: "bg-citrus-green",
    accent: "text-ink",
    isDark: false,
    Icon: Clock,
  },
  {
    id: "round2",
    tag: "ROUND 02 · ₹550",
    title: "₹550 Per Participant",
    desc: "Shortlisted participants confirm participation and pay ₹550 per individual participant (not per team) for the offline 24-hour finals at CMRIT Hyderabad.",
    bg: "bg-ink",
    accent: "text-citrus-green",
    isDark: true,
    Icon: Coffee,
  },
  {
    id: "finals",
    tag: "19–20 FEB 2027",
    title: "The Final 24 Hours",
    desc: "Earn your place. Build your solution. Hack Till Dawn. Out-of-state accommodation available — price announcement coming soon.",
    bg: "bg-tangerine",
    accent: "text-ink",
    isDark: false,
    Icon: Trophy,
  },
];

/**
 * Citrus Club Runbook section preserving sticky playbook card + scroll-spy vertical rail.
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
      className="relative bg-lime-ivory py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-x-clip"
    >
      <Starfield density="light" className="z-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          title="RUNBOOK"
          barColor="purple"
          textColor="ink"
          subtitle="From free Round 01 PPT submission to the offline 24-hour final round at CMRIT Hyderabad."
          subtitleClassName="text-ink/80"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Sticky Interactive Playbook Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[26px] border-[4px] border-ink bg-ink overflow-hidden brutal-shadow-purple">
              <div
                className={`${currentSlide.bg} p-7 sm:p-8 min-h-[300px] flex flex-col justify-between transition-colors duration-300`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-soft-white text-ink border-2 border-ink">
                    {currentSlide.tag}
                  </span>
                  <span
                    className={`text-xs font-bold tracking-[0.14em] ${
                      currentSlide.isDark ? "text-lime-ivory" : "text-ink"
                    }`}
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
                      currentSlide.isDark ? "text-soft-white" : "text-ink"
                    }`}
                  >
                    {currentSlide.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed font-medium ${
                      currentSlide.isDark ? "text-lime-ivory/90" : "text-ink/90"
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
                          ? "w-8 bg-citrus-green"
                          : "w-2.5 bg-soft-white/75 hover:bg-soft-white"
                      }`}
                      aria-label={`View playbook phase ${i + 1}: ${s.title}`}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-ink px-6 py-4 flex items-center justify-between text-lime-ivory border-t-2 border-ink">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  GLITCH 2.0 Playbook
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev + 1) % PLAYBOOK_SLIDES.length)
                  }
                  className="px-3.5 py-1.5 rounded-full bg-citrus-green text-ink border border-ink font-mono text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-tangerine transition-colors cursor-pointer"
                >
                  Next Phase →
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Rounded REGISTRATION PROCESS Vertical Stepper Rail */}
          <div className="lg:col-span-7">
            <div className="rounded-[26px] border-[3px] border-ink bg-soft-white brutal-shadow overflow-hidden">
              <div className="bg-lime-ivory border-b-[3px] border-ink px-6 py-4">
                <h3 className="font-display text-2xl sm:text-3xl uppercase text-deep-purple tracking-wide">
                  REGISTRATION PROCESS
                </h3>
              </div>

              <div className="relative p-5 sm:p-7 space-y-4">
                {/* Vertical Connecting Rail */}
                <div
                  className="hidden sm:block absolute left-[43px] top-10 bottom-10 w-[3px] bg-muted-purple/60"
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
                          ? "bg-lime-ivory border-ink brutal-shadow-sm"
                          : "bg-soft-white border-ink/15 hover:border-deep-purple/60"
                      }`}
                    >
                      <span
                        className={`shrink-0 w-9 h-9 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-deep-purple border-ink text-soft-white"
                            : "bg-lime-ivory border-ink/30 text-ink/70"
                        }`}
                      >
                        {step.number}
                      </span>

                      <div className="min-w-0">
                        <h4
                          className={`font-sans font-extrabold text-base leading-snug ${
                            isActive ? "text-ink" : "text-ink/80"
                          }`}
                        >
                          {step.title}
                        </h4>
                        <p
                          className={`mt-1 text-sm leading-relaxed ${
                            isActive ? "text-ink/85" : "text-ink/65"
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

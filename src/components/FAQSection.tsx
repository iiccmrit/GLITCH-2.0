"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Minus } from "lucide-react";
import { EVENT_CONFIG, FAQ_ITEMS } from "@/config/event";
import SectionHeading from "@/components/ui/SectionHeading";
import Starfield from "@/components/ui/Starfield";

/**
 * Citrus Club FAQ accordion preserving layout, accessibility, and default expanded item.
 */
export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-lime-ivory py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <Starfield density="light" className="z-0" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeading
          title="FAQ"
          barColor="ink"
          textColor="ink"
          subtitle="Registrations open in the first week of January 2027 · Final Round — date reveal coming soon."
          subtitleClassName="text-ink/80"
        />

        <div className="mt-14 divide-y-2 divide-ink/15 border-y-2 border-ink/20">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.number} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs sm:text-sm font-bold text-deep-purple shrink-0">
                      {item.number}
                    </span>
                    <span className="font-sans font-extrabold text-base sm:text-lg uppercase tracking-wide text-ink group-hover:text-deep-purple transition-colors">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 w-9 h-9 rounded-full border-2 border-ink flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-deep-purple text-soft-white"
                        : "bg-soft-white text-ink group-hover:bg-citrus-green group-hover:text-ink"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 ml-8 sm:ml-10 rounded-2xl bg-soft-white border-2 border-ink/20 brutal-shadow-sm p-4 sm:p-5 text-sm sm:text-base text-ink/85 leading-relaxed font-medium">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Out-of-State Accommodation Information */}
        <div className="mt-12 rounded-3xl bg-soft-white border-[3px] border-ink brutal-shadow-purple p-6 sm:p-8 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-citrus-green border-[1.5px] border-ink font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
            {EVENT_CONFIG.accommodation.badge}
          </span>
          <h3 className="mt-4 font-display text-xl sm:text-2xl uppercase text-ink leading-snug">
            {EVENT_CONFIG.accommodation.headline}
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-ink/85 font-medium max-w-2xl mx-auto leading-relaxed">
            {EVENT_CONFIG.accommodation.body}
          </p>
          <p className="mt-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-deep-purple">
            {EVENT_CONFIG.accommodation.subnote}
          </p>
        </div>
      </div>
    </section>
  );
}

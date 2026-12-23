"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/config/event";
import ChapterHeading from "@/components/ui/ChapterHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-paper py-18 sm:py-24 lg:py-28"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <ChapterHeading
          align="center"
          chapter="10"
          label="FAQ"
          title={
            <>
              Clear <span className="text-violet-accent">answers</span>, zero
              guesswork.
            </>
          }
          description="Every answer below reflects confirmed information only."
          className="mb-12 sm:mb-14"
        />

        <div className="border-t border-rule-strong/70">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.number}
                className="border-b border-rule-strong/70"
              >
                <button
                  type="button"
                  id={`faq-btn-${item.number}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.number}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer rounded-md"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs text-ink-muted shrink-0">
                      {item.number}
                    </span>
                    <span className="font-display font-bold text-lg sm:text-xl text-ink group-hover:text-violet-accent transition-colors leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-ink border-ink text-on-dark"
                        : "bg-chalk border-rule-strong text-ink-soft group-hover:border-ink"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.number}`}
                      role="region"
                      aria-labelledby={`faq-btn-${item.number}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.25, ease },
                          opacity: { duration: 0.18, delay: 0.04 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.2, ease },
                          opacity: { duration: 0.12 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-0 sm:pl-9">
                        <div className="rounded-2xl border border-rule bg-chalk px-5 py-4 text-[15.5px] text-ink-soft leading-[1.65]">
                          {item.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

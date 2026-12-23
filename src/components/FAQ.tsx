"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Mail } from "lucide-react";
import { EVENT_CONFIG, FAQ_ITEMS } from "@/config/event";
import SectionHeader from "@/components/ui/SectionHeader";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { contact } = EVENT_CONFIG;

  const contactHref = contact.generalEmail
    ? `mailto:${contact.generalEmail}?subject=${encodeURIComponent(
        `${EVENT_CONFIG.name} — Question`
      )}`
    : null;

  return (
    <section
      id="faq"
      className="relative bg-canvas py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="08"
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-prism-soft">answered</span>{" "}
              honestly.
            </>
          }
          description="Only confirmed details are published here. Pending logistics stay marked as Announcing Soon until finalized."
          align="center"
          className="mb-14 sm:mb-16"
        />

        <div className="border-t border-line">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.number} className="border-b border-line">
                <button
                  type="button"
                  id={`faq-trigger-${item.number}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${item.number}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group w-full py-6 flex items-center justify-between gap-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-inset rounded-md"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono text-xs font-medium text-dim group-hover:text-signal transition-colors shrink-0">
                      {item.number}
                    </span>
                    <span className="font-display font-semibold text-base sm:text-xl text-ink group-hover:text-signal transition-colors leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-signal border-signal text-void"
                        : "bg-surface border-line-strong text-muted group-hover:border-signal/60 group-hover:text-ink"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-content-${item.number}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.number}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.28, ease: easeOutExpo },
                          opacity: { duration: 0.2, delay: 0.05 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.22, ease: easeOutExpo },
                          opacity: { duration: 0.14 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-0 sm:pl-11 pr-2">
                        <div className="rounded-xl border border-line bg-surface/90 px-5 py-4 text-sm sm:text-[15px] text-muted leading-relaxed font-sans">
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

        {/* Contact Footer Row */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 px-6 py-5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              Need more information?
            </div>
            <p className="mt-1 text-sm text-muted">
              {contactHref
                ? "Reach out directly to the GLITCH 2.0 organizing committee."
                : "Official contact channels for GLITCH 2.0 will be published once confirmed."}
            </p>
          </div>

          {contactHref ? (
            <a
              href={contactHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-line-strong bg-canvas hover:border-signal/60 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors self-start sm:self-center shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-signal" aria-hidden="true" />
              <span>Contact Team</span>
            </a>
          ) : (
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted self-start sm:self-center shrink-0">
              Contact Announcing Soon
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

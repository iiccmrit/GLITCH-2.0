"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import {
  EVENT_CONFIG,
  FOOTER_NAV_LINKS,
  PRIMARY_NAV_LINKS,
} from "@/config/event";
import BrandMark from "@/components/ui/BrandMark";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 80) {
        setActiveId("faq");
        return;
      }

      const probe = y + 160;
      let current = "";
      for (const link of PRIMARY_NAV_LINKS) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el && probe >= el.offsetTop && probe < el.offsetTop + el.offsetHeight) {
          current = id;
          break;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleAnchor = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      e.preventDefault();
      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(href.slice(1));
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 82;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
      setMobileOpen(false);
    },
    []
  );

  const hasRegistrationUrl = Boolean(EVENT_CONFIG.participation.registrationUrl);
  const actionHref = hasRegistrationUrl
    ? EVENT_CONFIG.participation.registrationUrl!
    : "#about";
  const actionLabel = hasRegistrationUrl ? "Register Now" : "Explore Event";

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "bg-paper/95 backdrop-blur-md border-b border-rule shadow-[0_4px_20px_-14px_rgba(22,23,26,0.22)]"
            : "bg-paper/85 backdrop-blur-sm border-b border-rule/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Compact Event Identity */}
          <a
            href="#"
            onClick={(e) => handleAnchor(e, "#")}
            className="inline-flex items-center gap-2.5 shrink-0 rounded-lg group"
            aria-label={`${EVENT_CONFIG.name} home`}
          >
            <BrandMark size="sm" tone="light" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-[15px] tracking-[-0.025em] text-ink leading-none">
                GLITCH <span className="text-violet-accent">2.0</span>
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-muted mt-0.5 leading-none">
                By {EVENT_CONFIG.organizer.shortName}
              </span>
            </div>
          </a>

          {/* Primary Desktop Links */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-2"
            aria-label="Primary navigation"
          >
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleAnchor(e, link.href)}
                  className={`relative px-3 py-1.5 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-ink bg-stone"
                      : "text-ink-soft hover:text-ink hover:bg-stone/60"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Honest Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={actionHref}
              onClick={hasRegistrationUrl ? undefined : (e) => handleAnchor(e, actionHref)}
              target={hasRegistrationUrl ? "_blank" : undefined}
              rel={hasRegistrationUrl ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink hover:bg-violet-accent text-on-dark text-[13px] font-semibold transition-colors whitespace-nowrap"
            >
              <span>{actionLabel}</span>
              {hasRegistrationUrl ? (
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-rule-strong bg-chalk text-ink hover:border-ink transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Compact Accessible Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-30 md:hidden bg-paper border-b border-rule shadow-[0_24px_48px_-16px_rgba(22,23,26,0.22)] max-h-[calc(100vh-4rem)] overflow-y-auto px-5 py-6"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation links">
              {FOOTER_NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleAnchor(e, link.href)}
                  className="py-3 border-b border-rule/70 font-display font-semibold text-lg text-ink hover:text-violet-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="mt-6">
              <a
                href={actionHref}
                onClick={
                  hasRegistrationUrl
                    ? () => setMobileOpen(false)
                    : (e) => handleAnchor(e, actionHref)
                }
                target={hasRegistrationUrl ? "_blank" : undefined}
                rel={hasRegistrationUrl ? "noopener noreferrer" : undefined}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-ink text-on-dark text-sm font-semibold hover:bg-violet-accent transition-colors"
              >
                <span>{actionLabel}</span>
                {hasRegistrationUrl ? (
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                )}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

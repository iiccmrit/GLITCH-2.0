"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { EVENT_CONFIG, NAV_LINKS } from "@/config/event";
import BrandMark from "@/components/ui/BrandMark";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 36);

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 80) {
        setActiveSection("faq");
        return;
      }

      const probe = y + 180;
      let current = "";

      for (const link of NAV_LINKS) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (probe >= top && probe < top + height) {
            current = id;
            break;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToHref = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      e.preventDefault();
      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const target = document.getElementById(href.slice(1));
        if (target) {
          const offset = 96;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
      setMobileMenuOpen(false);
    },
    []
  );

  const registerHref = EVENT_CONFIG.participation.registrationUrl || "#register";
  const isExternalRegister = Boolean(EVENT_CONFIG.participation.registrationUrl);

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 px-3 sm:px-6 ${
          isScrolled ? "top-3" : "top-11"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-300 ${
            isScrolled
              ? "rounded-2xl border border-line-strong/90 bg-canvas/85 backdrop-blur-xl px-4 sm:px-5 py-2.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)]"
              : "rounded-2xl border border-transparent bg-transparent px-1 sm:px-2 py-2"
          }`}
        >
          {/* Brand Lockup */}
          <a
            href="#"
            onClick={(e) => scrollToHref(e, "#")}
            className="flex items-center gap-2.5 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-lg"
            aria-label={`${EVENT_CONFIG.name} — Organized by ${EVENT_CONFIG.organizer.name}`}
          >
            <BrandMark
              size="sm"
              className="group-hover:border-signal/60 transition-colors"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-[15px] tracking-[-0.02em] text-ink leading-none">
                GLITCH <span className="text-signal font-medium">2.0</span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim group-hover:text-muted transition-colors mt-1 leading-none">
                Organized by {EVENT_CONFIG.organizer.shortName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToHref(e, link.href)}
                  className={`relative px-2.5 xl:px-3 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 rounded-lg bg-elevated border border-line-strong -z-10"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={registerHref}
              onClick={isExternalRegister ? undefined : (e) => scrollToHref(e, registerHref)}
              target={isExternalRegister ? "_blank" : undefined}
              rel={isExternalRegister ? "noopener noreferrer" : undefined}
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-all active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Register Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Toggle Pill */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-line-strong bg-surface/95 text-ink font-mono text-[11px] font-medium uppercase tracking-[0.16em] hover:border-signal/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal cursor-pointer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
            {mobileMenuOpen ? (
              <X className="w-3.5 h-3.5 text-signal" />
            ) : (
              <Plus className="w-3.5 h-3.5 text-signal" />
            )}
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Indexed Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 lg:hidden bg-void/98 backdrop-blur-xl flex flex-col justify-between px-6 pt-6 pb-8 overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-6 border-b border-line">
              <div className="flex items-center gap-2.5">
                <BrandMark size="sm" />
                <span className="font-display font-bold text-base text-ink">
                  GLITCH <span className="text-signal">2.0</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-line-strong bg-surface text-ink font-mono text-[11px] uppercase tracking-[0.16em] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                aria-label="Close navigation menu"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5 text-signal" />
              </button>
            </div>

            {/* Oversized Indexed Links */}
            <nav className="flex flex-col py-6" aria-label="Mobile primary navigation">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + idx * 0.03, duration: 0.25 }}
                    onClick={(e) => scrollToHref(e, link.href)}
                    className={`group flex items-baseline gap-4 py-3 border-b border-line/60 transition-colors ${
                      isActive ? "text-signal" : "text-ink hover:text-signal"
                    }`}
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-dim group-hover:text-signal">
                      {link.index}
                    </span>
                    <span className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] uppercase">
                      {link.name}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            {/* Drawer Footer CTA */}
            <div className="pt-4 space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
                {EVENT_CONFIG.edition} · {EVENT_CONFIG.organizer.name}
              </div>
              <a
                href={registerHref}
                onClick={isExternalRegister ? () => setMobileMenuOpen(false) : (e) => scrollToHref(e, registerHref)}
                target={isExternalRegister ? "_blank" : undefined}
                rel={isExternalRegister ? "noopener noreferrer" : undefined}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Register Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

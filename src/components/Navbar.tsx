"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Menu, Plus, X } from "lucide-react";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { EVENT_CONFIG, NAV_ITEMS } from "@/config/event";

/**
 * Citrus Club navigation system preserving the exact layout & morph behavior:
 * 1. Sticky Citrus Green announcement marquee with pinned Ink Black badge & Tangerine dot.
 * 2. Floating Ink Black pill navbar with Deep Purple border/offset shadow & Lime Ivory links.
 * 3. Morphs on scroll into a fixed top-right Soft White `MENU +` neo-brutalist pill.
 * 4. Slide-in right-side Lime Ivory drawer with oversized Caprasimo links + Deep Purple indices.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 140);

      // Keep active nav link synced cleanly with visible section
      const scrollPos = window.scrollY + 180;
      let current = "#hero";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.href.slice(1));
        if (el && el.offsetTop <= scrollPos) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const handleAnchor = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      e.preventDefault();
      if (href === "#hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(href.slice(1));
        if (el) {
          const offset = href === "#timeline" ? 0 : 64;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
      setActiveHref(href);
      setDrawerOpen(false);
    },
    []
  );

  const marqueeLoop = [...EVENT_CONFIG.marqueeItems, ...EVENT_CONFIG.marqueeItems];

  return (
    <>
      {/* Sticky Top Citrus Green Announcement Marquee */}
      <div className="sticky top-0 z-50 w-full h-9 bg-citrus-green border-b-2 border-ink flex items-center overflow-hidden select-none">
        <div className="relative z-10 shrink-0 h-full px-3 sm:px-4 bg-ink text-soft-white flex items-center gap-2 border-r-2 border-ink">
          <span
            className="w-2 h-2 rounded-full bg-tangerine animate-pulse"
            aria-hidden="true"
          />
          <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] whitespace-nowrap">
            LATEST NEWS
          </span>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <div className="animate-marquee items-center">
            {marqueeLoop.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-ink whitespace-nowrap"
              >
                <span className="px-4">{item}</span>
                <span className="text-deep-purple font-black" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Floating Ink Black Pill Navbar */}
      <AnimatePresence>
        {!scrolled && (
          <motion.header
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-12 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none"
          >
            <div className="max-w-6xl mx-auto pointer-events-auto">
              <div className="bg-ink text-lime-ivory rounded-full px-4 sm:px-6 h-14 flex items-center justify-between gap-4 border-2 border-deep-purple shadow-[0_6px_0_#6845a5]">
                {/* Brand Mark */}
                <a
                  href="#hero"
                  onClick={(e) => handleAnchor(e, "#hero")}
                  className="inline-flex items-center gap-2.5 shrink-0 group"
                  aria-label="GLITCH 2.0 home"
                >
                  <span className="w-8 h-8 rounded-lg bg-soft-white text-ink flex items-center justify-center border-2 border-citrus-green font-display text-sm leading-none group-hover:bg-citrus-green transition-colors">
                    G2
                  </span>
                  <span className="font-display text-lg tracking-wide text-lime-ivory leading-none group-hover:text-citrus-green transition-colors">
                    GLITCH
                  </span>
                </a>

                {/* Desktop Nav Links */}
                <nav
                  className="hidden lg:flex items-center gap-1"
                  aria-label="Primary navigation"
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => handleAnchor(e, item.href)}
                        className={`px-3 py-1.5 rounded-full font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                          isActive
                            ? "bg-deep-purple text-soft-white"
                            : "text-lime-ivory hover:text-ink hover:bg-citrus-green"
                        }`}
                      >
                        {item.name}
                      </a>
                    );
                  })}
                </nav>

                {/* Mobile/Tablet Trigger inside Pill */}
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-citrus-green text-ink border-2 border-soft-white hover:bg-tangerine transition-colors cursor-pointer"
                  aria-label="Open navigation menu"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Scrolled Floating Neo-Brutalist MENU + / CLOSE × Toggle */}
      <AnimatePresence>
        {(scrolled || drawerOpen) && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="fixed top-12 right-4 sm:right-6 z-[65] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-soft-white text-ink border-[2.5px] border-ink brutal-shadow-sm hover:bg-deep-purple hover:text-soft-white transition-colors font-mono text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
          >
            <span>{drawerOpen ? "CLOSE" : "MENU"}</span>
            {drawerOpen ? (
              <X className="w-4 h-4 stroke-[2.5]" />
            ) : (
              <Plus className="w-4 h-4 stroke-[2.5]" />
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Right-Side Slide-In Neo-Brutalist Lime Ivory Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[55] bg-ink/55 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-9 right-0 bottom-0 z-[60] w-[88vw] max-w-[440px] bg-lime-ivory border-l-4 border-ink flex flex-col justify-between px-7 sm:px-10 py-14 overflow-y-auto shadow-[-12px_0_0_rgba(104,69,165,0.22)]"
            >
              <nav className="flex flex-col gap-1 mt-4" aria-label="Drawer navigation">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeHref === item.href;
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleAnchor(e, item.href)}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.28 }}
                      className="group flex items-start gap-2 py-2 border-b border-ink/15 hover:pl-2 transition-all"
                    >
                      <span
                        className={`font-display text-3xl sm:text-4xl uppercase transition-colors leading-none ${
                          isActive
                            ? "text-deep-purple"
                            : "text-ink group-hover:text-deep-purple"
                        }`}
                      >
                        {item.name}
                      </span>
                      <sup className="font-mono text-xs font-bold text-deep-purple mt-1 tracking-wider">
                        {item.index}
                      </sup>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="pt-8 mt-8 border-t-2 border-ink/20">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink/65 mb-3">
                  SOCIALS
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={EVENT_CONFIG.organizer.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-white border-2 border-ink text-ink font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm hover:bg-deep-purple hover:text-soft-white transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    <span>{EVENT_CONFIG.organizer.handle}</span>
                  </a>
                  <a
                    href={EVENT_CONFIG.organizer.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-white border-2 border-ink text-ink font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm hover:bg-deep-purple hover:text-soft-white transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LINKEDIN</span>
                  </a>
                  <a
                    href={EVENT_CONFIG.organizer.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-white border-2 border-ink text-ink font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm hover:bg-tangerine hover:text-ink transition-colors"
                  >
                    <YoutubeIcon className="w-3.5 h-3.5" />
                    <span>YOUTUBE</span>
                  </a>
                  <a
                    href={`mailto:${EVENT_CONFIG.contact.generalEmail}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-citrus-green border-2 border-ink text-ink font-mono text-xs font-bold uppercase tracking-wider brutal-shadow-sm hover:bg-deep-purple hover:text-soft-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>EMAIL</span>
                  </a>
                  <a
                    href="#footer"
                    onClick={(e) => handleAnchor(e, "#footer")}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-lime-ivory border-2 border-ink font-mono text-xs font-bold uppercase tracking-wider hover:bg-citrus-green hover:text-ink transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>LOCATION</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

import React from "react";
import SignalTicker from "@/components/ui/SignalTicker";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Tracks from "@/components/Tracks";
import Timeline from "@/components/Timeline";
import Rewards from "@/components/Rewards";
import Sponsors from "@/components/Sponsors";
import Team from "@/components/Team";
import RegistrationBanner from "@/components/RegistrationBanner";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { EVENT_CONFIG } from "@/config/event";

export default function Home() {
  const tickerItems = [
    `${EVENT_CONFIG.name} — ${EVENT_CONFIG.edition}`,
    `Organized by ${EVENT_CONFIG.organizer.name} (${EVENT_CONFIG.organizer.shortName})`,
    EVENT_CONFIG.tagline,
    EVENT_CONFIG.dates.displayLabel
      ? `Dates: ${EVENT_CONFIG.dates.displayLabel}`
      : "Dates & Venue Announcing Soon",
    "Tracks & Registration Details Releasing Soon",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-signal focus:text-void focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <SignalTicker items={tickerItems} />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Tracks />
        <Timeline />
        <Rewards />
        <Sponsors />
        <Team />
        <RegistrationBanner />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}

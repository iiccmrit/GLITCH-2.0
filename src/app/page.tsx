import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EventFacts from "@/components/EventFacts";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Tracks from "@/components/Tracks";
import Timeline from "@/components/Timeline";
import Rewards from "@/components/Rewards";
import Sponsors from "@/components/Sponsors";
import Team from "@/components/Team";
import Registration from "@/components/Registration";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ink focus:text-on-dark focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <EventFacts />
        <About />
        <Experience />
        <Tracks />
        <Timeline />
        <Rewards />
        <Sponsors />
        <Team />
        <Registration />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}

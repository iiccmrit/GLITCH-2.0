import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MemoriesWall from "@/components/MemoriesWall";
import WinnersHighlight from "@/components/WinnersHighlight";
import ThemesSection from "@/components/ThemesSection";
import PrizesSection from "@/components/PrizesSection";
import RailwayTimeline from "@/components/RailwayTimeline";
import SponsorsSection from "@/components/SponsorsSection";
import TeamSection from "@/components/TeamSection";
import RunbookSection from "@/components/RunbookSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-lime-ivory text-ink overflow-x-clip">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-12 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-deep-purple focus:text-soft-white focus:border-2 focus:border-ink focus:text-sm focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main className="flex-1">
        <Hero />
        <MemoriesWall />
        <WinnersHighlight />
        <ThemesSection />
        <PrizesSection />
        <RailwayTimeline />
        <SponsorsSection />
        <TeamSection />
        <RunbookSection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}

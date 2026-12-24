import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Starfield from "@/components/ui/Starfield";

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-lime-ivory text-ink flex items-center justify-center px-6 py-20 overflow-hidden">
      <Starfield density="medium" className="z-0" />
      <div className="relative z-10 max-w-md w-full rounded-[28px] border-[3px] border-ink bg-soft-white p-10 text-center flex flex-col items-center brutal-shadow-purple-lg">
        <div className="inline-block px-3 py-1 rounded-full bg-citrus-green text-ink border-2 border-ink font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-5">
          Platform Not Found
        </div>
        <h1 className="font-display text-7xl text-ink leading-none hero-title-outline heading-3d-hero">
          404
        </h1>
        <p className="mt-5 text-ink/80 text-base leading-relaxed font-medium">
          This route jumped off the GLITCH 2.0 track. Head back to the main page
          for CMRIT IIC updates.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-deep-purple border-2 border-ink text-soft-white font-bold text-sm uppercase tracking-wider hover:bg-citrus-green hover:text-ink transition-colors brutal-shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Main</span>
        </Link>
      </div>
    </main>
  );
}

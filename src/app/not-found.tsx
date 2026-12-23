import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-cream bg-poster-checker text-ink flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full rounded-[28px] border-[3px] border-orange bg-white p-10 text-center brutal-shadow">
        <div className="inline-block px-3 py-1 rounded-full bg-ink text-white font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
          Platform Not Found
        </div>
        <h1 className="font-display text-7xl text-ink leading-none hero-title-outline">
          404
        </h1>
        <p className="mt-5 text-ink/80 text-base leading-relaxed font-medium">
          This route jumped off the GLITCH 2.0 track. Head back to the main page
          for CMRIT IIC updates.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-ink border-2 border-ink text-cream font-bold text-sm uppercase tracking-wider hover:bg-orange hover:border-ink transition-colors brutal-shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Main</span>
        </Link>
      </div>
    </main>
  );
}

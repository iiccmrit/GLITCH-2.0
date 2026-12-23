import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";
import GlitchText from "@/components/ui/GlitchText";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-canvas text-ink flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-glitch-grid opacity-55 pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 max-w-lg w-full rounded-[28px] border border-line-strong bg-surface p-10 text-center plate-rim">
        <div className="flex justify-center mb-6">
          <BrandMark size="lg" />
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-signal mb-3">
          Signal Interrupted
        </div>
        <h1 className="font-display font-bold text-6xl sm:text-7xl tracking-[-0.04em] leading-none text-ink">
          <GlitchText ambient>404</GlitchText>
        </h1>
        <p className="mt-4 text-muted text-sm sm:text-base leading-relaxed">
          This route does not exist on GLITCH 2.0. Return to the main site to
          explore event updates from the Institute Innovation Council.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-signal hover:bg-signal-hover text-void font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}

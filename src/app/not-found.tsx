import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper bg-paper-dots text-ink flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full rounded-[28px] border border-rule bg-chalk p-10 text-center sketch-card">
        <div className="flex justify-center mb-6">
          <BrandMark size="md" tone="light" />
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-accent mb-2">
          Page not found
        </div>
        <h1 className="glitch-title-accent font-display font-extrabold text-6xl sm:text-7xl tracking-[-0.04em] leading-none text-ink">
          404
        </h1>
        <p className="mt-4 text-ink-soft text-base leading-relaxed">
          That route does not exist on GLITCH 2.0. Head back to the main page
          for verified updates from the Institute Innovation Council (IIC).
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink hover:bg-violet-accent text-on-dark text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </div>
    </main>
  );
}

"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";

/**
 * Interactive isometric layered "Glitch Monolith" centerpiece.
 * Pure crisp vector + CSS geometry with subtle pointer-driven spring tilt
 * (zero heavy canvas loops, zero blurry imagery, respects reduced motion).
 */
export default function GlitchMonolith() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const layerShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const layerShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), springConfig);
  const echoShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [14, -14]), springConfig);
  const echoShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full max-w-[460px] lg:max-w-[520px] aspect-square mx-auto flex items-center justify-center perspective-1200 select-none"
      aria-hidden="true"
    >
      {/* Ambient restrained radial illumination */}
      <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_45%_45%,rgba(83,109,255,0.18),rgba(139,92,246,0.08)_48%,transparent_72%)] blur-2xl pointer-events-none" />

      {/* Outer precision drafting ring */}
      <div className="absolute inset-3 sm:inset-5 rounded-[32px] border border-line/80 pointer-events-none">
        <span className="absolute -top-2.5 left-6 px-2 bg-canvas font-mono text-[9.5px] uppercase tracking-[0.22em] text-dim">
          ARTIFACT // G-02
        </span>
        <span className="absolute -bottom-2.5 right-6 px-2 bg-canvas font-mono text-[9.5px] uppercase tracking-[0.22em] text-dim">
          {EVENT_CONFIG.organizer.shortName} · {EVENT_CONFIG.editionCode}
        </span>

        {/* Corner crosshairs */}
        <span className="absolute top-2.5 left-3 font-mono text-[10px] text-line-strong">+</span>
        <span className="absolute top-2.5 right-3 font-mono text-[10px] text-line-strong">+</span>
        <span className="absolute bottom-2.5 left-3 font-mono text-[10px] text-line-strong">+</span>
        <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-line-strong">+</span>
      </div>

      {/* Tilting 3D sculpture */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative w-[78%] h-[78%] preserve-3d flex items-center justify-center"
      >
        {/* Back displaced violet wireframe plane */}
        <motion.div
          style={{ x: echoShiftX, y: echoShiftY }}
          className="absolute inset-[8%] rounded-2xl border border-prism/35 bg-prism/[0.04] -rotate-6"
        />

        {/* Mid electric-blue isometric grid plate */}
        <motion.div
          style={{ x: layerShiftX, y: layerShiftY }}
          className="absolute inset-[4%] rounded-2xl border border-signal/35 bg-glitch-grid-fine rotate-3 opacity-80"
        />

        {/* Core obsidian architectural monolith */}
        <div className="relative w-[84%] h-[84%] rounded-[24px] border border-line-strong bg-gradient-to-br from-elevated via-surface to-void shadow-[0_28px_80px_-20px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between p-5 sm:p-7">
          {/* Top fine accent rim */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-signal/80 to-prism/80 absolute top-0 left-0" />

          {/* Internal subtle isometric linework */}
          <div className="absolute inset-0 bg-glitch-iso opacity-55 pointer-events-none" />

          {/* Top window bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-signal/80" />
              <span className="w-2 h-2 rounded-full bg-prism/80" />
              <span className="w-2 h-2 rounded-full bg-line-strong" />
            </div>
            <span className="font-mono text-[9.5px] tracking-[0.2em] text-muted uppercase">
              SYS.EDITION_02
            </span>
          </div>

          {/* Central sliced typographic monolith sculpture */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center">
            <div className="relative">
              {/* Chromatic offset silhouettes */}
              <div className="font-display font-bold text-[76px] sm:text-[98px] lg:text-[112px] leading-[0.82] tracking-[-0.06em] text-signal/35 -translate-x-2 translate-y-1 select-none">
                2.0
              </div>
              <div className="font-display font-bold text-[76px] sm:text-[98px] lg:text-[112px] leading-[0.82] tracking-[-0.06em] text-prism/30 translate-x-2 -translate-y-1 absolute inset-0 select-none">
                2.0
              </div>
              {/* Crisp foreground mark */}
              <div className="font-display font-bold text-[76px] sm:text-[98px] lg:text-[112px] leading-[0.82] tracking-[-0.06em] text-ink absolute inset-0 select-none">
                2.0
              </div>

              {/* Intentional horizontal glitch displacement bar */}
              <div className="absolute left-[-12%] right-[-10%] top-[44%] h-[11px] sm:h-[13px] bg-void/95 border-y border-signal/50 flex items-center justify-between px-2 overflow-hidden">
                <span className="h-[2px] w-10 bg-signal" />
                <span className="font-mono text-[7px] sm:text-[8px] tracking-[0.35em] text-ink/80">
                  GLITCH
                </span>
                <span className="h-[2px] w-7 bg-prism" />
              </div>
            </div>

            {/* Minimal fragmented pixel blocks */}
            <div className="mt-5 grid grid-cols-10 gap-1 w-44 sm:w-52">
              {[
                1, 1, 0, 1, 1, 1, 0, 0, 1, 1,
                0, 1, 1, 0, 0, 1, 1, 0, 1, 0,
              ].map((active, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-[1px] ${
                    active === 0
                      ? "bg-line/50"
                      : i % 5 === 0
                      ? "bg-prism"
                      : i % 3 === 0
                      ? "bg-signal"
                      : "bg-ink/75"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Bottom spec footer inside monolith */}
          <div className="relative z-10 flex items-center justify-between pt-3 border-t border-line/90 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-dim">
            <span>IIC</span>
            <span className="text-muted">SECOND EDITION</span>
            <span className="text-signal">●</span>
          </div>
        </div>

        {/* Floating architectural chip badge — top right */}
        <motion.div
          style={{ x: layerShiftX, y: echoShiftY }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line-strong bg-canvas/95 shadow-lg absolute -top-2 -right-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-signal" />
          <span>DISRUPT // BUILD</span>
        </motion.div>

        {/* Floating architectural chip badge — bottom left */}
        <motion.div
          style={{ x: echoShiftX, y: layerShiftY }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line-strong bg-canvas/95 shadow-lg absolute -bottom-2 -left-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-prism" />
          <span>STATUS · TBA</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

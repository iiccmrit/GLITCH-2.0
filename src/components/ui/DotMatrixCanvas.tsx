"use client";

import React, { useEffect, useRef } from "react";

/**
 * Interactive cream dot-matrix halftone background with a dynamic radial
 * lens / bulge warp (replicating dsudevhack3.tech's Hero & About canvas).
 * Smoothly drifts when idle and responds to pointer position.
 */
export default function DotMatrixCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: 0.5,
      y: 0.3,
      targetX: 0.5,
      targetY: 0.3,
      active: false,
      lastMove: 0,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= -0.05 && nx <= 1.05 && ny >= -0.05 && ny <= 1.05) {
        pointer.targetX = nx;
        pointer.targetY = ny;
        pointer.active = true;
        pointer.lastMove = performance.now();
      }
    };

    const spacing = 28;
    const lensRadius = 175;
    const maxPush = 24;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle autonomous drift when pointer hasn't moved recently
      if (!prefersReduced && (!pointer.active || time - pointer.lastMove > 2600)) {
        const t = time * 0.00045;
        pointer.targetX = 0.5 + Math.sin(t) * 0.24;
        pointer.targetY = 0.28 + Math.cos(t * 0.8) * 0.18;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      const cx = pointer.x * width;
      const cy = pointer.y * height;

      // Soft warm spotlight halo behind warped dots
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, lensRadius * 1.15);
      glow.addColorStop(0, "rgba(255, 252, 236, 0.72)");
      glow.addColorStop(0.5, "rgba(249, 112, 40, 0.06)");
      glow.addColorStop(1, "rgba(243, 236, 210, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = c * spacing + spacing * 0.5;
          const oy = r * spacing + spacing * 0.5;

          const dx = ox - cx;
          const dy = oy - cy;
          const dist = Math.hypot(dx, dy);

          let x = ox;
          let y = oy;
          let radius = 1.65;
          let alpha = 0.2;

          if (dist < lensRadius && dist > 0.001) {
            const norm = 1 - dist / lensRadius;
            const eased = norm * norm * (3 - 2 * norm);
            const push = eased * maxPush;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
            radius = 1.65 + eased * 2.15;
            alpha = 0.2 + eased * 0.28;
          }

          // Tint dots closest to the bulge slightly warmer orange-brown
          if (dist < lensRadius * 0.65) {
            const mix = 1 - dist / (lensRadius * 0.65);
            const red = Math.round(26 + mix * 210);
            const green = Math.round(26 + mix * 84);
            const blue = Math.round(26 + mix * 14);
            ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(26, 26, 26, ${alpha})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(0);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}

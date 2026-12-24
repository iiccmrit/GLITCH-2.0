"use client";

import React, { useEffect, useRef } from "react";

interface StarCell {
  kind: "four" | "cross";
  baseRadius: number;
  baseAlpha: number;
  color: "purple" | "muted" | "green";
  jitterX: number;
  jitterY: number;
  twinklePhase: number;
  baseRotation: number;
}

/** Deterministic pseudo-random helper so star layout stays stable across resizes */
function cellHash(r: number, c: number, salt: number): number {
  const n = Math.sin(r * 127.1 + c * 311.7 + salt * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function makeCell(r: number, c: number): StarCell {
  const h1 = cellHash(r, c, 1);
  const h2 = cellHash(r, c, 2);
  const h3 = cellHash(r, c, 3);
  const h4 = cellHash(r, c, 4);
  const h5 = cellHash(r, c, 5);

  const color: StarCell["color"] =
    h1 < 0.42 ? "muted" : h1 < 0.8 ? "purple" : "green";

  return {
    kind: h2 < 0.72 ? "four" : "cross",
    baseRadius: 3.1 + h3 * 2.2,
    baseAlpha: color === "green" ? 0.34 + h4 * 0.14 : 0.24 + h4 * 0.14,
    color,
    jitterX: (h3 - 0.5) * 9,
    jitterY: (h5 - 0.5) * 9,
    twinklePhase: h4 * Math.PI * 2,
    baseRotation: h2 < 0.72 ? (h5 - 0.5) * 0.18 : (h5 - 0.5) * 0.12,
  };
}

function rgbForColor(color: StarCell["color"]): [number, number, number] {
  if (color === "purple") return [104, 69, 165]; // Deep Purple #6845A5
  if (color === "green") return [182, 217, 87]; // Citrus Green #B6D957
  return [169, 149, 200]; // Muted Purple #A995C8
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  rotation: number
) {
  const innerR = outerR * 0.3;
  ctx.save();
  ctx.translate(x, y);
  if (rotation !== 0) ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, -outerR);
  ctx.quadraticCurveTo(innerR * 0.35, -innerR * 0.35, outerR, 0);
  ctx.quadraticCurveTo(innerR * 0.35, innerR * 0.35, 0, outerR);
  ctx.quadraticCurveTo(-innerR * 0.35, innerR * 0.35, -outerR, 0);
  ctx.quadraticCurveTo(-innerR * 0.35, -innerR * 0.35, 0, -outerR);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCrossSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  if (rotation !== 0) ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(0, r);
  ctx.moveTo(-r, 0);
  ctx.lineTo(r, 0);
  ctx.lineWidth = Math.max(1.25, r * 0.28);
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.restore();
}

/**
 * Interactive Citrus Club starfield canvas with radial lens/bulge hover warp:
 * replaces the former dot-matrix hover effect with crisp 4-point stars and
 * occasional cross sparkles in Deep Purple, Muted Purple, and Citrus Green.
 */
export default function StarMatrixCanvas({
  className = "",
}: {
  className?: string;
}) {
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

    const spacing = 38;
    const lensRadius = 185;
    const maxPush = 26;

    let grid: StarCell[][] = [];
    let cols = 0;
    let rows = 0;

    const pointer = {
      x: 0.5,
      y: 0.32,
      targetX: 0.5,
      targetY: 0.32,
      active: false,
      lastMove: 0,
    };

    const buildGrid = () => {
      cols = Math.ceil(width / spacing) + 2;
      rows = Math.ceil(height / spacing) + 2;
      grid = Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => makeCell(r, c))
      );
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
      buildGrid();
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

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle autonomous drift when idle
      if (!prefersReduced && (!pointer.active || time - pointer.lastMove > 2600)) {
        const t = time * 0.00042;
        pointer.targetX = 0.5 + Math.sin(t) * 0.24;
        pointer.targetY = 0.3 + Math.cos(t * 0.8) * 0.16;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.09;
      pointer.y += (pointer.targetY - pointer.y) * 0.09;

      const cx = pointer.x * width;
      const cy = pointer.y * height;

      // Soft warm spotlight halo beneath the hovering stars
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, lensRadius * 1.15);
      glow.addColorStop(0, "rgba(255, 253, 242, 0.72)");
      glow.addColorStop(0.5, "rgba(169, 149, 200, 0.14)");
      glow.addColorStop(1, "rgba(241, 240, 213, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const twinkleTime = time * 0.0014;

      for (let r = 0; r < rows; r++) {
        const rowOffset = (r % 2) * (spacing * 0.45);
        for (let c = 0; c < cols; c++) {
          const cell = grid[r][c];
          const ox = c * spacing + rowOffset + cell.jitterX;
          const oy = r * spacing + spacing * 0.5 + cell.jitterY;

          const dx = ox - cx;
          const dy = oy - cy;
          const dist = Math.hypot(dx, dy);

          let x = ox;
          let y = oy;
          let radius = cell.baseRadius;
          let alpha = cell.baseAlpha;
          let rotation = cell.baseRotation;

          // Subtle ambient twinkle when outside reduced motion
          if (!prefersReduced) {
            const twinkle = 0.88 + 0.12 * Math.sin(twinkleTime + cell.twinklePhase);
            alpha *= twinkle;
            radius *= 0.94 + 0.06 * Math.sin(twinkleTime + cell.twinklePhase);
          }

          let [red, green, blue] = rgbForColor(cell.color);

          // Radial bulge/lens push, scale, twist, and Deep Purple highlight on hover
          if (dist < lensRadius && dist > 0.001) {
            const norm = 1 - dist / lensRadius;
            const eased = norm * norm * (3 - 2 * norm);
            const push = eased * maxPush;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
            radius += eased * 5.2;
            alpha = Math.min(0.92, alpha + eased * 0.52);
            rotation += eased * 0.75;

            if (cell.color === "green") {
              // Brighten slightly while keeping Citrus Green crisp
              red = Math.round(red + eased * (104 - red) * 0.18);
              green = Math.round(green + eased * (69 - green) * 0.18);
              blue = Math.round(blue + eased * (165 - blue) * 0.18);
            } else {
              // Shift Muted Purple stars smoothly toward Deep Purple #6845A5 near pointer
              red = Math.round(red + eased * (104 - red) * 0.75);
              green = Math.round(green + eased * (69 - green) * 0.75);
              blue = Math.round(blue + eased * (165 - blue) * 0.75);
            }
          }

          const colorStr = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          if (cell.kind === "four") {
            ctx.fillStyle = colorStr;
            drawFourPointStar(ctx, x, y, radius, rotation);
          } else {
            ctx.strokeStyle = colorStr;
            drawCrossSparkle(ctx, x, y, radius * 0.85, rotation);
          }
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

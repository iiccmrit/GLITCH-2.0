import React from "react";

interface StarSpec {
  id: string;
  x: string;
  y: string;
  size: number;
  kind: "four" | "cross";
  color: "#6845A5" | "#A995C8" | "#B6D957";
  opacity: number;
  twinkle?: boolean;
  duration?: string;
  delay?: string;
}

/**
 * Deterministic star patterns so SSR and client hydration always match identically,
 * with subtle visual variety across sections while preserving calm readability.
 */
const STAR_SETS: Record<"dense" | "medium" | "light", StarSpec[]> = {
  dense: [
    { id: "d1", x: "4%", y: "9%", size: 14, kind: "four", color: "#6845A5", opacity: 0.42, twinkle: true, duration: "4.6s", delay: "0s" },
    { id: "d2", x: "13%", y: "22%", size: 8, kind: "cross", color: "#A995C8", opacity: 0.5 },
    { id: "d3", x: "22%", y: "7%", size: 10, kind: "four", color: "#B6D957", opacity: 0.55, twinkle: true, duration: "5.4s", delay: "1.1s" },
    { id: "d4", x: "31%", y: "18%", size: 12, kind: "four", color: "#A995C8", opacity: 0.36 },
    { id: "d5", x: "42%", y: "11%", size: 7, kind: "cross", color: "#6845A5", opacity: 0.42, twinkle: true, duration: "3.9s", delay: "0.7s" },
    { id: "d6", x: "53%", y: "6%", size: 15, kind: "four", color: "#6845A5", opacity: 0.34 },
    { id: "d7", x: "66%", y: "14%", size: 9, kind: "cross", color: "#A995C8", opacity: 0.46 },
    { id: "d8", x: "78%", y: "8%", size: 13, kind: "four", color: "#B6D957", opacity: 0.52, twinkle: true, duration: "5.1s", delay: "0.4s" },
    { id: "d9", x: "91%", y: "13%", size: 16, kind: "four", color: "#6845A5", opacity: 0.38, twinkle: true, duration: "4.8s", delay: "1.8s" },
    { id: "d10", x: "8%", y: "39%", size: 11, kind: "four", color: "#A995C8", opacity: 0.42 },
    { id: "d11", x: "18%", y: "48%", size: 16, kind: "four", color: "#6845A5", opacity: 0.3, twinkle: true, duration: "6s", delay: "0.5s" },
    { id: "d12", x: "38%", y: "35%", size: 9, kind: "cross", color: "#A995C8", opacity: 0.44 },
    { id: "d13", x: "48%", y: "44%", size: 12, kind: "four", color: "#B6D957", opacity: 0.48 },
    { id: "d14", x: "58%", y: "32%", size: 8, kind: "four", color: "#6845A5", opacity: 0.45, twinkle: true, duration: "4.2s", delay: "2.1s" },
    { id: "d15", x: "72%", y: "41%", size: 10, kind: "cross", color: "#A995C8", opacity: 0.38 },
    { id: "d16", x: "86%", y: "36%", size: 14, kind: "four", color: "#6845A5", opacity: 0.36, twinkle: true, duration: "5.6s", delay: "0.9s" },
    { id: "d17", x: "95%", y: "46%", size: 9, kind: "cross", color: "#B6D957", opacity: 0.5 },
    { id: "d18", x: "5%", y: "66%", size: 13, kind: "four", color: "#B6D957", opacity: 0.48 },
    { id: "d19", x: "15%", y: "74%", size: 9, kind: "cross", color: "#6845A5", opacity: 0.42, twinkle: true, duration: "4.4s", delay: "1.4s" },
    { id: "d20", x: "27%", y: "63%", size: 12, kind: "four", color: "#A995C8", opacity: 0.38 },
    { id: "d21", x: "44%", y: "69%", size: 10, kind: "four", color: "#6845A5", opacity: 0.36 },
    { id: "d22", x: "54%", y: "78%", size: 8, kind: "cross", color: "#A995C8", opacity: 0.48, twinkle: true, duration: "5.2s", delay: "0.2s" },
    { id: "d23", x: "69%", y: "67%", size: 15, kind: "four", color: "#A995C8", opacity: 0.34 },
    { id: "d24", x: "82%", y: "72%", size: 11, kind: "four", color: "#6845A5", opacity: 0.42, twinkle: true, duration: "4.9s", delay: "1.6s" },
    { id: "d25", x: "93%", y: "64%", size: 10, kind: "cross", color: "#A995C8", opacity: 0.45 },
    { id: "d26", x: "10%", y: "90%", size: 12, kind: "four", color: "#6845A5", opacity: 0.34 },
    { id: "d27", x: "29%", y: "88%", size: 8, kind: "cross", color: "#B6D957", opacity: 0.5 },
    { id: "d28", x: "47%", y: "92%", size: 14, kind: "four", color: "#A995C8", opacity: 0.38, twinkle: true, duration: "5.7s", delay: "0.8s" },
    { id: "d29", x: "63%", y: "89%", size: 10, kind: "four", color: "#6845A5", opacity: 0.4 },
    { id: "d30", x: "79%", y: "91%", size: 9, kind: "cross", color: "#A995C8", opacity: 0.46 },
    { id: "d31", x: "90%", y: "86%", size: 13, kind: "four", color: "#B6D957", opacity: 0.48, twinkle: true, duration: "4.3s", delay: "2.3s" },
  ],
  medium: [
    { id: "m1", x: "5%", y: "14%", size: 13, kind: "four", color: "#6845A5", opacity: 0.38, twinkle: true, duration: "4.8s", delay: "0.2s" },
    { id: "m2", x: "17%", y: "9%", size: 8, kind: "cross", color: "#A995C8", opacity: 0.48 },
    { id: "m3", x: "32%", y: "16%", size: 11, kind: "four", color: "#B6D957", opacity: 0.5 },
    { id: "m4", x: "49%", y: "8%", size: 9, kind: "cross", color: "#6845A5", opacity: 0.38 },
    { id: "m5", x: "67%", y: "13%", size: 14, kind: "four", color: "#A995C8", opacity: 0.38, twinkle: true, duration: "5.3s", delay: "1.1s" },
    { id: "m6", x: "83%", y: "10%", size: 10, kind: "four", color: "#6845A5", opacity: 0.35 },
    { id: "m7", x: "94%", y: "20%", size: 9, kind: "cross", color: "#B6D957", opacity: 0.52 },
    { id: "m8", x: "3%", y: "48%", size: 10, kind: "cross", color: "#A995C8", opacity: 0.42 },
    { id: "m9", x: "12%", y: "58%", size: 14, kind: "four", color: "#6845A5", opacity: 0.3, twinkle: true, duration: "5.8s", delay: "0.6s" },
    { id: "m10", x: "88%", y: "46%", size: 13, kind: "four", color: "#A995C8", opacity: 0.38 },
    { id: "m11", x: "95%", y: "57%", size: 11, kind: "four", color: "#6845A5", opacity: 0.36, twinkle: true, duration: "4.4s", delay: "1.5s" },
    { id: "m12", x: "7%", y: "84%", size: 12, kind: "four", color: "#B6D957", opacity: 0.5 },
    { id: "m13", x: "24%", y: "88%", size: 9, kind: "cross", color: "#A995C8", opacity: 0.44 },
    { id: "m14", x: "43%", y: "91%", size: 13, kind: "four", color: "#6845A5", opacity: 0.32, twinkle: true, duration: "5.1s", delay: "0.9s" },
    { id: "m15", x: "61%", y: "87%", size: 8, kind: "cross", color: "#6845A5", opacity: 0.38 },
    { id: "m16", x: "76%", y: "90%", size: 12, kind: "four", color: "#A995C8", opacity: 0.4 },
    { id: "m17", x: "91%", y: "82%", size: 15, kind: "four", color: "#6845A5", opacity: 0.34, twinkle: true, duration: "4.7s", delay: "1.9s" },
  ],
  light: [
    { id: "l1", x: "6%", y: "16%", size: 12, kind: "four", color: "#6845A5", opacity: 0.34, twinkle: true, duration: "5.2s", delay: "0s" },
    { id: "l2", x: "20%", y: "10%", size: 8, kind: "cross", color: "#A995C8", opacity: 0.42 },
    { id: "l3", x: "78%", y: "12%", size: 13, kind: "four", color: "#A995C8", opacity: 0.38 },
    { id: "l4", x: "92%", y: "20%", size: 10, kind: "four", color: "#B6D957", opacity: 0.5, twinkle: true, duration: "4.9s", delay: "1.2s" },
    { id: "l5", x: "4%", y: "54%", size: 10, kind: "cross", color: "#A995C8", opacity: 0.4 },
    { id: "l6", x: "95%", y: "58%", size: 12, kind: "four", color: "#6845A5", opacity: 0.32, twinkle: true, duration: "5.5s", delay: "0.7s" },
    { id: "l7", x: "9%", y: "86%", size: 11, kind: "four", color: "#A995C8", opacity: 0.36 },
    { id: "l8", x: "86%", y: "85%", size: 9, kind: "cross", color: "#6845A5", opacity: 0.36 },
    { id: "l9", x: "48%", y: "92%", size: 11, kind: "four", color: "#B6D957", opacity: 0.48 },
  ],
};

function StarGlyph({ kind, color, size }: Pick<StarSpec, "kind" | "color" | "size">) {
  if (kind === "cross") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 1V15M1 8H15"
          stroke={color}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 1C12.9 7.8 16.2 11.1 23 12C16.2 12.9 12.9 16.2 12 23C11.1 16.2 7.8 12.9 1 12C7.8 11.1 11.1 7.8 12 1Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Lightweight, non-interactive decorative starfield replacing the dot matrix pattern.
 * Uses tiny four-point stars and occasional cross sparkles in Deep Purple,
 * Muted Purple, and Citrus Green with restrained twinkle motion.
 */
export default function Starfield({
  density = "medium",
  className = "",
}: {
  density?: "dense" | "medium" | "light";
  className?: string;
}) {
  const stars = STAR_SETS[density];

  return (
    <div
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {stars.map((star) => (
        <span
          key={star.id}
          className={`absolute leading-none ${star.twinkle ? "animate-star-twinkle" : ""}`}
          style={
            {
              left: star.x,
              top: star.y,
              opacity: star.opacity,
              "--star-opacity": star.opacity,
              "--star-duration": star.duration ?? "4.8s",
              "--star-delay": star.delay ?? "0s",
            } as React.CSSProperties
          }
        >
          <StarGlyph kind={star.kind} color={star.color} size={star.size} />
        </span>
      ))}
    </div>
  );
}

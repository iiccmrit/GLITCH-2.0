"use client";

import React from "react";
import { motion } from "framer-motion";

interface SceneProps {
  tone?: "light" | "dark";
  className?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

function getPalette(tone: "light" | "dark" = "light") {
  return tone === "dark"
    ? {
        ink: "#F5F4F0",
        soft: "#B8BCC6",
        guide: "#383C46",
        fill: "#1B1D22",
        violet: "#A78BFA",
        cyan: "#22D3EE",
      }
    : {
        ink: "#16171A",
        soft: "#6E727C",
        guide: "#C7C5BD",
        fill: "#FFFFFF",
        violet: "#6D28D9",
        cyan: "#0E7490",
      };
}

/**
 * CHAPTER 01 — HERO: Question the Default
 * A curious stick figure playfully leans in and tilts a rigid "DEFAULT" box
 * off the grid, releasing cyan & violet offset outlines and a thought spark.
 */
export function QuestionDefaultScene({ tone = "light", className = "" }: SceneProps) {
  const c = getPalette(tone);

  return (
    <motion.svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Illustration of a stick figure pushing and tilting a box labeled DEFAULT off its grid"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
    >
      {/* Subtle ground baseline */}
      <line x1="28" y1="292" x2="392" y2="292" stroke={c.guide} strokeWidth="2" strokeLinecap="round" strokeDasharray="6 7" />

      {/* Dashed ghost position where the box used to sit */}
      <rect x="206" y="138" width="136" height="114" rx="10" stroke={c.guide} strokeWidth="1.75" strokeDasharray="5 5" />

      {/* Hand-drawn curved motion arrow showing the tilt */}
      <motion.path
        d="M174 88 C206 58, 266 56, 298 84"
        stroke={c.cyan}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease }}
      />
      <path d="M292 74 L300 86 L286 87" stroke={c.cyan} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Tilted DEFAULT block with restrained chromatic glitch echoes */}
      <motion.g
        initial={{ rotate: 0, x: 0 }}
        animate={{ rotate: 11, x: 10 }}
        transition={{ duration: 0.95, delay: 0.15, ease }}
        style={{ transformOrigin: "274px 195px" }}
      >
        {/* Violet & cyan offset echoes */}
        <rect x="198" y="124" width="136" height="114" rx="10" stroke={c.violet} strokeWidth="2" opacity="0.5" transform="translate(-7, 5)" />
        <rect x="198" y="124" width="136" height="114" rx="10" stroke={c.cyan} strokeWidth="2" opacity="0.45" transform="translate(7, -5)" />
        {/* Main crisp box */}
        <rect x="198" y="124" width="136" height="114" rx="10" fill={c.fill} stroke={c.ink} strokeWidth="2.8" />
        {/* Diagonal slice mark across top-right corner */}
        <line x1="296" y1="124" x2="334" y2="162" stroke={c.violet} strokeWidth="2.2" strokeLinecap="round" />
        <text
          x="266"
          y="188"
          textAnchor="middle"
          fill={c.ink}
          style={{
            fontFamily: "var(--font-ibm-plex-mono), monospace",
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "0.14em",
          }}
        >
          DEFAULT
        </text>
        {/* Little underline scratched out */}
        <line x1="226" y1="200" x2="306" y2="200" stroke={c.soft} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 4" />
      </motion.g>

      {/* Tiny electric-violet spark burst above character */}
      <motion.g
        initial={{ scale: 0.85, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4, ease }}
        style={{ transformOrigin: "348px 92px" }}
      >
        <line x1="348" y1="74" x2="348" y2="85" stroke={c.violet} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="364" y1="86" x2="355" y2="91" stroke={c.violet} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="332" y1="86" x2="341" y2="91" stroke={c.violet} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="348" cy="94" r="3" fill={c.cyan} />
      </motion.g>

      {/* Stick Figure leaning forward pushing the box */}
      <g stroke={c.ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Back leg planted firm */}
        <path d="M108 214 L76 254 L62 291" />
        <path d="M52 291 L68 291" />
        {/* Front leg braced */}
        <path d="M108 214 L126 254 L132 291" />
        <path d="M126 291 L142 291" />
        {/* Leaning torso */}
        <path d="M108 214 L134 152" />
        {/* Two arms pushing the box edge */}
        <path d="M128 166 L168 158 L196 164" />
        <path d="M126 176 L162 184 L194 186" />
        {/* Head leaning into the push */}
        <circle cx="142" cy="126" r="19" fill={c.fill} />
        {/* Focused eyes looking up-right at the box */}
        <circle cx="148" cy="123" r="2" fill={c.ink} stroke="none" />
        <circle cx="155" cy="125" r="2" fill={c.ink} stroke="none" />
        {/* Subtle determined brow/smile */}
        <path d="M145 133 C149 136, 153 136, 155 134" strokeWidth="1.9" />
      </g>

      {/* Small mono annotation near foot */}
      <text
        x="42"
        y="316"
        fill={c.soft}
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "10px",
          letterSpacing: "0.14em",
        }}
      >
        FIG.01 — QUESTION
      </text>
      <circle cx="364" cy="242" r="4" stroke={c.cyan} strokeWidth="2" />
      <rect x="78" y="88" width="9" height="9" stroke={c.violet} strokeWidth="1.8" transform="rotate(14 82 92)" />
    </motion.svg>
  );
}

/**
 * CHAPTER 02 — EXPLORE: Curious Inspector
 * A stick figure holds a cyan-rimmed magnifying glass over a sketch map,
 * uncovering a tiny violet node on a dotted canvas.
 */
export function ExploreIdeaScene({ tone = "light", className = "" }: SceneProps) {
  const c = getPalette(tone);

  return (
    <motion.svg
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Illustration of a stick figure inspecting ideas with a magnifying glass"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease }}
    >
      {/* Ground line */}
      <line x1="24" y1="242" x2="336" y2="242" stroke={c.guide} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 6" />

      {/* Sketch board / map */}
      <rect x="190" y="64" width="134" height="122" rx="12" fill={c.fill} stroke={c.ink} strokeWidth="2.4" />
      {/* Map route inside board */}
      <motion.path
        d="M214 150 C236 146, 232 104, 260 104 C282 104, 278 138, 302 128"
        stroke={c.cyan}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1, ease }}
      />
      <circle cx="214" cy="150" r="4" fill={c.ink} />
      <circle cx="260" cy="104" r="5" fill={c.violet} />
      <circle cx="302" cy="128" r="4" stroke={c.ink} strokeWidth="2" fill={c.fill} />
      {/* Stand legs for board */}
      <line x1="216" y1="186" x2="206" y2="242" stroke={c.ink} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="298" y1="186" x2="308" y2="242" stroke={c.ink} strokeWidth="2.2" strokeLinecap="round" />

      {/* Magnifying glass held over violet node */}
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="242" cy="116" r="24" fill={c.cyan} fillOpacity="0.1" stroke={c.cyan} strokeWidth="2.6" />
        <line x1="224" y1="133" x2="202" y2="155" stroke={c.ink} strokeWidth="3.2" strokeLinecap="round" />
      </motion.g>

      {/* Thought question mark */}
      <text
        x="116"
        y="62"
        fill={c.violet}
        style={{
          fontFamily: "var(--font-bricolage-grotesque), sans-serif",
          fontSize: "24px",
          fontWeight: 700,
        }}
      >
        ?
      </text>

      {/* Stick figure standing curiously */}
      <g stroke={c.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M108 172 L92 208 L86 241" />
        <path d="M80 241 L95 241" />
        <path d="M108 172 L124 208 L130 241" />
        <path d="M124 241 L140 241" />
        {/* Torso */}
        <path d="M108 172 L110 116" />
        {/* Arm holding magnifier handle */}
        <path d="M110 130 L158 148 L202 155" />
        {/* Other arm resting thoughtfully on chin */}
        <path d="M110 132 L88 122 L99 102" />
        {/* Head */}
        <circle cx="110" cy="92" r="18" fill={c.fill} />
        <circle cx="116" cy="90" r="2" fill={c.ink} stroke="none" />
        <circle cx="122" cy="91" r="2" fill={c.ink} stroke="none" />
        <path d="M114 98 C117 100, 120 100, 122 98" strokeWidth="1.8" />
      </g>

      <text
        x="26"
        y="266"
        fill={c.soft}
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "10px",
          letterSpacing: "0.14em",
        }}
      >
        FIG.02 — EXPLORE
      </text>
    </motion.svg>
  );
}

/**
 * CHAPTER 03 — BUILD: Prototyping Desk
 * A stick figure happily assembles modular blocks next to a laptop on a clean desk.
 */
export function BuildPrototypeScene({ tone = "dark", className = "" }: SceneProps) {
  const c = getPalette(tone);

  return (
    <motion.svg
      viewBox="0 0 380 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Illustration of a stick figure building a modular prototype at a desk"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease }}
    >
      {/* Floor rule */}
      <line x1="24" y1="224" x2="356" y2="224" stroke={c.guide} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 6" />

      {/* Minimal drafting desk */}
      <line x1="128" y1="154" x2="328" y2="154" stroke={c.ink} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="146" y1="154" x2="146" y2="223" stroke={c.ink} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="310" y1="154" x2="310" y2="223" stroke={c.ink} strokeWidth="2.4" strokeLinecap="round" />

      {/* Laptop on desk */}
      <path d="M168 154 L182 118 L236 118 L224 154" fill={c.fill} stroke={c.ink} strokeWidth="2.3" strokeLinejoin="round" />
      <line x1="158" y1="154" x2="232" y2="154" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
      {/* Code lines on screen */}
      <line x1="190" y1="130" x2="218" y2="130" stroke={c.cyan} strokeWidth="2" strokeLinecap="round" />
      <line x1="186" y1="139" x2="210" y2="139" stroke={c.violet} strokeWidth="2" strokeLinecap="round" />

      {/* Stacking prototype blocks */}
      <rect x="256" y="132" width="38" height="22" rx="4" fill={c.fill} stroke={c.ink} strokeWidth="2.2" />
      <rect x="262" y="108" width="26" height="22" rx="4" fill={c.violet} fillOpacity="0.2" stroke={c.violet} strokeWidth="2.2" />
      <motion.rect
        x="266"
        y="76"
        width="18"
        height="18"
        rx="4"
        fill={c.cyan}
        fillOpacity="0.22"
        stroke={c.cyan}
        strokeWidth="2.2"
        initial={{ y: -8 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease }}
      />

      {/* Stool */}
      <line x1="68" y1="176" x2="112" y2="176" stroke={c.soft} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="78" y1="176" x2="72" y2="223" stroke={c.soft} strokeWidth="2" strokeLinecap="round" />
      <line x1="102" y1="176" x2="108" y2="223" stroke={c.soft} strokeWidth="2" strokeLinecap="round" />

      {/* Seated stick figure */}
      <g stroke={c.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Legs */}
        <path d="M90 174 L132 178 L138 222" />
        <path d="M134 222 L150 222" />
        {/* Torso leaning slightly toward desk */}
        <path d="M90 174 L106 118" />
        {/* Arms typing & reaching */}
        <path d="M103 132 L144 146 L172 148" />
        <path d="M106 126 L154 128 L178 140" />
        {/* Head */}
        <circle cx="114" cy="92" r="18" fill={c.fill} />
        <circle cx="122" cy="90" r="2" fill={c.ink} stroke="none" />
        <path d="M119 98 C123 100, 126 99, 128 97" strokeWidth="1.8" />
      </g>

      {/* Tiny spark floating above blocks */}
      <path d="M312 86 L320 86 M316 82 L316 90" stroke={c.violet} strokeWidth="2" strokeLinecap="round" />

      <text
        x="24"
        y="248"
        fill={c.soft}
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "10px",
          letterSpacing: "0.14em",
        }}
      >
        FIG.03 — BUILD
      </text>
    </motion.svg>
  );
}

/**
 * CHAPTER 04 — COLLABORATE: Two Builders Passing a Spark
 * Two stick figures exchange an idea block across a shared baseline.
 */
export function CollaborateDuoScene({ tone = "light", className = "" }: SceneProps) {
  const c = getPalette(tone);

  return (
    <motion.svg
      viewBox="0 0 360 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Illustration of two stick figures collaborating and passing a spark"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease }}
    >
      <line x1="24" y1="224" x2="336" y2="224" stroke={c.guide} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 6" />

      {/* Shared arc overhead */}
      <motion.path
        d="M118 82 C154 46, 206 46, 242 82"
        stroke={c.cyan}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease }}
      />

      {/* Shared idea cube being passed */}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="166" y="114" width="28" height="28" rx="6" fill={c.fill} stroke={c.violet} strokeWidth="2.4" transform="rotate(8 180 128)" />
        <circle cx="180" cy="128" r="4" fill={c.cyan} />
      </motion.g>

      {/* Left Stick Figure */}
      <g stroke={c.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M98 164 L80 198 L74 223" />
        <path d="M68 223 L82 223" />
        <path d="M98 164 L112 198 L118 223" />
        <path d="M112 223 L126 223" />
        <path d="M98 164 L102 114" />
        <path d="M102 126 L134 128 L160 128" />
        <path d="M100 136 L82 152" />
        <circle cx="104" cy="90" r="17" fill={c.fill} />
        <circle cx="111" cy="88" r="1.9" fill={c.ink} stroke="none" />
        <path d="M107 96 C110 99, 114 99, 116 96" strokeWidth="1.8" />
      </g>

      {/* Right Stick Figure */}
      <g stroke={c.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M262 164 L248 198 L242 223" />
        <path d="M234 223 L248 223" />
        <path d="M262 164 L280 198 L286 223" />
        <path d="M278 223 L292 223" />
        <path d="M262 164 L258 114" />
        <path d="M258 126 L226 128 L200 128" />
        <path d="M260 136 L278 152" />
        <circle cx="256" cy="90" r="17" fill={c.fill} />
        <circle cx="249" cy="88" r="1.9" fill={c.ink} stroke="none" />
        <path d="M244 96 C246 99, 250 99, 253 96" strokeWidth="1.8" />
      </g>

      <text
        x="24"
        y="248"
        fill={c.soft}
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "10px",
          letterSpacing: "0.14em",
        }}
      >
        FIG.05 — COLLABORATE
      </text>
    </motion.svg>
  );
}

/**
 * CHAPTER 05 — PRESENT / PRIZES: Unveiling the Pedestal
 * A stick figure gestures beside a cloth-covered mystery pedestal — visually
 * conveying "Announcing Soon" without fabricating any prize amounts.
 */
export function PresentUnveilScene({ tone = "dark", className = "" }: SceneProps) {
  const c = getPalette(tone);

  return (
    <motion.svg
      viewBox="0 0 340 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Illustration of a stick figure beside a draped mystery pedestal"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease }}
    >
      <line x1="20" y1="224" x2="320" y2="224" stroke={c.guide} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 6" />

      {/* Pedestal */}
      <rect x="190" y="152" width="84" height="72" rx="6" fill={c.fill} stroke={c.ink} strokeWidth="2.4" />
      <rect x="178" y="140" width="108" height="14" rx="4" fill={c.fill} stroke={c.ink} strokeWidth="2.4" />

      {/* Cloth-draped mystery object on top */}
      <path
        d="M202 140 C206 106, 214 82, 232 82 C250 82, 258 106, 262 140 Z"
        fill={c.violet}
        fillOpacity="0.16"
        stroke={c.violet}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text
        x="232"
        y="122"
        textAnchor="middle"
        fill={c.ink}
        style={{
          fontFamily: "var(--font-bricolage-grotesque), sans-serif",
          fontSize: "20px",
          fontWeight: 700,
        }}
      >
        ?
      </text>

      {/* Anticipation lines above */}
      <line x1="232" y1="56" x2="232" y2="68" stroke={c.cyan} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="210" y1="64" x2="217" y2="73" stroke={c.violet} strokeWidth="2" strokeLinecap="round" />
      <line x1="254" y1="64" x2="247" y2="73" stroke={c.violet} strokeWidth="2" strokeLinecap="round" />

      {/* Stick figure gesturing toward the pedestal */}
      <g stroke={c.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M98 164 L82 198 L76 223" />
        <path d="M68 223 L84 223" />
        <path d="M98 164 L112 198 L118 223" />
        <path d="M112 223 L128 223" />
        <path d="M98 164 L100 112" />
        {/* Gesturing arm */}
        <path d="M100 124 L138 118 L170 106" />
        {/* Other arm on hip */}
        <path d="M99 130 L76 144 L94 156" />
        <circle cx="102" cy="88" r="17" fill={c.fill} />
        <circle cx="109" cy="86" r="2" fill={c.ink} stroke="none" />
        <path d="M105 94 C109 97, 113 96, 115 94" strokeWidth="1.8" />
      </g>

      <text
        x="22"
        y="248"
        fill={c.soft}
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "10px",
          letterSpacing: "0.14em",
        }}
      >
        FIG.04 — REVEAL
      </text>
    </motion.svg>
  );
}

/**
 * CHAPTER 06 — JOIN THE NEXT CHAPTER: Stepping Forward
 * A stick figure steps toward an open skewed portal frame with a cyan spark.
 */
export function NextChapterScene({ tone = "dark", className = "" }: SceneProps) {
  const c = getPalette(tone);

  return (
    <motion.svg
      viewBox="0 0 340 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="Illustration of a stick figure stepping toward an open doorway"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease }}
    >
      <line x1="20" y1="214" x2="320" y2="214" stroke={c.guide} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 6" />

      {/* Open tilted doorway frame */}
      <path d="M210 214 L210 72 L292 86 L292 214" stroke={c.ink} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M210 72 L252 52 L252 198" stroke={c.cyan} strokeWidth="2.2" strokeLinejoin="round" strokeDasharray="4 4" />
      {/* Spark inside doorway */}
      <circle cx="268" cy="142" r="5" fill={c.violet} />
      <line x1="268" y1="126" x2="268" y2="132" stroke={c.cyan} strokeWidth="2" strokeLinecap="round" />
      <line x1="268" y1="152" x2="268" y2="158" stroke={c.cyan} strokeWidth="2" strokeLinecap="round" />

      {/* Stick figure walking forward */}
      <g stroke={c.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Back leg lifting */}
        <path d="M114 156 L92 188 L76 208" />
        {/* Front leg striding */}
        <path d="M114 156 L142 186 L154 213" />
        <path d="M148 213 L164 213" />
        <path d="M114 156 L124 108" />
        {/* Swinging arms */}
        <path d="M122 120 L152 134 L170 124" />
        <path d="M120 122 L92 138" />
        <circle cx="128" cy="84" r="17" fill={c.fill} />
        <circle cx="135" cy="82" r="2" fill={c.ink} stroke="none" />
        <path d="M132 90 C136 93, 140 92, 142 89" strokeWidth="1.8" />
      </g>

      <text
        x="22"
        y="238"
        fill={c.soft}
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "10px",
          letterSpacing: "0.14em",
        }}
      >
        FIG.06 — NEXT CHAPTER
      </text>
    </motion.svg>
  );
}

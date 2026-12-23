"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Original hero SVG artwork directly inspired by the user's GLITCH 1.0 poster
 * fused with dsudevhack3.tech's stacked isometric 3D block aesthetic:
 * - Warped monochrome checkerboard emblem backdrop
 * - Bunting pennant flags across top-left
 * - Bold chunky stacked GL / IT / CH blocks in 3D isometric cream/orange/black
 * - Pixel "HACK TILL DAWN" ribbon
 * - Playful stick-figure coders (laptop, headphones, sofa, lying down, waving cap)
 * - Analog clock, sparkles, comic "!!!" rays, yellow prize starburst, navy CMRIT pill
 */
export default function PosterHeroArt({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-full max-w-[540px] mx-auto select-none ${className}`}
    >
      <svg
        viewBox="0 0 540 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="GLITCH 2.0 illustration featuring stacked block letters, warped checkerboard backdrop, stick-figure coders, bunting flags, and hackathon icons"
      >
        <defs>
          <clipPath id="checkerCircle">
            <rect x="34" y="28" width="472" height="472" rx="48" />
          </clipPath>
          <pattern id="warpedCheck" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-12) skewX(14)">
            <rect width="56" height="56" fill="#FFFFFF" />
            <rect width="28" height="28" fill="#E3E3E3" />
            <rect x="28" y="28" width="28" height="28" fill="#E3E3E3" />
          </pattern>
        </defs>

        {/* Hard neo-brutalist offset card backing */}
        <rect x="44" y="38" width="472" height="472" rx="48" fill="#1A1A1A" />

        {/* Warped Checkerboard Poster Frame */}
        <g clipPath="url(#checkerCircle)">
          <rect x="34" y="28" width="472" height="472" fill="url(#warpedCheck)" />
          {/* Subtle radial wave rings evoking last year's optical-illusion poster */}
          <ellipse cx="270" cy="260" rx="260" ry="180" stroke="#1A1A1A" strokeWidth="1.5" strokeOpacity="0.12" fill="none" />
          <ellipse cx="270" cy="260" rx="190" ry="125" stroke="#1A1A1A" strokeWidth="1.5" strokeOpacity="0.12" fill="none" />
          {/* Warm orange/yellow ambient corner glow matching dsudevhack3 */}
          <circle cx="445" cy="95" r="110" fill="#FBBF24" opacity="0.24" />
          <circle cx="95" cy="435" r="95" fill="#BFA6C3" opacity="0.16" />
        </g>
        <rect x="34" y="28" width="472" height="472" rx="48" stroke="#1A1A1A" strokeWidth="4" />

        {/* Top-left Bunting Pennant Flags (from poster) */}
        <motion.g
          initial={{ rotate: -3 }}
          animate={{ rotate: [ -3, 1.5, -3 ] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "34px 66px" }}
        >
          <path d="M24 62 Q105 94 178 44" stroke="#1A1A1A" strokeWidth="3" fill="none" strokeLinecap="round" />
          <polygon points="44,69 62,74 49,96" fill="#1A1A1A" />
          <polygon points="72,77 92,80 79,104" fill="#BFA6C3" stroke="#1A1A1A" strokeWidth="2" />
          <polygon points="103,77 123,74 114,99" fill="#1A1A1A" />
          <polygon points="133,69 152,61 147,87" fill="#FBBF24" stroke="#1A1A1A" strokeWidth="2" />
        </motion.g>

        {/* Sunny Yellow Starburst Prize Badge (top-right, homage to poster) */}
        <motion.g
          initial={{ rotate: 10 }}
          animate={{ rotate: [10, 14, 10], scale: [1, 1.04, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "442px 112px" }}
        >
          <circle cx="442" cy="112" r="52" fill="#1A1A1A" transform="translate(4,4)" />
          <circle cx="442" cy="112" r="52" fill="#FBBF24" stroke="#1A1A1A" strokeWidth="3.2" />
          <circle cx="442" cy="112" r="44" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeDasharray="5 5" />
          <text x="442" y="102" textAnchor="middle" fill="#1A1A1A" fontSize="13" fontWeight="900" fontFamily="var(--font-outfit), sans-serif">
            JAN 2027
          </text>
          <text x="442" y="121" textAnchor="middle" fill="#D63E26" fontSize="17" fontWeight="900" fontFamily="var(--font-caprasimo), serif">
            24 HRS
          </text>
          <text x="442" y="137" textAnchor="middle" fill="#1A1A1A" fontSize="10" fontWeight="800" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="1.2">
            EDITION 02
          </text>
        </motion.g>

        {/* Navy Venue Pill Badge (left side, homage to poster) */}
        <g transform="rotate(-7 88 232)">
          <rect x="28" y="214" width="118" height="44" rx="14" fill="#1A1A1A" transform="translate(4,4)" />
          <rect x="28" y="214" width="118" height="44" rx="14" fill="#144272" stroke="#1A1A1A" strokeWidth="3" />
          <text x="87" y="232" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontWeight="800" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="1.2">
            EVENT VENUE
          </text>
          <text x="87" y="249" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily="var(--font-caprasimo), serif">
            CMRIT
          </text>
        </g>

        {/* Stacked Chunky Isometric Block Letters: GL / IT / CH */}
        <g transform="translate(152, 86)">
          {/* Row 1: GL */}
          <g>
            <rect x="10" y="10" width="224" height="86" rx="18" fill="#BFA6C3" stroke="#1A1A1A" strokeWidth="3.5" />
            <rect x="0" y="0" width="224" height="86" rx="18" fill="#1A1A1A" stroke="#1A1A1A" strokeWidth="3" />
            <text
              x="112"
              y="66"
              textAnchor="middle"
              fill="#FAF6E8"
              fontSize="74"
              fontWeight="900"
              letterSpacing="8"
              fontFamily="var(--font-caprasimo), serif"
            >
              GL
            </text>
          </g>

          {/* Row 2: IT */}
          <g transform="translate(14, 96)">
            <rect x="10" y="10" width="224" height="86" rx="18" fill="#FBBF24" stroke="#1A1A1A" strokeWidth="3.5" />
            <rect x="0" y="0" width="224" height="86" rx="18" fill="#1A1A1A" stroke="#1A1A1A" strokeWidth="3" />
            <text
              x="112"
              y="66"
              textAnchor="middle"
              fill="#FAF6E8"
              fontSize="74"
              fontWeight="900"
              letterSpacing="12"
              fontFamily="var(--font-caprasimo), serif"
            >
              IT
            </text>
          </g>

          {/* Row 3: CH */}
          <g transform="translate(-8, 192)">
            <rect x="10" y="10" width="224" height="86" rx="18" fill="#F489A3" stroke="#1A1A1A" strokeWidth="3.5" />
            <rect x="0" y="0" width="224" height="86" rx="18" fill="#1A1A1A" stroke="#1A1A1A" strokeWidth="3" />
            <text
              x="112"
              y="66"
              textAnchor="middle"
              fill="#FAF6E8"
              fontSize="74"
              fontWeight="900"
              letterSpacing="6"
              fontFamily="var(--font-caprasimo), serif"
            >
              CH
            </text>
          </g>

          {/* Floating "2.0" sticker pill overlapping bottom-right of CH */}
          <g transform="rotate(-11 236 244)">
            <rect x="190" y="218" width="90" height="46" rx="14" fill="#1A1A1A" transform="translate(4,4)" />
            <rect x="190" y="218" width="90" height="46" rx="14" fill="#BFA6C3" stroke="#1A1A1A" strokeWidth="3.2" />
            <text
              x="235"
              y="251"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="28"
              fontFamily="var(--font-caprasimo), serif"
            >
              2.0
            </text>
          </g>
        </g>

        {/* Pixel Banner: HACK TILL DAWN (from poster) */}
        <g transform="translate(105, 392)">
          <rect x="5" y="5" width="330" height="48" rx="10" fill="#1A1A1A" />
          <rect x="0" y="0" width="330" height="48" rx="10" fill="#FAF6E8" stroke="#1A1A1A" strokeWidth="3.2" />
          <text
            x="165"
            y="32"
            textAnchor="middle"
            fill="#1A1A1A"
            fontSize="21"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="var(--font-pixel), monospace"
          >
            HACK TILL DAWN
          </text>
        </g>

        {/* Stick Figure 1: Coder sitting on top-left of GL with headphones + laptop */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          stroke="#1A1A1A"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Head & Headphones */}
          <rect x="180" y="50" width="22" height="22" rx="7" fill="#FFFFFF" />
          <path d="M179 62 C179 44, 203 44, 203 62" fill="none" strokeWidth="2.8" />
          <circle cx="179" cy="62" r="4" fill="#BFA6C3" />
          <circle cx="203" cy="62" r="4" fill="#BFA6C3" />
          <circle cx="187" cy="60" r="1.4" fill="#1A1A1A" />
          <circle cx="195" cy="60" r="1.4" fill="#1A1A1A" />
          {/* Body + Arms + Laptop */}
          <path d="M191 72 L191 92 L209 92" fill="none" />
          <path d="M191 78 L210 86" fill="none" />
          <rect x="210" y="75" width="22" height="15" rx="2" fill="#FFFFFF" />
          <line x1="205" y1="90" x2="232" y2="90" />
        </motion.g>

        {/* Stick Figure 2: Waving Builder with Cap & Backpack (right side, iconic poster character!) */}
        <motion.g
          animate={{ rotate: [0, 3, 0] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "458px 370px" }}
          stroke="#1A1A1A"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Backpack */}
          <rect x="444" y="294" width="28" height="36" rx="8" fill="#BFA6C3" />
          {/* Head + Backwards Cap */}
          <rect x="442" y="254" width="32" height="34" rx="10" fill="#FFFFFF" />
          <path d="M442 266 Q458 242 476 264 L486 266" fill="#FBBF24" />
          {/* Eyes & big grin */}
          <circle cx="452" cy="271" r="2.2" fill="#1A1A1A" />
          <circle cx="464" cy="271" r="2.2" fill="#1A1A1A" />
          <path d="M450 279 Q458 286 466 279" fill="none" strokeWidth="2.5" />
          {/* Torso & arms waving */}
          <path d="M458 288 L458 336" fill="none" />
          <path d="M458 302 L432 288 L424 274" fill="none" />
          <path d="M458 302 L486 286 L496 270" fill="none" />
          {/* Legs */}
          <path d="M458 336 L444 374 L434 374" fill="none" />
          <path d="M458 336 L474 374 L484 374" fill="none" />
        </motion.g>

        {/* Stick Figure 3: Lying down coding on bottom-left */}
        <g stroke="#1A1A1A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="116" y="454" width="20" height="20" rx="6" fill="#FFFFFF" />
          <path d="M116 464 L76 476 L58 462" fill="none" />
          <path d="M108 466 L100 478 L124 478" fill="none" />
          <rect x="142" y="456" width="20" height="14" rx="2" fill="#FBBF24" />
          <line x1="138" y1="470" x2="165" y2="470" />
        </g>

        {/* Tilted Analog Clock (homage to 24-hour poster clock!) */}
        <motion.g
          animate={{ rotate: [-12, -8, -12] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "84px 368px" }}
        >
          <circle cx="84" cy="368" r="30" fill="#1A1A1A" transform="translate(3,4)" />
          <circle cx="84" cy="368" r="30" fill="#144272" stroke="#1A1A1A" strokeWidth="3" />
          <circle cx="84" cy="368" r="23" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.4" />
          <line x1="84" y1="368" x2="84" y2="352" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
          <line x1="84" y1="368" x2="96" y2="375" stroke="#BFA6C3" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="84" cy="368" r="3" fill="#1A1A1A" />
        </motion.g>

        {/* Comic Sparkles (✦) & Exclamation Burst (!!!) */}
        <path
          d="M126 142 Q128 158 144 160 Q128 162 126 178 Q124 162 108 160 Q124 158 126 142 Z"
          fill="#1A1A1A"
        />
        <path
          d="M424 446 Q426 458 438 460 Q426 462 424 474 Q422 462 410 460 Q422 458 424 446 Z"
          fill="#BFA6C3"
          stroke="#1A1A1A"
          strokeWidth="2"
        />
        <g transform="rotate(14 480 442)" fill="#FBBF24" stroke="#1A1A1A" strokeWidth="2.2">
          <text x="454" y="452" fontSize="34" fontWeight="900" fontFamily="var(--font-caprasimo), serif">
            !!!
          </text>
        </g>
      </svg>
    </motion.div>
  );
}

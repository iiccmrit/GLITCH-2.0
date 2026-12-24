"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Citrus Club recolored hero artwork preserving the exact GLITCH visual identity:
 * - Soft White / Lime Ivory warped checkerboard frame with Deep Purple offset backing
 * - Bunting pennant flags across top-left
 * - Stacked Ink Black GL / IT / CH panels with Lime Ivory lettering & Deep Purple/Citrus Green offsets
 * - Edition 02 Tangerine sticker pill & FEB 2027 starburst badge
 * - Stick-figure coders, miniature clock, sparkles, comic "!!!", CMRIT venue badge
 * - Functional, keyboard-accessible "HACK TILL DAWN" plate button scrolling to #about
 */
export default function PosterHeroArt({ className = "" }: { className?: string }) {
  const handleScrollToAbout = () => {
    const target = document.getElementById("about");
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-full max-w-[540px] aspect-square mx-auto select-none ${className}`}
    >
      <svg
        viewBox="0 0 540 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="GLITCH 2.0 illustration featuring stacked GL, IT, CH block panels, Edition 02 badge, February 2027 sticker, stick-figure coders, bunting flags, and analog clock"
      >
        <defs>
          <clipPath id="checkerFrame">
            <rect x="34" y="28" width="472" height="472" rx="48" />
          </clipPath>
          <pattern
            id="warpedCheckCitrus"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-12) skewX(14)"
          >
            <rect width="56" height="56" fill="#FFFDF2" />
            <rect width="28" height="28" fill="#E4E2C1" />
            <rect x="28" y="28" width="28" height="28" fill="#E4E2C1" />
          </pattern>
        </defs>

        {/* Hard neo-brutalist Deep Purple offset card backing */}
        <rect x="44" y="38" width="472" height="472" rx="48" fill="#6845A5" stroke="#202020" strokeWidth="3.5" />

        {/* Warped Checkerboard Poster Frame */}
        <g clipPath="url(#checkerFrame)">
          <rect x="34" y="28" width="472" height="472" fill="url(#warpedCheckCitrus)" />
          <ellipse cx="270" cy="260" rx="260" ry="180" stroke="#202020" strokeWidth="1.5" strokeOpacity="0.1" fill="none" />
          <ellipse cx="270" cy="260" rx="190" ry="125" stroke="#6845A5" strokeWidth="1.5" strokeOpacity="0.14" fill="none" />
          {/* Flat on-palette decorative corner shapes */}
          <circle cx="445" cy="95" r="102" fill="#B6D957" opacity="0.22" />
          <circle cx="92" cy="438" r="88" fill="#A995C8" opacity="0.2" />
        </g>
        <rect x="34" y="28" width="472" height="472" rx="48" stroke="#202020" strokeWidth="4" />

        {/* Top-left Bunting Pennant Flags */}
        <motion.g
          initial={{ rotate: -3 }}
          animate={{ rotate: [-3, 1.5, -3] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "34px 66px" }}
        >
          <path d="M24 62 Q105 94 178 44" stroke="#202020" strokeWidth="3" fill="none" strokeLinecap="round" />
          <polygon points="44,69 62,74 49,96" fill="#202020" />
          <polygon points="72,77 92,80 79,104" fill="#6845A5" stroke="#202020" strokeWidth="2" />
          <polygon points="103,77 123,74 114,99" fill="#B6D957" stroke="#202020" strokeWidth="2" />
          <polygon points="133,69 152,61 147,87" fill="#FF754B" stroke="#202020" strokeWidth="2" />
        </motion.g>

        {/* Citrus Green February 2027 / 24 HRS / Edition 02 Badge */}
        <motion.g
          initial={{ rotate: 10 }}
          animate={{ rotate: [10, 14, 10], scale: [1, 1.04, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "442px 112px" }}
        >
          <circle cx="442" cy="112" r="52" fill="#6845A5" transform="translate(4,4)" />
          <circle cx="442" cy="112" r="52" fill="#B6D957" stroke="#202020" strokeWidth="3.2" />
          <circle cx="442" cy="112" r="44" fill="none" stroke="#202020" strokeWidth="1.5" strokeDasharray="5 5" />
          <text
            x="442"
            y="101"
            textAnchor="middle"
            fill="#202020"
            fontSize="13"
            fontWeight="900"
            fontFamily="var(--font-outfit), sans-serif"
          >
            FEB 2027
          </text>
          <text
            x="442"
            y="121"
            textAnchor="middle"
            fill="#FF754B"
            stroke="#202020"
            strokeWidth="0.8"
            fontSize="17"
            fontWeight="900"
            fontFamily="var(--font-caprasimo), serif"
          >
            24 HRS
          </text>
          <text
            x="442"
            y="137"
            textAnchor="middle"
            fill="#202020"
            fontSize="10"
            fontWeight="800"
            fontFamily="var(--font-space-grotesk), sans-serif"
            letterSpacing="1.2"
          >
            EDITION 02
          </text>
        </motion.g>

        {/* Deep Purple Venue Pill Badge (left side) */}
        <g transform="rotate(-7 88 232)">
          <rect x="28" y="214" width="118" height="44" rx="14" fill="#202020" transform="translate(4,4)" />
          <rect x="28" y="214" width="118" height="44" rx="14" fill="#6845A5" stroke="#202020" strokeWidth="3" />
          <text
            x="87"
            y="232"
            textAnchor="middle"
            fill="#B6D957"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="var(--font-space-grotesk), sans-serif"
            letterSpacing="1.2"
          >
            EVENT VENUE
          </text>
          <text
            x="87"
            y="249"
            textAnchor="middle"
            fill="#FFFDF2"
            fontSize="15"
            fontWeight="900"
            fontFamily="var(--font-caprasimo), serif"
          >
            CMRIT
          </text>
        </g>

        {/* Stacked Chunky Isometric Block Panels: GL / IT / CH */}
        <g transform="translate(152, 86)">
          {/* Row 1: GL — Ink Black panel + Deep Purple offset shadow */}
          <g>
            <rect x="10" y="10" width="224" height="86" rx="18" fill="#6845A5" stroke="#202020" strokeWidth="3.5" />
            <rect x="0" y="0" width="224" height="86" rx="18" fill="#202020" stroke="#202020" strokeWidth="3" />
            <text
              x="112"
              y="66"
              textAnchor="middle"
              fill="#F1F0D5"
              fontSize="74"
              fontWeight="900"
              letterSpacing="8"
              fontFamily="var(--font-caprasimo), serif"
            >
              GL
            </text>
          </g>

          {/* Row 2: IT — Ink Black panel + Citrus Green accent offset */}
          <g transform="translate(14, 96)">
            <rect x="10" y="10" width="224" height="86" rx="18" fill="#B6D957" stroke="#202020" strokeWidth="3.5" />
            <rect x="0" y="0" width="224" height="86" rx="18" fill="#202020" stroke="#202020" strokeWidth="3" />
            <text
              x="112"
              y="66"
              textAnchor="middle"
              fill="#F1F0D5"
              fontSize="74"
              fontWeight="900"
              letterSpacing="12"
              fontFamily="var(--font-caprasimo), serif"
            >
              IT
            </text>
          </g>

          {/* Row 3: CH — Ink Black panel + Deep Purple offset shadow */}
          <g transform="translate(-8, 192)">
            <rect x="10" y="10" width="224" height="86" rx="18" fill="#6845A5" stroke="#202020" strokeWidth="3.5" />
            <rect x="0" y="0" width="224" height="86" rx="18" fill="#202020" stroke="#202020" strokeWidth="3" />
            <text
              x="112"
              y="66"
              textAnchor="middle"
              fill="#F1F0D5"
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
            <rect x="190" y="218" width="90" height="46" rx="14" fill="#202020" transform="translate(4,4)" />
            <rect x="190" y="218" width="90" height="46" rx="14" fill="#FF754B" stroke="#202020" strokeWidth="3.2" />
            <text
              x="235"
              y="251"
              textAnchor="middle"
              fill="#202020"
              fontSize="28"
              fontFamily="var(--font-caprasimo), serif"
            >
              2.0
            </text>
          </g>
        </g>

        {/* Stick Figure 1: Coder sitting on top-left of GL with headphones + laptop */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          stroke="#202020"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="180" y="50" width="22" height="22" rx="7" fill="#FFFDF2" />
          <path d="M179 62 C179 44, 203 44, 203 62" fill="none" strokeWidth="2.8" />
          <circle cx="179" cy="62" r="4" fill="#6845A5" />
          <circle cx="203" cy="62" r="4" fill="#6845A5" />
          <circle cx="187" cy="60" r="1.4" fill="#202020" />
          <circle cx="195" cy="60" r="1.4" fill="#202020" />
          <path d="M191 72 L191 92 L209 92" fill="none" />
          <path d="M191 78 L210 86" fill="none" />
          <rect x="210" y="75" width="22" height="15" rx="2" fill="#B6D957" />
          <line x1="205" y1="90" x2="232" y2="90" />
        </motion.g>

        {/* Stick Figure 2: Waving Builder with Cap & Backpack */}
        <motion.g
          animate={{ rotate: [0, 3, 0] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "458px 370px" }}
          stroke="#202020"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="444" y="294" width="28" height="36" rx="8" fill="#B6D957" />
          <rect x="442" y="254" width="32" height="34" rx="10" fill="#FFFDF2" />
          <path d="M442 266 Q458 242 476 264 L486 266" fill="#FF754B" />
          <circle cx="452" cy="271" r="2.2" fill="#202020" />
          <circle cx="464" cy="271" r="2.2" fill="#202020" />
          <path d="M450 279 Q458 286 466 279" fill="none" strokeWidth="2.5" />
          <path d="M458 288 L458 336" fill="none" />
          <path d="M458 302 L432 288 L424 274" fill="none" />
          <path d="M458 302 L486 286 L496 270" fill="none" />
          <path d="M458 336 L444 374 L434 374" fill="none" />
          <path d="M458 336 L474 374 L484 374" fill="none" />
        </motion.g>

        {/* Stick Figure 3: Lying down coding on bottom-left */}
        <g stroke="#202020" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="116" y="454" width="20" height="20" rx="6" fill="#FFFDF2" />
          <path d="M116 464 L76 476 L58 462" fill="none" />
          <path d="M108 466 L100 478 L124 478" fill="none" />
          <rect x="142" y="456" width="20" height="14" rx="2" fill="#B6D957" />
          <line x1="138" y1="470" x2="165" y2="470" />
        </g>

        {/* Tilted Analog Clock (homage to 24-hour poster clock) */}
        <motion.g
          animate={{ rotate: [-12, -8, -12] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "84px 368px" }}
        >
          <circle cx="84" cy="368" r="30" fill="#202020" transform="translate(3,4)" />
          <circle cx="84" cy="368" r="30" fill="#6845A5" stroke="#202020" strokeWidth="3" />
          <circle cx="84" cy="368" r="23" fill="#FFFDF2" stroke="#202020" strokeWidth="2.4" />
          <line x1="84" y1="368" x2="84" y2="352" stroke="#202020" strokeWidth="3" strokeLinecap="round" />
          <line x1="84" y1="368" x2="96" y2="375" stroke="#FF754B" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="84" cy="368" r="3" fill="#202020" />
        </motion.g>

        {/* Small Four-Point Sparkles & Comic Exclamation Burst */}
        <path
          d="M126 142 Q128 158 144 160 Q128 162 126 178 Q124 162 108 160 Q124 158 126 142 Z"
          fill="#6845A5"
        />
        <path
          d="M424 446 Q426 458 438 460 Q426 462 424 474 Q422 462 410 460 Q422 458 424 446 Z"
          fill="#A995C8"
          stroke="#202020"
          strokeWidth="2"
        />
        <path
          d="M472 208 L472 222 M465 215 L479 215"
          stroke="#6845A5"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M108 296 L108 308 M102 302 L114 302"
          stroke="#B6D957"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g transform="rotate(14 480 442)" fill="#FF754B" stroke="#202020" strokeWidth="2.2">
          <text
            x="454"
            y="452"
            fontSize="34"
            fontWeight="900"
            fontFamily="var(--font-caprasimo), serif"
          >
            !!!
          </text>
        </g>
      </svg>

      {/* Functional Keyboard-Accessible HACK TILL DAWN Plate Button */}
      <button
        type="button"
        onClick={handleScrollToAbout}
        aria-label="Hack Till Dawn — scroll to GLITCH 2.0 introduction"
        className="group absolute left-[19.444%] top-[72.593%] w-[61.111%] h-[8.889%] rounded-[10px] bg-soft-white border-[3px] border-ink shadow-[5px_5px_0_#6845a5] hover:bg-citrus-green hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#202020] active:translate-y-0.5 active:translate-x-0.5 active:shadow-[2px_2px_0_#202020] transition-all duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-[3px] focus-visible:outline-deep-purple focus-visible:outline-offset-2"
      >
        <svg
          viewBox="0 0 330 48"
          className="w-full h-full"
          aria-hidden="true"
        >
          <text
            x="165"
            y="32"
            textAnchor="middle"
            fill="#202020"
            fontSize="21"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="var(--font-pixel), monospace"
          >
            HACK TILL DAWN
          </text>
        </svg>
      </button>
    </motion.div>
  );
}

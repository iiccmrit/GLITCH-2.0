import React from "react";
import type { ThemeCardItem } from "@/config/event";

/**
 * Flat outlined neo-brutalist SVG icons strictly recolored to the Citrus Club palette:
 * Lime Ivory #F1F0D5, Citrus Green #B6D957, Deep Purple #6845A5,
 * Tangerine #FF754B, Ink Black #202020, Soft White #FFFDF2, Muted Purple #A995C8.
 */
export function ThemeIcon({ iconKey }: { iconKey: ThemeCardItem["iconKey"] }) {
  switch (iconKey) {
    case "ai":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none" aria-hidden="true">
          <rect x="26" y="26" width="68" height="68" rx="16" fill="#F1F0D5" stroke="#202020" strokeWidth="4" />
          <rect x="42" y="42" width="36" height="36" rx="8" fill="#6845A5" stroke="#202020" strokeWidth="3.5" />
          <circle cx="60" cy="60" r="8" fill="#B6D957" stroke="#202020" strokeWidth="3" />
          <path d="M46 26V14M60 26V12M74 26V14M46 94V106M60 94V108M74 94V106M26 46H14M26 60H12M26 74H14M94 46H106M94 60H108M94 74H106" stroke="#202020" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "agents":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none" aria-hidden="true">
          <line x1="60" y1="26" x2="28" y2="78" stroke="#202020" strokeWidth="4" />
          <line x1="60" y1="26" x2="92" y2="78" stroke="#202020" strokeWidth="4" />
          <line x1="28" y1="78" x2="92" y2="78" stroke="#202020" strokeWidth="4" strokeDasharray="6 6" />
          <circle cx="60" cy="28" r="16" fill="#6845A5" stroke="#202020" strokeWidth="4" />
          <circle cx="28" cy="80" r="15" fill="#B6D957" stroke="#202020" strokeWidth="4" />
          <circle cx="92" cy="80" r="15" fill="#A995C8" stroke="#202020" strokeWidth="4" />
          <circle cx="60" cy="28" r="5" fill="#FFFDF2" />
          <path d="M22 80H34M28 74V86" stroke="#202020" strokeWidth="3" strokeLinecap="round" />
          <path d="M86 80L91 85L99 74" stroke="#202020" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "iot":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none" aria-hidden="true">
          <path d="M32 62 C32 38, 88 38, 88 62" stroke="#202020" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 64 C44 48, 76 48, 76 64" stroke="#6845A5" strokeWidth="4" strokeLinecap="round" />
          <path d="M60 100 C36 92, 32 68, 60 56 C88 68, 84 92, 60 100 Z" fill="#B6D957" stroke="#202020" strokeWidth="4" strokeLinejoin="round" />
          <line x1="60" y1="68" x2="60" y2="98" stroke="#202020" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="60" cy="28" r="7" fill="#FF754B" stroke="#202020" strokeWidth="3.5" />
        </svg>
      );
    case "health":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none" aria-hidden="true">
          <path
            d="M60 98 C24 74, 14 48, 28 32 C40 18, 56 26, 60 36 C64 26, 80 18, 92 32 C106 48, 96 74, 60 98 Z"
            fill="#FF754B"
            stroke="#202020"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <polyline
            points="28,60 44,60 52,44 62,74 70,54 78,60 92,60"
            stroke="#FFFDF2"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case "fintech":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none" aria-hidden="true">
          <polygon points="60,16 96,36 96,80 60,102 24,80 24,36" fill="#F1F0D5" stroke="#202020" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="60,16 96,36 60,56 24,36" fill="#B6D957" stroke="#202020" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="60,56 96,36 96,80 60,102" fill="#6845A5" stroke="#202020" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="60" cy="56" r="10" fill="#FFFDF2" stroke="#202020" strokeWidth="3.5" />
        </svg>
      );
    case "open":
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none" aria-hidden="true">
          <path d="M60 18 C40 18, 28 34, 28 50 C28 64, 38 72, 42 82 H78 C82 72, 92 64, 92 50 C92 34, 80 18, 60 18 Z" fill="#B6D957" stroke="#202020" strokeWidth="4" strokeLinejoin="round" />
          <rect x="44" y="84" width="32" height="10" rx="4" fill="#A995C8" stroke="#202020" strokeWidth="3.5" />
          <rect x="48" y="96" width="24" height="9" rx="4" fill="#202020" />
          <path d="M60 6V12M20 26L26 32M100 26L94 32M12 52H20M100 52H108" stroke="#6845A5" strokeWidth="4" strokeLinecap="round" />
          <path d="M52 58 L60 44 L68 58" stroke="#202020" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

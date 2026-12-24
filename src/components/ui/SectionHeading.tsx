"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  barColor?: "ink" | "purple" | "green" | "tangerine" | "white";
  textColor?: "ink" | "soft-white" | "lime-ivory" | "purple";
  subtitle?: string;
  subtitleClassName?: string;
  align?: "center" | "left";
  onGreen?: boolean;
  className?: string;
}

const barColorClass = {
  ink: "bg-ink",
  purple: "bg-deep-purple",
  green: "bg-citrus-green",
  tangerine: "bg-tangerine",
  white: "bg-soft-white",
};

const textColorClass = {
  ink: "text-ink",
  "soft-white": "text-soft-white",
  "lime-ivory": "text-lime-ivory",
  purple: "text-deep-purple",
};

/**
 * Signature editorial section heading with animated rule, letter-spacing contraction,
 * and subtle 3D hover tilt/extrusion across the Citrus Club identity.
 */
export default function SectionHeading({
  title,
  barColor = "purple",
  textColor = "ink",
  subtitle,
  subtitleClassName = "",
  align = "center",
  onGreen = false,
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`heading-3d-stage flex flex-col ${alignClass} ${className}`}>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`block h-[5px] w-14 rounded-full mb-4 origin-center ${barColorClass[barColor]}`}
        aria-hidden="true"
      />
      <motion.h2
        initial={{ opacity: 0, letterSpacing: "0.24em", y: 14 }}
        whileInView={{ opacity: 1, letterSpacing: "0.01em", y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className={`heading-3d ${onGreen ? "heading-3d-on-green" : ""} font-display uppercase text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[0.98] cursor-default ${textColorClass[textColor]}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-3 text-base sm:text-lg font-medium max-w-2xl ${subtitleClassName}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

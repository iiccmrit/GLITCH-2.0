"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  barColor?: "black" | "white" | "orange";
  textColor?: "black" | "white" | "cream";
  subtitle?: string;
  subtitleClassName?: string;
  align?: "center" | "left";
  className?: string;
}

const barColorClass = {
  black: "bg-ink",
  white: "bg-white",
  orange: "bg-orange",
};

const textColorClass = {
  black: "text-ink",
  white: "text-white",
  cream: "text-cream",
};

/**
 * Matches dsudevhack3.tech's signature section heading reveal:
 * short horizontal bar + chunky Caprasimo uppercase title that fades in
 * while contracting its letter-spacing into place on scroll.
 */
export default function SectionHeading({
  title,
  barColor = "orange",
  textColor = "black",
  subtitle,
  subtitleClassName = "",
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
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
        className={`font-display uppercase text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[0.98] ${textColorClass[textColor]}`}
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

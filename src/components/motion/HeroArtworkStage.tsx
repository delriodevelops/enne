'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EASE_STRUCTURAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Approved monumental hero composition (600 x 300 on desktop; art-directed
 * 300 x 600 stacked architectural composition on mobile).
 * Subtle construction assembly on mount — no rotation jitter, distortion, or glow.
 */
export function HeroArtworkStage() {
  const reduced = useReducedMotion();

  return (
    <>
      {/* Desktop & tablet monumental horizontal artwork (600 x 300) */}
      <div className="hidden sm:block w-full bg-[#F5F1E8]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 600 300"
          className="w-full h-auto block max-h-[68vh]"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Composición monumental enne: cuadrado carbón perforado, círculo bermellón, cuadrado dividido en diagonal ocre y bermellón, y módulo menor perforado."
        >
          {/* Dominant perforated square */}
          <motion.path
            fill="#181818"
            fillRule="evenodd"
            d="M0 0 H300 V300 H0Z M150 40.5 A109.5 109.5 0 1 0 150 259.5 A109.5 109.5 0 1 0 150 40.5Z"
            initial={reduced ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE_STRUCTURAL }}
          />
          {/* Vermilion circle */}
          <motion.circle
            cx="450"
            cy="75"
            r="75"
            fill="#BF282D"
            initial={reduced ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EASE_STRUCTURAL }}
          />
          {/* Diagonally divided ochre / vermilion square */}
          <motion.path
            d="M300 150 H450 V300Z"
            fill="#D4A43A"
            initial={reduced ? false : { opacity: 0, x: 10, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE_STRUCTURAL }}
          />
          <motion.path
            d="M300 150 V300 H450Z"
            fill="#BF282D"
            initial={reduced ? false : { opacity: 0, x: -10, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: EASE_STRUCTURAL }}
          />
          {/* Smaller perforated square */}
          <motion.path
            fill="#181818"
            fillRule="evenodd"
            d="M450 150 H600 V300 H450Z M525 170.25 A54.75 54.75 0 1 0 525 279.75 A54.75 54.75 0 1 0 525 170.25Z"
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: EASE_STRUCTURAL }}
          />
        </svg>
      </div>

      {/* Deliberate mobile vertical composition preserving all four exact modules */}
      <div className="block sm:hidden w-full bg-[#F5F1E8]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 300 600"
          className="w-full h-auto block"
          role="img"
          aria-label="Composición monumental enne adaptada a formato vertical."
        >
          {/* Dominant perforated square spanning full width */}
          <motion.path
            fill="#181818"
            fillRule="evenodd"
            d="M0 0 H300 V300 H0Z M150 40.5 A109.5 109.5 0 1 0 150 259.5 A109.5 109.5 0 1 0 150 40.5Z"
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE_STRUCTURAL }}
          />
          {/* Vermilion circle */}
          <motion.circle
            cx="150"
            cy="375"
            r="75"
            fill="#BF282D"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE_STRUCTURAL }}
          />
          {/* Diagonally divided ochre / vermilion square */}
          <motion.path
            d="M0 450 H150 V600Z"
            fill="#D4A43A"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EASE_STRUCTURAL }}
          />
          <motion.path
            d="M0 450 V600 H150Z"
            fill="#BF282D"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE_STRUCTURAL }}
          />
          {/* Smaller perforated square */}
          <motion.path
            fill="#181818"
            fillRule="evenodd"
            d="M150 450 H300 V600 H150Z M225 470.25 A54.75 54.75 0 1 0 225 579.75 A54.75 54.75 0 1 0 225 470.25Z"
            initial={reduced ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: EASE_STRUCTURAL }}
          />
        </svg>
      </div>
    </>
  );
}

'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const ARCH_PATH = 'M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z';
const EASE_STRUCTURAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Public monumental Origin composition directly on the Caliza surface.
 * No player chrome, no timestamps, no replay button — triggers gracefully on viewport entry.
 */
export function PublicOriginSequence() {
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false);

  return (
    <motion.div
      className="w-full"
      onViewportEnter={() => setEntered(true)}
      viewport={{ once: true, amount: 0.3 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 260"
        className="w-full h-auto block"
        role="img"
        aria-label="Dos arcos n independientes se encuentran y forman el símbolo ñ."
      >
        {/* Subtle structural baseline */}
        <line
          x1="0"
          y1="216"
          x2="720"
          y2="216"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Left monumental n arch */}
        <motion.g
          initial={reduced ? { x: 300 } : { x: 80 }}
          animate={{ x: entered || reduced ? 300 : 80 }}
          transition={{ duration: 1.4, ease: EASE_STRUCTURAL }}
        >
          <path
            d={ARCH_PATH}
            transform="translate(-20 0) scale(2)"
            fill="currentColor"
          />
        </motion.g>

        {/* Right monumental n arch approaching and dissolving as tilde emerges */}
        <motion.g
          initial={reduced ? { x: 300, opacity: 0 } : { x: 520, opacity: 1 }}
          animate={{
            x: entered || reduced ? 300 : 520,
            y: entered || reduced ? -96 : 0,
            opacity: entered || reduced ? 0 : 1,
          }}
          transition={{ duration: 1.35, delay: 0.1, ease: EASE_STRUCTURAL }}
        >
          <path
            d={ARCH_PATH}
            transform="translate(-20 0) scale(2)"
            fill="currentColor"
          />
        </motion.g>

        {/* Official horizontal detached tilde in vermilion */}
        <motion.rect
          x="290"
          y="22"
          width="140"
          height="20"
          fill="#BF282D"
          initial={reduced ? { scaleX: 1, opacity: 1 } : { scaleX: 0.18, opacity: 0 }}
          animate={{
            scaleX: entered || reduced ? 1 : 0.18,
            opacity: entered || reduced ? 1 : 0,
          }}
          style={{ originX: '360px', originY: '32px' }}
          transition={{ duration: 0.9, delay: 0.85, ease: EASE_STRUCTURAL }}
        />

        {/* Subtle geometric echoes on far left and right showing original separation */}
        <motion.path
          d={ARCH_PATH}
          transform="translate(20 144) scale(0.7)"
          fill="currentColor"
          initial={reduced ? { opacity: 0.14 } : { opacity: 0 }}
          animate={{ opacity: entered || reduced ? 0.14 : 0 }}
          transition={{ duration: 0.8, delay: 1.25 }}
        />
        <motion.path
          d={ARCH_PATH}
          transform="translate(616 144) scale(0.7)"
          fill="currentColor"
          initial={reduced ? { opacity: 0.14 } : { opacity: 0 }}
          animate={{ opacity: entered || reduced ? 0.14 : 0 }}
          transition={{ duration: 0.8, delay: 1.25 }}
        />
      </svg>
    </motion.div>
  );
}

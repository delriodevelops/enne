'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_MASTER_GEOMETRY } from '@/src/brand/assets/hero-composition';
import { BRAND_COLORS } from '@/src/brand/tokens/palette';
import { MOTION_TOKENS } from '@/src/brand/tokens';

const EASE_STRUCTURAL = MOTION_TOKENS.easing.structural as [number, number, number, number];
const GEOMETRIC_DURATION = MOTION_TOKENS.durations.geometricTransform / 1000;

const REVEAL = {
  dominant: { duration: GEOMETRIC_DURATION * 0.78, delay: 0 },
  circle: { duration: GEOMETRIC_DURATION * 0.7, delay: GEOMETRIC_DURATION * 0.08 },
  divided: { duration: GEOMETRIC_DURATION * 0.72, delay: GEOMETRIC_DURATION * 0.12 },
  small: { duration: GEOMETRIC_DURATION * 0.78, delay: GEOMETRIC_DURATION * 0.22 },
} as const;

function revealTransition(key: keyof typeof REVEAL, reduced: boolean | null) {
  if (reduced) return { duration: 0 };
  return { ...REVEAL[key], ease: EASE_STRUCTURAL };
}

/**
 * Approved monumental hero composition (600 x 300 on desktop; art-directed
 * 300 x 600 stacked architectural composition on mobile).
 *
 * The artwork is always presented on its intentional Caliza ground. Modules
 * are assembled with solid-fill clip reveals — no opacity fades — and the
 * reduced-motion path renders the exact final composition immediately.
 */
export function HeroArtworkStage() {
  const reduced = useReducedMotion();
  const desktop = HERO_MASTER_GEOMETRY.desktop;
  const mobile = HERO_MASTER_GEOMETRY.mobile;

  return (
    <>
      {/* Desktop & tablet monumental horizontal artwork (600 x 300), framed
          by its intentional Caliza ground so Carbon modules remain legible
          against the dark page surface. The plate keeps the exact 2:1 ratio
          and caps at 68svh without letterboxing. */}
      <div
        className="mx-auto hidden w-full overflow-hidden p-4 sm:block"
        style={{
          backgroundColor: BRAND_COLORS.caliza,
          maxWidth: 'min(100%, calc(136svh - 32px))',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={desktop.viewBox}
          className="w-full h-auto block"
          role="img"
          aria-label="Composición monumental enne: cuadrado carbón perforado, círculo bermellón, cuadrado dividido en diagonal ocre y bermellón, y módulo menor perforado."
        >
          <defs>
            <clipPath id="hero-desktop-dominant-clip">
              <motion.rect
                x="0"
                y="0"
                height="300"
                initial={reduced ? false : { width: 90 }}
                animate={{ width: 300 }}
                transition={revealTransition('dominant', reduced)}
              />
            </clipPath>
            <clipPath id="hero-desktop-circle-clip">
              <motion.circle
                cx={desktop.circle.cx}
                cy={desktop.circle.cy}
                initial={reduced ? false : { r: 38 }}
                animate={{ r: desktop.circle.r }}
                transition={revealTransition('circle', reduced)}
              />
            </clipPath>
            <clipPath id="hero-desktop-divided-clip">
              <motion.rect
                x="300"
                y="150"
                width="150"
                initial={reduced ? false : { height: 45 }}
                animate={{ height: 150 }}
                transition={revealTransition('divided', reduced)}
              />
            </clipPath>
            <clipPath id="hero-desktop-small-clip">
              <motion.rect
                x="450"
                y="150"
                height="150"
                initial={reduced ? false : { width: 45 }}
                animate={{ width: 150 }}
                transition={revealTransition('small', reduced)}
              />
            </clipPath>
          </defs>

          {/* Intentional Caliza ground, visible in both themes */}
          <rect width="600" height="300" fill={BRAND_COLORS.caliza} />

          <g clipPath="url(#hero-desktop-dominant-clip)">
            <path
              fill={BRAND_COLORS.carbon}
              fillRule="evenodd"
              d={desktop.dominantSquare}
            />
          </g>

          <g clipPath="url(#hero-desktop-circle-clip)">
            <circle
              cx={desktop.circle.cx}
              cy={desktop.circle.cy}
              r={desktop.circle.r}
              fill={BRAND_COLORS.bermellon}
            />
          </g>

          <g clipPath="url(#hero-desktop-divided-clip)">
            <path d={desktop.ochreTriangle} fill={BRAND_COLORS.ocre} />
            <path d={desktop.vermilionTriangle} fill={BRAND_COLORS.bermellon} />
          </g>

          <g clipPath="url(#hero-desktop-small-clip)">
            <path
              fill={BRAND_COLORS.carbon}
              fillRule="evenodd"
              d={desktop.smallSquare}
            />
          </g>
        </svg>
      </div>

      {/* Art-directed mobile vertical composition (300 x 600), uniformly scaled
          inside the same Caliza ground plate. */}
      <div
        className="mx-auto block w-[min(100%,296px)] overflow-hidden p-3 sm:hidden"
        style={{ backgroundColor: BRAND_COLORS.caliza }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={mobile.viewBox}
          className="w-full h-auto block"
          role="img"
          aria-label="Composición monumental enne adaptada a formato vertical."
        >
          <defs>
            <clipPath id="hero-mobile-dominant-clip">
              <motion.rect
                x="0"
                y="0"
                height="300"
                initial={reduced ? false : { width: 90 }}
                animate={{ width: 300 }}
                transition={revealTransition('dominant', reduced)}
              />
            </clipPath>
            <clipPath id="hero-mobile-circle-clip">
              <motion.circle
                cx={mobile.circle.cx}
                cy={mobile.circle.cy}
                initial={reduced ? false : { r: 38 }}
                animate={{ r: mobile.circle.r }}
                transition={revealTransition('circle', reduced)}
              />
            </clipPath>
            <clipPath id="hero-mobile-divided-clip">
              <motion.rect
                x="0"
                y="450"
                width="150"
                initial={reduced ? false : { height: 45 }}
                animate={{ height: 150 }}
                transition={revealTransition('divided', reduced)}
              />
            </clipPath>
            <clipPath id="hero-mobile-small-clip">
              <motion.rect
                x="150"
                y="450"
                height="150"
                initial={reduced ? false : { width: 45 }}
                animate={{ width: 150 }}
                transition={revealTransition('small', reduced)}
              />
            </clipPath>
          </defs>

          {/* Intentional Caliza ground, visible in both themes */}
          <rect width="300" height="600" fill={BRAND_COLORS.caliza} />

          <g clipPath="url(#hero-mobile-dominant-clip)">
            <path
              fill={BRAND_COLORS.carbon}
              fillRule="evenodd"
              d={mobile.dominantSquare}
            />
          </g>

          <g clipPath="url(#hero-mobile-circle-clip)">
            <circle
              cx={mobile.circle.cx}
              cy={mobile.circle.cy}
              r={mobile.circle.r}
              fill={BRAND_COLORS.bermellon}
            />
          </g>

          <g clipPath="url(#hero-mobile-divided-clip)">
            <path d={mobile.ochreTriangle} fill={BRAND_COLORS.ocre} />
            <path d={mobile.vermilionTriangle} fill={BRAND_COLORS.bermellon} />
          </g>

          <g clipPath="url(#hero-mobile-small-clip)">
            <path
              fill={BRAND_COLORS.carbon}
              fillRule="evenodd"
              d={mobile.smallSquare}
            />
          </g>
        </svg>
      </div>
    </>
  );
}

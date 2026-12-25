'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ENNE_SYMBOL_ARCH_PATH } from '@/src/brand/assets/symbol';
import { BRAND_COLORS } from '@/src/brand/tokens/palette';
import { MOTION_TOKENS } from '@/src/brand/tokens';

const ARCH_PATH = ENNE_SYMBOL_ARCH_PATH;
const STRUCTURAL_BEZIER = MOTION_TOKENS.easing.structural as [number, number, number, number];

const TOTAL_MS = MOTION_TOKENS.durations.brandSignature;
const ENCOUNTER_START_MS = 600;
const SYNTHESIS_START_MS = 1400;

/**
 * Canonical symbol geometry (AGENTS.md §6, symbol.tsx):
 * viewBox 120 x 125, arch x=20..100 / y=26..104, tilde x=25 / y=7 / width=70 / height=10.
 * The arch/tilde contours below share the same clockwise perimeter orientation
 * so the second arch can morph continuously into the exact tilde silhouette.
 */
const ARCH_CONTOUR_START = { x: 20, y: 104 } as const;
const ARCH_OUTER_RIGHT = 100;
const ARCH_INNER_LEFT = 40;
const ARCH_INNER_RIGHT = 80;
const ARCH_SPRING_Y = 66;
const ARCH_BASELINE_Y = 104;
const ARCH_CENTER_X = 60;
const ARCH_OUTER_RADIUS = 40;
const ARCH_INNER_RADIUS = 20;
const TILDE = { x: 25, y: 7, width: 70, height: 10 } as const;
const CONTOUR_SAMPLES = 160;

type Point = readonly [number, number];

interface OutlineSegment {
  length: number;
  at: (t: number) => Point;
}

const ARCH_SEGMENTS: readonly OutlineSegment[] = [
  {
    length: ARCH_CONTOUR_START.y - ARCH_SPRING_Y,
    at: (t) => [ARCH_CONTOUR_START.x, ARCH_CONTOUR_START.y - 38 * t],
  },
  {
    length: Math.PI * ARCH_OUTER_RADIUS,
    at: (t) => {
      const angle = Math.PI + Math.PI * t;
      return [
        ARCH_CENTER_X + ARCH_OUTER_RADIUS * Math.cos(angle),
        ARCH_SPRING_Y + ARCH_OUTER_RADIUS * Math.sin(angle),
      ];
    },
  },
  {
    length: 38,
    at: (t) => [ARCH_OUTER_RIGHT, ARCH_SPRING_Y + 38 * t],
  },
  {
    length: 20,
    at: (t) => [ARCH_OUTER_RIGHT - 20 * t, ARCH_BASELINE_Y],
  },
  {
    length: 38,
    at: (t) => [ARCH_INNER_RIGHT, ARCH_BASELINE_Y - 38 * t],
  },
  {
    length: Math.PI * ARCH_INNER_RADIUS,
    at: (t) => {
      const angle = -Math.PI * t;
      return [
        ARCH_CENTER_X + ARCH_INNER_RADIUS * Math.cos(angle),
        ARCH_SPRING_Y + ARCH_INNER_RADIUS * Math.sin(angle),
      ];
    },
  },
  {
    length: 38,
    at: (t) => [ARCH_INNER_LEFT, ARCH_SPRING_Y + 38 * t],
  },
  {
    length: 20,
    at: (t) => [ARCH_INNER_LEFT - 20 * t, ARCH_BASELINE_Y],
  },
];

const TILDE_SEGMENTS: readonly OutlineSegment[] = [
  {
    length: TILDE.height,
    at: (t) => [TILDE.x, TILDE.y + TILDE.height - TILDE.height * t],
  },
  {
    length: TILDE.width,
    at: (t) => [TILDE.x + TILDE.width * t, TILDE.y],
  },
  {
    length: TILDE.height,
    at: (t) => [TILDE.x + TILDE.width, TILDE.y + TILDE.height * t],
  },
  {
    length: TILDE.width,
    at: (t) => [TILDE.x + TILDE.width - TILDE.width * t, TILDE.y + TILDE.height],
  },
];

function sampleContour(
  segments: readonly OutlineSegment[],
  totalSamples: number
): Point[] {
  const totalLength = segments.reduce((sum, segment) => sum + segment.length, 0);
  const rawCounts = segments.map((segment) => (segment.length / totalLength) * totalSamples);
  const counts = rawCounts.map((count) => Math.max(1, Math.floor(count)));
  let remaining = totalSamples - counts.reduce((sum, count) => sum + count, 0);
  const byRemainder = rawCounts
    .map((count, index) => ({ index, remainder: count - Math.floor(count) }))
    .sort((a, b) => b.remainder - a.remainder);
  for (let cursor = 0; remaining > 0; cursor = (cursor + 1) % byRemainder.length) {
    counts[byRemainder[cursor].index] += 1;
    remaining -= 1;
  }

  const points: Point[] = [];
  segments.forEach((segment, segmentIndex) => {
    const count = counts[segmentIndex];
    for (let step = 0; step < count; step += 1) {
      // Sample start-inclusive so every corner starts its outgoing segment and
      // the final tilde contour is the exact rectangle, not a chamfered polygon.
      points.push(segment.at(step / count));
    }
  });
  return points;
}

const ARCH_CONTOUR = sampleContour(ARCH_SEGMENTS, CONTOUR_SAMPLES);
const TILDE_CONTOUR = sampleContour(TILDE_SEGMENTS, CONTOUR_SAMPLES);

function createCubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): (x: number) => number {
  const sample = (t: number, a1: number, a2: number) => {
    const mt = 1 - t;
    return 3 * mt * mt * t * a1 + 3 * mt * t * t * a2 + t * t * t;
  };
  const slope = (t: number, a1: number, a2: number) => {
    const mt = 1 - t;
    return 3 * mt * mt * a1 + 6 * mt * t * (a2 - a1) + 3 * t * t * (1 - a2);
  };

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const currentX = sample(t, x1, x2) - x;
      if (Math.abs(currentX) < 1e-6) break;
      const currentSlope = slope(t, x1, x2);
      if (Math.abs(currentSlope) < 1e-6) break;
      t = Math.min(1, Math.max(0, t - currentX / currentSlope));
    }
    return sample(t, y1, y2);
  };
}

const easeStructural = createCubicBezier(...STRUCTURAL_BEZIER);

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function buildMorphPath(progress: number): string {
  const points = ARCH_CONTOUR.map((point, index) => {
    // Encounter endpoint of the right arch: translate(50 52) scale(0.5).
    const startX = point[0] * 0.5 + 50;
    const startY = point[1] * 0.5 + 52;
    const [targetX, targetY] = TILDE_CONTOUR[index];
    const x = startX + (targetX - startX) * progress;
    const y = startY + (targetY - startY) * progress;
    return `${x.toFixed(3)} ${y.toFixed(3)}`;
  });
  return `M${points.join('L')}Z`;
}

/**
 * Public monumental Origin composition directly on the page surface.
 * No player chrome, no timestamps, no replay button — triggers gracefully on viewport entry.
 *
 * Timeline (2400 ms brand signature):
 * 0.0 s  Origen   — two independent arches.
 * 0.6 s  Encuentro — both arches approach and meet as nn.
 * 1.4 s  Síntesis — the left arch grows to its canonical size while the right
 *                   arch rises and morphs into the horizontal tilde.
 * 2.4 s  Final    — exact canonical isotipo (120 x 125).
 */
export function PublicOriginSequence() {
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (reduced || !entered) return;

    let frame = 0;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const next = Math.min(TOTAL_MS, now - startedAt);
      setElapsed(next);
      if (next < TOTAL_MS) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [entered, reduced]);

  const time = reduced ? TOTAL_MS : elapsed;
  const finished = time >= TOTAL_MS;

  const encounterProgress = easeStructural(
    clamp01((time - ENCOUNTER_START_MS) / (SYNTHESIS_START_MS - ENCOUNTER_START_MS))
  );
  const synthesisProgress = easeStructural(
    clamp01((time - SYNTHESIS_START_MS) / (TOTAL_MS - SYNTHESIS_START_MS))
  );

  const leftTx =
    time <= ENCOUNTER_START_MS ? -8 : -8 + 18 * encounterProgress;
  const leftArchTransform =
    time < SYNTHESIS_START_MS
      ? `translate(${leftTx.toFixed(3)} 52) scale(0.5)`
      : `translate(${(10 * (1 - synthesisProgress)).toFixed(3)} ${(52 * (1 - synthesisProgress)).toFixed(3)}) scale(${(
          0.5 +
          0.5 * synthesisProgress
        ).toFixed(4)})`;

  const rightTx = 68 - 18 * encounterProgress;
  const rightArchTransform = `translate(${rightTx.toFixed(3)} 52) scale(0.5)`;
  const morphPath = buildMorphPath(synthesisProgress);

  return (
    <motion.div
      className="mx-auto w-full max-w-[560px]"
      onViewportEnter={() => setEntered(true)}
      viewport={{ once: true, amount: 0.3 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 120 125"
        className="w-full h-auto block"
        role="img"
        aria-label="Dos arcos n independientes se encuentran; uno se transforma en la tilde y forman el símbolo ñ."
      >
        {finished ? (
          <>
            {/* Exact canonical isotipo */}
            <path d={ARCH_PATH} fill="currentColor" />
            <rect
              x={TILDE.x}
              y={TILDE.y}
              width={TILDE.width}
              height={TILDE.height}
              fill={BRAND_COLORS.bermellon}
            />
          </>
        ) : (
          <>
            {/* Left arch: independent → encounter → canonical arch */}
            <path
              d={ARCH_PATH}
              fill="currentColor"
              transform={leftArchTransform}
            />

            {/* Right arch: independent → encounter → continuous geometric morph into tilde */}
            {time <= SYNTHESIS_START_MS ? (
              <path
                d={ARCH_PATH}
                fill="currentColor"
                transform={rightArchTransform}
              />
            ) : (
              <path d={morphPath} fill={BRAND_COLORS.bermellon} />
            )}
          </>
        )}
      </svg>
    </motion.div>
  );
}

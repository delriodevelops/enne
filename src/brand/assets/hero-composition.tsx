import React from 'react';
import { BRAND_COLORS } from '@/src/brand/tokens/palette';

export const HERO_VIEWBOX = '0 0 600 300';
export const HERO_MOBILE_VIEWBOX = '0 0 300 600';
export const HERO_MOBILE_ASPECT = '300 / 600';

/** Canonical hero master geometry, shared by static exports and motion staging. */
export const HERO_MASTER_GEOMETRY = {
  desktop: {
    viewBox: HERO_VIEWBOX,
    dominantSquare:
      'M0 0 H300 V300 H0Z M150 40.5 A109.5 109.5 0 1 0 150 259.5 A109.5 109.5 0 1 0 150 40.5Z',
    circle: { cx: 450, cy: 75, r: 75 },
    ochreTriangle: 'M300 150 H450 V300Z',
    vermilionTriangle: 'M300 150 V300 H450Z',
    smallSquare:
      'M450 150 H600 V300 H450Z M525 170.25 A54.75 54.75 0 1 0 525 279.75 A54.75 54.75 0 1 0 525 170.25Z',
  },
  mobile: {
    viewBox: HERO_MOBILE_VIEWBOX,
    dominantSquare:
      'M0 0 H300 V300 H0Z M150 40.5 A109.5 109.5 0 1 0 150 259.5 A109.5 109.5 0 1 0 150 40.5Z',
    circle: { cx: 150, cy: 375, r: 75 },
    ochreTriangle: 'M0 450 H150 V600Z',
    vermilionTriangle: 'M0 450 V600 H150Z',
    smallSquare:
      'M150 450 H300 V600 H150Z M225 470.25 A54.75 54.75 0 1 0 225 579.75 A54.75 54.75 0 1 0 225 470.25Z',
  },
} as const;

export interface HeroCompositionProps {
  className?: string;
  title?: string;
  preserveAspectRatio?: string;
}

export function getHeroCompositionSvgString(width = 1200): string {
  const height = Math.round(width / 2);
  const g = HERO_MASTER_GEOMETRY.desktop;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${g.viewBox}" width="${width}" height="${height}">
  <rect width="600" height="300" fill="${BRAND_COLORS.caliza}"/>
  <path fill="${BRAND_COLORS.carbon}" fill-rule="evenodd" d="${g.dominantSquare}"/>
  <circle cx="${g.circle.cx}" cy="${g.circle.cy}" r="${g.circle.r}" fill="${BRAND_COLORS.bermellon}"/>
  <path d="${g.ochreTriangle}" fill="${BRAND_COLORS.ocre}"/>
  <path d="${g.vermilionTriangle}" fill="${BRAND_COLORS.bermellon}"/>
  <path fill="${BRAND_COLORS.carbon}" fill-rule="evenodd" d="${g.smallSquare}"/>
</svg>`;
}

/**
 * Approved monumental hero composition (600 x 300 coordinate system).
 * Negative spaces use compound evenodd paths rather than painted limestone overlays.
 */
export function HeroMonumentalArtwork({
  className,
  title = 'Composición monumental enne: cuadrado perforado en carbón, círculo bermellón, cuadrado dividido en diagonal y módulo menor perforado.',
  preserveAspectRatio = 'xMidYMid meet',
}: HeroCompositionProps) {
  const g = HERO_MASTER_GEOMETRY.desktop;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={g.viewBox}
      className={className}
      preserveAspectRatio={preserveAspectRatio}
      role="img"
      aria-label={title}
    >
      {/* Dominant square with genuine circular negative space */}
      <path
        fill={BRAND_COLORS.carbon}
        fillRule="evenodd"
        d={g.dominantSquare}
      />
      {/* Vermilion circle */}
      <circle cx={g.circle.cx} cy={g.circle.cy} r={g.circle.r} fill={BRAND_COLORS.bermellon} />
      {/* Diagonally divided square */}
      <path d={g.ochreTriangle} fill={BRAND_COLORS.ocre} />
      <path d={g.vermilionTriangle} fill={BRAND_COLORS.bermellon} />
      {/* Smaller perforated square with genuine circular negative space */}
      <path
        fill={BRAND_COLORS.carbon}
        fillRule="evenodd"
        d={g.smallSquare}
      />
    </svg>
  );
}

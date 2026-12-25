import React from 'react';

export interface HeroCompositionProps {
  className?: string;
  title?: string;
  preserveAspectRatio?: string;
}

export function getHeroCompositionSvgString(width = 1200): string {
  const height = Math.round(width / 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="${width}" height="${height}">
  <rect width="600" height="300" fill="#F5F1E8"/>
  <path fill="#181818" fill-rule="evenodd" d="M0 0 H300 V300 H0Z M150 40.5 A109.5 109.5 0 1 0 150 259.5 A109.5 109.5 0 1 0 150 40.5Z"/>
  <circle cx="450" cy="75" r="75" fill="#BF282D"/>
  <path d="M300 150 H450 V300Z" fill="#D4A43A"/>
  <path d="M300 150 V300 H450Z" fill="#BF282D"/>
  <path fill="#181818" fill-rule="evenodd" d="M450 150 H600 V300 H450Z M525 170.25 A54.75 54.75 0 1 0 525 279.75 A54.75 54.75 0 1 0 525 170.25Z"/>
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
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 300"
      className={className}
      preserveAspectRatio={preserveAspectRatio}
      role="img"
      aria-label={title}
    >
      {/* Dominant square with genuine circular negative space */}
      <path
        fill="#181818"
        fillRule="evenodd"
        d="M0 0 H300 V300 H0Z M150 40.5 A109.5 109.5 0 1 0 150 259.5 A109.5 109.5 0 1 0 150 40.5Z"
      />
      {/* Vermilion circle */}
      <circle cx="450" cy="75" r="75" fill="#BF282D" />
      {/* Diagonally divided square */}
      <path d="M300 150 H450 V300Z" fill="#D4A43A" />
      <path d="M300 150 V300 H450Z" fill="#BF282D" />
      {/* Smaller perforated square with genuine circular negative space */}
      <path
        fill="#181818"
        fillRule="evenodd"
        d="M450 150 H600 V300 H450Z M525 170.25 A54.75 54.75 0 1 0 525 279.75 A54.75 54.75 0 1 0 525 170.25Z"
      />
    </svg>
  );
}

import React from 'react';
import { BRAND_COLORS } from '@/src/brand/tokens/palette';

export type WordmarkVariant = 'mono' | 'carbon' | 'caliza' | 'dual' | 'dual-inverted';

export interface EnneWordmarkProps {
  className?: string;
  height?: number;
  variant?: WordmarkVariant;
  title?: string;
}

export const ENNE_WORDMARK_E_PATH =
  'M80 40 V42 Q80 48 74 48 H18 C21 64 41 72 58 59 L70 71 C43 97 0 80 0 40 A40 40 0 0 1 80 40Z M18 32 H62 A23 23 0 0 0 18 32Z';
export const ENNE_WORDMARK_N_PATH =
  'M0 80 V40 A40 40 0 0 1 80 40 V80 H60 V40 A20 20 0 0 0 20 40 V80Z';

const E_PATH = ENNE_WORDMARK_E_PATH;
const N_PATH = ENNE_WORDMARK_N_PATH;

function resolveWordmarkColors(variant: WordmarkVariant) {
  switch (variant) {
    case 'carbon':
      return { base: BRAND_COLORS.carbon, secondN: BRAND_COLORS.carbon };
    case 'caliza':
      return { base: BRAND_COLORS.caliza, secondN: BRAND_COLORS.caliza };
    case 'dual':
      return { base: BRAND_COLORS.carbon, secondN: BRAND_COLORS.bermellon };
    case 'dual-inverted':
      return { base: BRAND_COLORS.caliza, secondN: BRAND_COLORS.bermellon };
    case 'mono':
    default:
      return { base: 'currentColor', secondN: 'currentColor' };
  }
}

export function getEnneWordmarkSvgString(
  variant: WordmarkVariant = 'carbon',
  width = 360
): string {
  const { base, secondN } = resolveWordmarkColors(variant);
  const height = Math.round((width * 110) / 360);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 110" width="${width}" height="${height}">
  <g fill-rule="evenodd">
    <path transform="translate(7 15)" d="${E_PATH}" fill="${base}"/>
    <path transform="translate(95 15)" d="${N_PATH}" fill="${base}"/>
    <path transform="translate(183 15)" d="${N_PATH}" fill="${secondN}"/>
    <path transform="translate(271 15)" d="${E_PATH}" fill="${base}"/>
  </g>
</svg>`;
}

export function EnneWordmark({
  className,
  height = 24,
  variant = 'mono',
  title = 'enne',
}: EnneWordmarkProps) {
  const { base, secondN } = resolveWordmarkColors(variant);
  const width = (height * 360) / 110;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 360 110"
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label={title}
    >
      <g fillRule="evenodd">
        <path transform="translate(7 15)" d={E_PATH} fill={base} />
        <path transform="translate(95 15)" d={N_PATH} fill={base} />
        <path transform="translate(183 15)" d={N_PATH} fill={secondN} />
        <path transform="translate(271 15)" d={E_PATH} fill={base} />
      </g>
    </svg>
  );
}

import React from 'react';
import { BRAND_COLORS } from '@/src/brand/tokens/palette';

export interface EnneSymbolProps {
  className?: string;
  size?: number | string;
  variant?: 'mono' | 'vermilion-tilde' | 'caliza' | 'carbon';
  title?: string;
}

export const ENNE_SYMBOL_ARCH_PATH =
  'M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z';

export function getEnneSymbolSvgString(
  variant: 'mono' | 'vermilion-tilde' | 'caliza' | 'carbon' = 'carbon',
  size = 240
): string {
  const archColor =
    variant === 'caliza'
      ? BRAND_COLORS.caliza
      : variant === 'carbon' || variant === 'vermilion-tilde'
        ? BRAND_COLORS.carbon
        : 'currentColor';
  const tildeColor =
    variant === 'vermilion-tilde' ? BRAND_COLORS.bermellon : archColor;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 125" width="${size}" height="${Math.round(
    (size * 125) / 120
  )}">
  <path d="${ENNE_SYMBOL_ARCH_PATH}" fill="${archColor}"/>
  <rect x="25" y="7" width="70" height="10" fill="${tildeColor}"/>
</svg>`;
}

export function EnneSymbol({
  className,
  size,
  variant = 'mono',
  title = 'Símbolo enne',
}: EnneSymbolProps) {
  const archColor =
    variant === 'caliza'
      ? BRAND_COLORS.caliza
      : variant === 'carbon' || variant === 'vermilion-tilde'
        ? BRAND_COLORS.carbon
        : 'currentColor';
  const tildeColor =
    variant === 'vermilion-tilde' ? BRAND_COLORS.bermellon : archColor;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 125"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
    >
      <path d={ENNE_SYMBOL_ARCH_PATH} fill={archColor} />
      <rect x="25" y="7" width="70" height="10" fill={tildeColor} />
    </svg>
  );
}

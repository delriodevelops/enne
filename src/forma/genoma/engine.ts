import { CULTURAL_ARCHIVE_MAP } from '@/src/brand/cultural-archive/archive';
import { GRAPHIC_PALETTES } from '@/src/brand/tokens/palette';
import { createRng, hashString } from '@/src/forma/core/prng';
import type { GenomaConfig } from '@/src/forma/core/types';

export interface GenomaRenderResult {
  svg: string;
  hashHex: string;
  inheritedRotation: number;
  ringCount: number;
  apertureRatio: number;
  frameInset: number;
}

/**
 * Generates a deterministic visual identity rooted in cultural geometry,
 * preserving structural inheritance across versions of the same identifier.
 */
export function generateGenoma(config: GenomaConfig, size = 360): GenomaRenderResult {
  const familySeed = `${config.identifier}::${config.culturalBase}::${config.engineVersion}`;
  const familyHash = hashString(familySeed);
  const familyRng = createRng(familyHash);
  const versionRng = createRng(`${familySeed}::v${config.version}`);
  const palette = GRAPHIC_PALETTES[config.palette];

  // Inherited across all versions of the same family
  const inheritedRotation = [0, 90, 180, 270][Math.floor(familyRng() * 4)];
  const primary = palette.foregrounds[0];
  const secondary = palette.foregrounds[1] ?? palette.accent;
  const tertiary = palette.foregrounds[2] ?? palette.secondary;

  // Bounded variation per version driven by capability profile
  const versionDrift = (config.version - 1) * 0.04;
  const ringCount = Math.max(
    1,
    Math.min(5, Math.round(1 + config.profile.continuity * 3 + (config.version - 1) * 0.35))
  );
  const frameInset = Math.round(12 + config.profile.precision * 14 + (versionRng() - 0.5) * 4);
  const apertureRatio = Number(
    Math.max(0.18, Math.min(0.46, 0.22 + config.profile.openness * 0.2 + versionDrift * 0.5)).toFixed(2)
  );
  const coreScale = 0.58 - ringCount * 0.045 + config.profile.modularity * 0.06;
  const corePx = 120 * Math.max(0.32, Math.min(0.72, coreScale));
  const coreOffset = (120 - corePx) / 2;

  const cultural = CULTURAL_ARCHIVE_MAP[config.culturalBase];
  const maskId = `gen-${familyHash.toString(16)}-v${config.version}`;

  const ringsMarkup: string[] = [];
  for (let i = 0; i < ringCount; i++) {
    const r = 165 - i * (16 + config.profile.precision * 4);
    const strokeW = i === 0 ? 1.5 + config.profile.precision * 2.5 : 1 + (ringCount - i) * 0.6;
    const strokeColor = i === ringCount - 1 && config.version % 2 === 0 ? secondary : primary;
    ringsMarkup.push(
      `<circle cx="180" cy="180" r="${r.toFixed(1)}" fill="none" stroke="${strokeColor}" stroke-width="${strokeW.toFixed(
        1
      )}" stroke-opacity="${(0.28 + (i / ringCount) * 0.62).toFixed(2)}"/>`
    );
  }

  // Modular corner ticks inherited from modularity profile
  const tickSize = Math.round(10 + config.profile.modularity * 14);
  const cornerMarks = [
    `M${frameInset} ${frameInset + tickSize} V${frameInset} H${frameInset + tickSize}`,
    `M${360 - frameInset - tickSize} ${frameInset} H${360 - frameInset} V${frameInset + tickSize}`,
    `M${frameInset} ${360 - frameInset - tickSize} V${360 - frameInset} H${frameInset + tickSize}`,
    `M${360 - frameInset - tickSize} ${360 - frameInset} H${360 - frameInset} V${360 - frameInset - tickSize}`,
  ]
    .map((d) => `<path d="${d}" fill="none" stroke="${tertiary}" stroke-width="2"/>`)
    .join('');

  const scaleFactor = (corePx * 2.4) / 120;
  const centerTranslate = 180 - (120 * scaleFactor) / 2;
  const innerHoleRadius = Math.round(120 * apertureRatio * 0.32);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="${size}" height="${size}">
  <rect width="360" height="360" fill="${palette.background}"/>
  ${cornerMarks}
  ${ringsMarkup.join('\n  ')}
  <g transform="translate(${centerTranslate.toFixed(2)} ${centerTranslate.toFixed(2)}) scale(${scaleFactor.toFixed(
    4
  )}) rotate(${inheritedRotation} 60 60)">
    ${cultural.renderSvg(primary, { maskPrefix: maskId })}
  </g>
  <circle cx="180" cy="180" r="${(innerHoleRadius + coreOffset * 0.08).toFixed(1)}" fill="${
    palette.background
  }" stroke="${secondary}" stroke-width="${(2 + config.version * 0.3).toFixed(1)}"/>
</svg>`;

  return {
    svg,
    hashHex: familyHash.toString(16).toUpperCase().padStart(8, '0'),
    inheritedRotation,
    ringCount,
    apertureRatio,
    frameInset,
  };
}

import { GRAPHIC_PALETTES } from '@/src/brand/tokens/palette';
import { createRng } from '@/src/forma/core/prng';
import type { ContinuidadConfig } from '@/src/forma/core/types';

function continuiousDimensions(format: ContinuidadConfig['format']) {
  if (format === 'horizontal') return { width: 960, height: 480 };
  if (format === 'vertical') return { width: 480, height: 720 };
  return { width: 640, height: 640 };
}

/**
 * Continuidad produces optical depth via concentric geometry, line frequency,
 * tangential arcs, and controlled transitions from fine lines to solid masses.
 */
export function generateContinuidadSvg(config: ContinuidadConfig): string {
  const { width, height } = continuiousDimensions(config.format);
  const palette = GRAPHIC_PALETTES[config.palette];
  const rng = createRng(`${config.seed}::continuidad::${config.mode}`);
  const primary = palette.foregrounds[0];
  const accent = palette.foregrounds[1] ?? palette.accent;
  const secondary = palette.foregrounds[2] ?? palette.secondary;
  const lines = Math.max(6, Math.min(32, Math.round(config.density)));
  const elements: string[] = [];

  if (config.mode === 'concentrico') {
    const cx = width * (0.35 + rng() * 0.3);
    const cy = height * (0.4 + rng() * 0.2);
    const maxR = Math.hypot(width, height) * 0.58;
    for (let i = 0; i < lines; i++) {
      const t = i / (lines - 1);
      const r = 18 + t * maxR;
      const strokeW = 1 + Math.pow(t, 1.4) * (12 * config.solidTransition + 2);
      const color = i % 5 === 0 ? accent : i % 7 === 0 ? secondary : primary;
      elements.push(
        `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(
          1
        )}" fill="none" stroke="${color}" stroke-width="${strokeW.toFixed(2)}"/>`
      );
    }
  } else if (config.mode === 'frecuencia') {
    const margin = 0;
    const usable = height - margin * 2;
    let y = margin;
    for (let i = 0; i < lines; i++) {
      const t = i / (lines - 1);
      const wave = 0.5 + 0.5 * Math.sin(t * Math.PI * (1.2 + rng() * 0.3));
      const thickness = 1 + wave * (18 * config.solidTransition + 3);
      const step = usable / lines;
      const color = i % 4 === 0 ? accent : primary;
      elements.push(
        `<rect x="0" y="${y.toFixed(2)}" width="${width}" height="${Math.min(
          step * 0.88,
          thickness
        ).toFixed(2)}" fill="${color}"/>`
      );
      y += step;
    }
  } else {
    // Tangential paired arcs meeting along central axes
    const cols = config.format === 'horizontal' ? 4 : 2;
    const rows = config.format === 'vertical' ? 4 : 2;
    const cellW = width / cols;
    const cellH = height / rows;
    const cell = Math.min(cellW, cellH);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ox = c * cellW + (cellW - cell) / 2;
        const oy = r * cellH + (cellH - cell) / 2;
        const flip = (r + c) % 2 === 0;
        const cx = flip ? ox : ox + cell;
        const cy = oy;
        for (let i = 1; i <= Math.max(4, Math.floor(lines / 2)); i++) {
          const frac = i / Math.max(4, Math.floor(lines / 2));
          const rad = frac * cell;
          const sw = 1.2 + Math.pow(frac, 1.8) * (7 * config.solidTransition + 1);
          const color = i % 3 === 0 ? accent : primary;
          elements.push(
            `<path d="M${(cx + (flip ? rad : -rad)).toFixed(1)} ${cy.toFixed(
              1
            )} A${rad.toFixed(1)} ${rad.toFixed(1)} 0 0 ${flip ? 1 : 0} ${cx.toFixed(1)} ${(
              cy + rad
            ).toFixed(1)}" fill="none" stroke="${color}" stroke-width="${sw.toFixed(2)}"/>`
          );
        }
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="${palette.background}"/>
  <g>${elements.join('\n  ')}</g>
</svg>`;
}

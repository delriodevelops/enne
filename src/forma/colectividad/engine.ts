import { GRAPHIC_PALETTES, BRAND_COLORS } from '@/src/brand/tokens/palette';
import {
  PRIMITIVE_MAP,
  type PrimitiveId,
  type PrimitiveFamily,
} from '@/src/brand/geometry/primitives';
import { CULTURAL_ARCHIVE_MAP, type CulturalRegionId } from '@/src/brand/cultural-archive/archive';
import { createRng, pickWeighted } from '@/src/forma/core/prng';
import {
  FORMAT_DIMENSIONS,
  type ColectividadConfig,
  type ColectividadEvaluation,
  type ColectividadModule,
  type ColectividadResult,
  type OrganicityMode,
} from '@/src/forma/core/types';

function familyWeight(family: PrimitiveFamily, organicity: OrganicityMode): number {
  if (organicity === 'rigida') {
    return family === 'rigid' ? 4 : family === 'hybrid' ? 1.5 : 0.4;
  }
  if (organicity === 'curvilinea') {
    return family === 'curvilinear' ? 4 : family === 'hybrid' ? 1.8 : 0.35;
  }
  return family === 'hybrid' ? 3 : 2;
}

/**
 * Checks whether three adjacent full-row or full-col bands accidentally form
 * a horizontal/vertical black-red-ochre triband resembling a national flag.
 */
function detectFlagStripeRisk(modules: ColectividadModule[], cols: number, rows: number): boolean {
  const getCellColor = (c: number, r: number): string | null => {
    const mod = modules.find(
      (m) =>
        m.kind !== 'empty' &&
        c >= m.col &&
        c < m.col + m.span &&
        r >= m.row &&
        r < m.row + m.span
    );
    return mod ? mod.primaryColor.toUpperCase() : null;
  };

  const rowDominants: Array<string | null> = [];
  for (let r = 0; r < rows; r++) {
    const counts = new Map<string, number>();
    for (let c = 0; c < cols; c++) {
      const col = getCellColor(c, r);
      if (col) counts.set(col, (counts.get(col) ?? 0) + 1);
    }
    let best: string | null = null;
    let bestCount = 0;
    counts.forEach((n, k) => {
      if (n > bestCount) {
        best = k;
        bestCount = n;
      }
    });
    rowDominants.push(bestCount >= cols * 0.7 ? best : null);
  }

  for (let r = 0; r <= rows - 3; r++) {
    const a = rowDominants[r];
    const b = rowDominants[r + 1];
    const c = rowDominants[r + 2];
    if (
      a === BRAND_COLORS.carbon &&
      b === BRAND_COLORS.bermellon &&
      c === BRAND_COLORS.ocre
    ) {
      return true;
    }
  }
  return false;
}

function chooseColorAvoidingStripe(
  paletteColors: string[],
  aboveColor: string | null,
  leftColor: string | null,
  rng: () => number
): string {
  const weights = paletteColors.map((color, idx) => {
    let w = idx === 0 ? 2.4 : idx === 1 ? 1.5 : 1.1;
    if (aboveColor === color) w *= 0.65;
    if (leftColor === color) w *= 0.75;
    if (aboveColor === BRAND_COLORS.bermellon && color === BRAND_COLORS.ocre) w *= 0.35;
    return { value: color, weight: w };
  });
  return pickWeighted(weights, rng);
}

function evaluateComposition(
  modules: ColectividadModule[],
  config: ColectividadConfig,
  cols: number,
  rows: number
): ColectividadEvaluation {
  const families = new Set<string>();
  let emptyCells = 0;
  let dominantCount = 0;
  const totalCells = cols * rows;

  for (const mod of modules) {
    if (mod.kind === 'empty') {
      emptyCells += mod.span * mod.span;
    } else {
      families.add(mod.kind === 'primitive' ? `p:${mod.primitiveId}` : `c:${mod.culturalId}`);
      if (mod.span > 1) dominantCount += 1;
    }
  }

  const emptyRatio = totalCells > 0 ? emptyCells / totalCells : 0;
  const flagStripeRisk = detectFlagStripeRisk(modules, cols, rows);

  let score = 100;
  score -= Math.abs(emptyRatio - config.negativeSpace) * 95;
  if (families.size > config.maxFamilies) score -= (families.size - config.maxFamilies) * 22;
  if (families.size < Math.min(2, config.maxFamilies)) score -= 18;
  if (flagStripeRisk) score -= 70;
  if (config.multiscale && dominantCount === 0 && cols >= 4 && rows >= 4) score -= 24;
  if (config.multiscale && dominantCount >= 1) score += 8;

  // Reward adjacent repetition / shared color clusters rather than noisy scattering
  let adjacentHarmony = 0;
  for (let i = 0; i < modules.length; i++) {
    const a = modules[i];
    if (a.kind === 'empty') continue;
    for (let j = i + 1; j < modules.length; j++) {
      const b = modules[j];
      if (b.kind === 'empty') continue;
      const touchingHoriz =
        (a.col + a.span === b.col || b.col + b.span === a.col) &&
        a.row < b.row + b.span &&
        b.row < a.row + a.span;
      const touchingVert =
        (a.row + a.span === b.row || b.row + b.span === a.row) &&
        a.col < b.col + b.span &&
        b.col < a.col + a.span;
      if ((touchingHoriz || touchingVert) && a.primaryColor === b.primaryColor) {
        adjacentHarmony += 1;
      }
    }
  }
  score += Math.min(12, adjacentHarmony * 1.5);

  return {
    uniqueFamilies: families.size,
    emptyRatio: Number(emptyRatio.toFixed(2)),
    flagStripeRisk,
    dominantCount,
    score: Math.round(Math.max(0, Math.min(100, score))),
  };
}

function generateSingleAttempt(
  config: ColectividadConfig,
  seedSuffix: string,
  lockedModules: ColectividadModule[]
): ColectividadResult {
  const baseDims = FORMAT_DIMENSIONS[config.format];
  const densityDelta = Math.round(config.density) - 4;
  const cols = Math.max(2, baseDims.cols + (config.format === 'horizontal' ? densityDelta : Math.round(densityDelta / 2)));
  const rows = Math.max(2, baseDims.rows + (config.format === 'vertical' ? densityDelta : Math.round(densityDelta / 2)));
  const cellSize = baseDims.cellSize;

  const rng = createRng(`${config.seed}::${seedSuffix}`);
  const palette = GRAPHIC_PALETTES[config.palette];

  // Select bounded subset of active shape families for this composition
  const availablePrimitives: PrimitiveId[] =
    config.enabledFamilies.length > 0 ? config.enabledFamilies : ['solid-circle', 'perforated-square'];
  const weightedPool = availablePrimitives.map((id) => ({
    value: id,
    weight: familyWeight(PRIMITIVE_MAP[id].family, config.organicity),
  }));

  const chosenPrimitives: PrimitiveId[] = [];
  const cap = Math.max(1, Math.min(6, config.maxFamilies));
  let guard = 0;
  while (chosenPrimitives.length < Math.min(cap, availablePrimitives.length) && guard < 40) {
    const candidate = pickWeighted(weightedPool, rng);
    if (!chosenPrimitives.includes(candidate)) chosenPrimitives.push(candidate);
    guard++;
  }

  const culturalPool: CulturalRegionId[] = config.includeCultural;

  // Occupancy grid
  const occupied = new Uint8Array(cols * rows);
  const modules: ColectividadModule[] = [];

  // Reapply locked modules first
  for (const locked of lockedModules) {
    if (!locked.locked) continue;
    if (locked.col + locked.span > cols || locked.row + locked.span > rows) continue;
    modules.push({ ...locked });
    for (let dr = 0; dr < locked.span; dr++) {
      for (let dc = 0; dc < locked.span; dc++) {
        occupied[(locked.row + dr) * cols + (locked.col + dc)] = 1;
      }
    }
  }

  const markOccupied = (col: number, row: number, span: number) => {
    for (let dr = 0; dr < span; dr++) {
      for (let dc = 0; dc < span; dc++) {
        occupied[(row + dr) * cols + (col + dc)] = 1;
      }
    }
  };

  const canPlace = (col: number, row: number, span: number) => {
    if (col + span > cols || row + span > rows) return false;
    for (let dr = 0; dr < span; dr++) {
      for (let dc = 0; dc < span; dc++) {
        if (occupied[(row + dr) * cols + (col + dc)] === 1) return false;
      }
    }
    return true;
  };

  // Optional dominant 2x2 modules for multiscale hierarchy
  const maxDominant = config.multiscale && cols >= 4 && rows >= 4 ? Math.max(1, Math.floor((cols * rows) / 14)) : 0;
  let placedDominant = 0;
  for (let i = 0; i < maxDominant * 5 && placedDominant < maxDominant; i++) {
    const c = Math.floor(rng() * (cols - 1));
    const r = Math.floor(rng() * (rows - 1));
    if (!canPlace(c, r, 2)) continue;
    const isCultural = culturalPool.length > 0 && rng() < 0.25;
    const primaryColor = chooseColorAvoidingStripe(palette.foregrounds, null, null, rng);
    const secondaryColor =
      palette.foregrounds.find((fc) => fc !== primaryColor) ?? palette.accent;
    const rot = ([0, 90, 180, 270] as const)[Math.floor(rng() * 4)];
    modules.push({
      id: `m-${c}-${r}-2`,
      col: c,
      row: r,
      span: 2,
      rotation: rot,
      kind: isCultural ? 'cultural' : 'primitive',
      primitiveId: isCultural
        ? undefined
        : chosenPrimitives[Math.floor(rng() * chosenPrimitives.length)],
      culturalId: isCultural
        ? culturalPool[Math.floor(rng() * culturalPool.length)]
        : undefined,
      primaryColor,
      secondaryColor,
      locked: false,
    });
    markOccupied(c, r, 2);
    placedDominant++;
  }

  // Fill remaining cells respecting symmetry and target negative space
  const cellMap = new Map<string, ColectividadModule>();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (occupied[r * cols + c] === 1) continue;

      let mirror: ColectividadModule | undefined;
      if (config.symmetry === 'horizontal' && c >= Math.ceil(cols / 2)) {
        mirror = cellMap.get(`${cols - 1 - c}-${r}`);
      } else if (config.symmetry === 'vertical' && r >= Math.ceil(rows / 2)) {
        mirror = cellMap.get(`${c}-${rows - 1 - r}`);
      } else if (config.symmetry === 'radial' && (c >= Math.ceil(cols / 2) || r >= Math.ceil(rows / 2))) {
        mirror = cellMap.get(`${cols - 1 - c}-${rows - 1 - r}`);
      }

      if (mirror) {
        const rotOffset = config.symmetry === 'radial' ? 180 : 90;
        const rotated = (((mirror.rotation + rotOffset) % 360) as 0 | 90 | 180 | 270);
        const mod: ColectividadModule = {
          ...mirror,
          id: `m-${c}-${r}-1`,
          col: c,
          row: r,
          rotation: mirror.kind === 'empty' ? 0 : rotated,
          locked: false,
        };
        modules.push(mod);
        cellMap.set(`${c}-${r}`, mod);
        markOccupied(c, r, 1);
        continue;
      }

      const isEmpty = rng() < config.negativeSpace;
      if (isEmpty) {
        const emptyMod: ColectividadModule = {
          id: `m-${c}-${r}-1`,
          col: c,
          row: r,
          span: 1,
          rotation: 0,
          kind: 'empty',
          primaryColor: 'transparent',
          locked: false,
        };
        modules.push(emptyMod);
        cellMap.set(`${c}-${r}`, emptyMod);
        markOccupied(c, r, 1);
        continue;
      }

      const above = cellMap.get(`${c}-${r - 1}`)?.primaryColor ?? null;
      const left = cellMap.get(`${c - 1}-${r}`)?.primaryColor ?? null;
      const primaryColor = chooseColorAvoidingStripe(palette.foregrounds, above, left, rng);
      const secondaryCandidates = palette.foregrounds.filter((fc) => fc !== primaryColor);
      const secondaryColor =
        secondaryCandidates[Math.floor(rng() * secondaryCandidates.length)] ?? palette.accent;
      const isCultural = culturalPool.length > 0 && rng() < 0.28;
      const rotation = ([0, 90, 180, 270] as const)[Math.floor(rng() * 4)];

      const mod: ColectividadModule = {
        id: `m-${c}-${r}-1`,
        col: c,
        row: r,
        span: 1,
        rotation,
        kind: isCultural ? 'cultural' : 'primitive',
        primitiveId: isCultural
          ? undefined
          : chosenPrimitives[Math.floor(rng() * chosenPrimitives.length)],
        culturalId: isCultural
          ? culturalPool[Math.floor(rng() * culturalPool.length)]
          : undefined,
        primaryColor,
        secondaryColor,
        locked: false,
      };
      modules.push(mod);
      cellMap.set(`${c}-${r}`, mod);
      markOccupied(c, r, 1);
    }
  }

  return {
    config,
    cols,
    rows,
    cellSize,
    width: cols * cellSize,
    height: rows * cellSize,
    modules,
    evaluation: evaluateComposition(modules, config, cols, rows),
  };
}

/**
 * Generates multiple internal candidates and selects the highest-scoring composition
 * satisfying explicit art-direction constraints.
 */
export function generateColectividad(
  config: ColectividadConfig,
  options?: { lockedModules?: ColectividadModule[]; candidates?: number }
): ColectividadResult {
  const locked = options?.lockedModules ?? [];
  const count = options?.candidates ?? 5;

  let best = generateSingleAttempt(config, 'c0', locked);
  for (let i = 1; i < count; i++) {
    const attempt = generateSingleAttempt(config, `c${i}`, locked);
    if (attempt.evaluation.score > best.evaluation.score) {
      best = attempt;
    }
  }
  return best;
}

/**
 * Renders a ColectividadResult to a standalone, transparent-safe SVG string.
 */
export function renderColectividadSvg(result: ColectividadResult, idPrefix = 'col'): string {
  const palette = GRAPHIC_PALETTES[result.config.palette];
  const body = result.modules
    .filter((m) => m.kind !== 'empty')
    .map((m) => {
      const x = m.col * result.cellSize;
      const y = m.row * result.cellSize;
      const scale = m.span;
      const transform = `translate(${x} ${y}) scale(${scale}) rotate(${m.rotation} 60 60)`;
      if (m.kind === 'cultural' && m.culturalId) {
        const spec = CULTURAL_ARCHIVE_MAP[m.culturalId];
        return `<g transform="${transform}">${spec.renderSvg(m.primaryColor, {
          maskPrefix: `${idPrefix}-${m.id}`,
        })}</g>`;
      }
      if (m.kind === 'primitive' && m.primitiveId) {
        const prim = PRIMITIVE_MAP[m.primitiveId];
        return `<g transform="${transform}">${prim.renderSvg(
          m.primaryColor,
          m.secondaryColor,
          `${idPrefix}-${m.id}`
        )}</g>`;
      }
      return '';
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${result.width} ${result.height}" width="${result.width}" height="${result.height}">
  <rect width="${result.width}" height="${result.height}" fill="${palette.background}"/>
  ${body}
</svg>`;
}

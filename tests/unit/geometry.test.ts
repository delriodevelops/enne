import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ENNE_SYMBOL_ARCH_PATH, getEnneSymbolSvgString } from '@/src/brand/assets/symbol';
import {
  ENNE_WORDMARK_E_PATH,
  ENNE_WORDMARK_N_PATH,
  getEnneWordmarkSvgString,
} from '@/src/brand/assets/wordmark';
import {
  HERO_MASTER_GEOMETRY,
  getHeroCompositionSvgString,
} from '@/src/brand/assets/hero-composition';
import {
  GEOMETRY_REGISTRY,
  GEOMETRY_REGISTRY_VERSION,
  getGeometryByCategory,
  getGeometryEntry,
} from '@/src/brand/geometry/registry';
import { GEOMETRIC_PRIMITIVES } from '@/src/brand/geometry/primitives';
import { CULTURAL_ARCHIVE } from '@/src/brand/cultural-archive/archive';
import { COMPUTE_FAMILY_GLYPHS } from '@/src/components/compute/ComputeVisualization';

const APPROVED_ARCH_PATH =
  'M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z';
const APPROVED_E_PATH =
  'M80 40 V42 Q80 48 74 48 H18 C21 64 41 72 58 59 L70 71 C43 97 0 80 0 40 A40 40 0 0 1 80 40Z M18 32 H62 A23 23 0 0 0 18 32Z';
const APPROVED_N_PATH = 'M0 80 V40 A40 40 0 0 1 80 40 V80 H60 V40 A20 20 0 0 0 20 40 V80Z';

describe('canonical logo geometry', () => {
  it('matches the approved AGENTS.md symbol path and proportions', () => {
    expect(ENNE_SYMBOL_ARCH_PATH).toBe(APPROVED_ARCH_PATH);
    const svg = getEnneSymbolSvgString('carbon', 120);
    expect(svg).toContain('viewBox="0 0 120 125"');
    expect(svg).toContain(`d="${APPROVED_ARCH_PATH}"`);
    expect(svg).toContain('<rect x="25" y="7" width="70" height="10"');
    expect(svg).toContain('height="125"');
  });

  it('matches the approved AGENTS.md wordmark geometry', () => {
    expect(ENNE_WORDMARK_E_PATH).toBe(APPROVED_E_PATH);
    expect(ENNE_WORDMARK_N_PATH).toBe(APPROVED_N_PATH);
    const svg = getEnneWordmarkSvgString('carbon', 360);
    expect(svg).toContain('viewBox="0 0 360 110"');
    expect(svg).toContain('width="360" height="110"');
    expect(svg).toContain('transform="translate(7 15)"');
    expect(svg).toContain('transform="translate(95 15)"');
    expect(svg).toContain('transform="translate(183 15)"');
    expect(svg).toContain('transform="translate(271 15)"');
    expect(svg.match(new RegExp(APPROVED_N_PATH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'))).toHaveLength(2);
  });

  it('keeps the app icon aligned with the canonical symbol', () => {
    const icon = fs.readFileSync(path.join(process.cwd(), 'app', 'icon.svg'), 'utf8');
    expect(icon).toContain('viewBox="0 0 120 125"');
    expect(icon).toContain(`d="${APPROVED_ARCH_PATH}"`);
    expect(icon).toContain('<rect x="25" y="7" width="70" height="10"');
  });

  it('keeps the canonical hero master paths intact in desktop and mobile layouts', () => {
    expect(HERO_MASTER_GEOMETRY.desktop.dominantSquare).toBe(HERO_MASTER_GEOMETRY.mobile.dominantSquare);
    const svg = getHeroCompositionSvgString(600);
    expect(svg).toContain('viewBox="0 0 600 300"');
    expect(svg).toContain(HERO_MASTER_GEOMETRY.desktop.dominantSquare);
    expect(svg).toContain(HERO_MASTER_GEOMETRY.desktop.smallSquare);
    expect(HERO_MASTER_GEOMETRY.mobile.smallSquare).toContain('M225 470.25');
  });
});

describe('geometry registry', () => {
  it('contains unique, complete entries across every required category', () => {
    const ids = GEOMETRY_REGISTRY.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(GEOMETRY_REGISTRY_VERSION).toBe('0.1.0');

    const categories = new Set(GEOMETRY_REGISTRY.map((entry) => entry.category));
    for (const category of [
      'brand-identity',
      'symbolic-icon',
      'functional-icon',
      'geometric-primitive',
      'cultural-master',
      'hero-master',
      'editorial-composition',
      'compute-family',
    ] as const) {
      expect(categories.has(category), category).toBe(true);
    }

    const allowedStatuses = new Set([
      'approved',
      'implemented',
      'proposed',
      'pending-approval',
      'direccion-seleccionada',
      'refinamiento-optico',
    ]);

    for (const entry of GEOMETRY_REGISTRY) {
      expect(entry.id.length).toBeGreaterThan(0);
      expect(entry.displayName.length).toBeGreaterThan(0);
      expect(entry.canonicalVector.length).toBeGreaterThan(0);
      expect(entry.viewBox).toMatch(/^0 0 \d+ \d+$/);
      expect(entry.version.length).toBeGreaterThan(0);
      expect(entry.provenance.length).toBeGreaterThan(0);
      expect(entry.allowedTransformations.length).toBeGreaterThan(0);
      expect(Object.keys(entry.structuralProportions).length).toBeGreaterThan(0);
      expect(allowedStatuses.has(entry.approvalStatus)).toBe(true);
    }
  });

  it('registers every primitive, cultural geometry and compute family exactly once', () => {
    const primitiveEntries = getGeometryByCategory('geometric-primitive');
    expect(primitiveEntries.map((entry) => entry.id).sort()).toEqual(
      GEOMETRIC_PRIMITIVES.map((primitive) => `primitive-${primitive.id}`).sort()
    );

    const culturalEntries = getGeometryByCategory('cultural-master');
    expect(culturalEntries).toHaveLength(9);
    expect(culturalEntries.map((entry) => entry.id).sort()).toEqual(
      CULTURAL_ARCHIVE.map((item) => `cultural-${item.id}`).sort()
    );

    const computeEntries = getGeometryByCategory('compute-family');
    expect(computeEntries.map((entry) => entry.id).sort()).toEqual(
      Object.keys(COMPUTE_FAMILY_GLYPHS)
        .map((family) => `compute-family-${family}`)
        .sort()
    );

    expect(getGeometryByCategory('symbolic-icon')).toHaveLength(6);
    expect(getGeometryByCategory('functional-icon').length).toBeGreaterThan(0);
    expect(getGeometryByCategory('hero-master')).toHaveLength(1);
    expect(getGeometryByCategory('editorial-composition').length).toBeGreaterThan(0);
  });

  it('protects approved brand entries and preserves cultural approval states', () => {
    const symbol = getGeometryEntry('enne-symbol');
    const wordmark = getGeometryEntry('enne-wordmark');
    const hero = getGeometryEntry('hero-monumental');
    expect(symbol?.approvalStatus).toBe('approved');
    expect(symbol?.canonicalVector).toContain(APPROVED_ARCH_PATH);
    expect(wordmark?.approvalStatus).toBe('approved');
    expect(wordmark?.canonicalVector).toContain(APPROVED_E_PATH);
    expect(wordmark?.canonicalVector).toContain(APPROVED_N_PATH);
    expect(hero?.approvalStatus).toBe('approved');
    expect(hero?.canonicalVector).toContain(HERO_MASTER_GEOMETRY.desktop.dominantSquare);

    for (const item of CULTURAL_ARCHIVE) {
      const entry = getGeometryEntry(`cultural-${item.id}`);
      expect(entry?.approvalStatus).toBe(item.status);
    }
  });

  it('preserves the canonical compute family glyph paths', () => {
    expect(COMPUTE_FAMILY_GLYPHS['dedicated-gpu'].perforatedSquare).toBe(
      'M10 10 H110 V110 H10Z M60 28 A32 32 0 1 0 60 92 A32 32 0 1 0 60 28Z'
    );
    expect(COMPUTE_FAMILY_GLYPHS['integrated-ai-workstation'].nestedDiamond).toBe(
      'M60 6 L114 60 L60 114 L6 60Z M60 32 L32 60 L60 88 L88 60Z'
    );
    expect(COMPUTE_FAMILY_GLYPHS['apple-silicon'].circle).toEqual({ cx: 60, cy: 60, r: 46 });
    expect(COMPUTE_FAMILY_GLYPHS['cpu-other'].arch).toBe(
      'M16 106 V60 A44 44 0 0 1 104 60 V106 H80 V60 A20 20 0 0 0 40 60 V106Z'
    );
  });
});

import { ENNE_SYMBOL_ARCH_PATH, getEnneSymbolSvgString } from '@/src/brand/assets/symbol';
import {
  ENNE_WORDMARK_E_PATH,
  ENNE_WORDMARK_N_PATH,
  getEnneWordmarkSvgString,
} from '@/src/brand/assets/wordmark';
import {
  HERO_MASTER_GEOMETRY,
  HERO_VIEWBOX,
  getHeroCompositionSvgString,
} from '@/src/brand/assets/hero-composition';
import {
  getSymbolicIconSvgString,
  type SymbolicIconName,
} from '@/src/brand/icons/symbolic';
import {
  GEOMETRIC_PRIMITIVES,
  type PrimitiveId,
} from '@/src/brand/geometry/primitives';
import {
  CULTURAL_ARCHIVE,
  getCulturalSvgString,
  type CulturalRegionId,
} from '@/src/brand/cultural-archive/archive';
import { COMPUTE_FAMILY_GLYPHS } from '@/src/components/compute/ComputeVisualization';
import type { HardwareFamily } from '@/src/features/compute/types';

export const GEOMETRY_REGISTRY_VERSION = '0.1.0';

export type GeometryCategory =
  | 'brand-identity'
  | 'symbolic-icon'
  | 'functional-icon'
  | 'geometric-primitive'
  | 'cultural-master'
  | 'hero-master'
  | 'editorial-composition'
  | 'compute-family';

export type GeometryApprovalStatus =
  | 'approved'
  | 'implemented'
  | 'proposed'
  | 'pending-approval'
  | 'direccion-seleccionada'
  | 'refinamiento-optico';

export interface GeometryRegistryEntry {
  id: string;
  displayName: string;
  category: GeometryCategory;
  canonicalVector: string;
  viewBox: string;
  structuralProportions: Record<string, string | number | boolean | readonly (string | number)[]>;
  allowedTransformations: readonly string[];
  version: string;
  approvalStatus: GeometryApprovalStatus;
  provenance: string;
}

const SHARED_PRIMITIVE_TRANSFORMS = [
  'uniform-scale',
  'palette-recolor',
  'rotate-90deg-increments',
] as const;

const STATIC_BRAND_TRANSFORMS = [
  'uniform-scale',
  'monochrome-palette-variants',
] as const;

const CULTURAL_TRANSFORMS = [
  'uniform-scale',
  'palette-recolor',
  'documented-parametrized-variants',
] as const;

const SYMBOLIC_ICON_LABELS: Record<SymbolicIconName, string> = {
  modelos: 'Modelos',
  forma: 'Forma',
  comunidad: 'Comunidad',
  datos: 'Datos',
  codigo: 'Código',
  investigacion: 'Investigación',
};

const FUNCTIONAL_ICONS = [
  'ArrowDown',
  'ArrowRight',
  'ArrowUpRight',
  'X',
  'Sun',
  'Moon',
  'Download',
  'Lock',
  'Unlock',
  'RefreshCw',
  'Save',
  'Trash2',
  'RotateCcw',
] as const;

const PRIMITIVE_PROPORTIONS: Record<PrimitiveId, Record<string, string | number>> = {
  'solid-circle': { center: '60,60', radius: 56, cell: 120 },
  'solid-square': { inset: 4, size: 112, cell: 120 },
  'perforated-square': { inset: 4, size: 112, holeRadius: 40.88, cell: 120 },
  'diagonal-square': { inset: 4, size: 112, split: 'diagonal', cell: 120 },
  'monumental-arch': { insetX: 12, top: 8, baseline: 112, outerRadius: 48, innerRadius: 24 },
  'orthogonal-fragment': { inset: 4, size: 112, arm: 40 },
  'equilateral-triangle': { base: 112, top: 11.5, bottom: 108.5, cell: 120 },
  'quarter-circle': { inset: 4, radius: 112, cell: 120 },
  'paired-semicircles': { inset: 4, radius: 56, cell: 120 },
  'intersecting-circles': { radius: 32.4, centers: '38.4,60 / 81.6,60', cell: 120 },
  'parallel-bars': { bars: 4, barHeight: 16, gap: 16, width: 112, cell: 120 },
  'arch-and-tilde': { arch: ENNE_SYMBOL_ARCH_PATH, tilde: 'x25 y7 w70 h10', cell: '120x120' },
};

const COMPUTE_PROPORTIONS: Record<HardwareFamily, Record<string, string | number>> = {
  'dedicated-gpu': { viewBox: 120, squareInset: 10, holeRadius: 32, center: '60,60' },
  'integrated-ai-workstation': { viewBox: 120, outerDiamond: '6..114', voidDiamond: '32..88', coreDiamond: '44..76' },
  'apple-silicon': { viewBox: 120, center: '60,60', radius: 46 },
  'cpu-other': { viewBox: 120, outerRadius: 44, innerRadius: 20, baseline: 106 },
};

const CULTURAL_PROPORTIONS: Record<CulturalRegionId, Record<string, string | number>> = {
  'pais-vasco': { cell: 120, arcs: 4, rotationStepDeg: 90, radius: 28, center: '60,60' },
  andalucia: { cell: 120, baseSquare: '4..116', star: 'octogonal', restoredDiamond: '32..88' },
  cataluna: { cell: 120, baseSquare: '4..116', petals: 4, rotationStepDeg: 90, radius: 28 },
  canarias: { cell: 120, baseSquare: '4..116', negativeTriangle: 'base 66, apex 98.105' },
  'castilla-y-leon': { cell: 120, baseSquare: '4..116', outerRadius: 56, innerRadius: 28 },
  aragon: { cell: 120, outerDiamond: '4..116', hollowDiamond: '32..88', coreDiamond: '46..74' },
  galicia: { cell: 120, arms: 3, rotationStepDeg: 120, coreRadius: 10, baseSquare: '4..116' },
  asturias: { cell: 120, petals: 6, rotationStepDeg: 60, radius: 48, baseSquare: '4..116' },
  'comunidad-valenciana': { cell: 120, baseSquare: '4..116 or 0..120', radii: '28/44/56 or 32/48/60', petalGapOptions: '0 or 2' },
};

function buildRegistry(): GeometryRegistryEntry[] {
  const entries: GeometryRegistryEntry[] = [];

  // Brand identity assets
  entries.push({
    id: 'enne-symbol',
    displayName: 'Símbolo enne',
    category: 'brand-identity',
    canonicalVector: getEnneSymbolSvgString('mono', 120),
    viewBox: '0 0 120 125',
    structuralProportions: {
      baseUnit: 10,
      outerRadius: 40,
      innerRadius: 20,
      structuralThickness: 20,
      archWidth: 80,
      tilde: 'x25 y7 w70 h10',
      verticalSeparation: 9,
      archPath: ENNE_SYMBOL_ARCH_PATH,
      renderedHeightRatio: '125/120',
    },
    allowedTransformations: [...STATIC_BRAND_TRANSFORMS, 'vermilion-tilde-variant'],
    version: '1.0.0',
    approvalStatus: 'approved',
    provenance: 'AGENTS.md §6 canonical master geometry; src/brand/assets/symbol.tsx',
  });

  entries.push({
    id: 'enne-wordmark',
    displayName: 'Logotipo enne',
    category: 'brand-identity',
    canonicalVector: getEnneWordmarkSvgString('mono', 360),
    viewBox: '0 0 360 110',
    structuralProportions: {
      baseUnit: 10,
      glyphWidth: 80,
      glyphHeight: 80,
      glyphY: 15,
      glyphX: [7, 95, 183, 271],
      ePath: ENNE_WORDMARK_E_PATH,
      nPath: ENNE_WORDMARK_N_PATH,
    },
    allowedTransformations: [...STATIC_BRAND_TRANSFORMS, 'dual-vermilion-second-n'],
    version: '1.0.0',
    approvalStatus: 'approved',
    provenance: 'AGENTS.md §7 approved wordmark geometry; src/brand/assets/wordmark.tsx',
  });

  entries.push({
    id: 'enne-app-icon',
    displayName: 'Icono de aplicación enne',
    category: 'brand-identity',
    canonicalVector:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 125"><rect width="120" height="125" fill="#F5F1E8"/><path d="M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z" fill="#181818"/><rect x="25" y="7" width="70" height="10" fill="#BF282D"/></svg>',
    viewBox: '0 0 120 125',
    structuralProportions: { background: '120x125', archPath: ENNE_SYMBOL_ARCH_PATH, tilde: 'x25 y7 w70 h10' },
    allowedTransformations: ['uniform-scale'],
    version: '1.0.0',
    approvalStatus: 'approved',
    provenance: 'AGENTS.md §6; app/icon.svg (uses canonical symbol geometry and brand palette)',
  });

  // Symbolic icons
  (Object.keys(SYMBOLIC_ICON_LABELS) as SymbolicIconName[]).forEach((name) => {
    entries.push({
      id: `symbolic-${name}`,
      displayName: SYMBOLIC_ICON_LABELS[name],
      category: 'symbolic-icon',
      canonicalVector: getSymbolicIconSvgString(name, 'currentColor', 100),
      viewBox: '0 0 100 100',
      structuralProportions: { grid: 100, inset: 5, solidMass: true },
      allowedTransformations: ['uniform-scale', 'palette-recolor'],
      version: '0.1.0',
      approvalStatus: 'implemented',
      provenance: `AGENTS.md §9.1 symbolic categories; src/brand/icons/symbolic.tsx (${name})`,
    });
  });

  // Functional icons (upstream library references)
  FUNCTIONAL_ICONS.forEach((iconName) => {
    entries.push({
      id: `functional-${iconName.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`,
      displayName: iconName,
      category: 'functional-icon',
      canonicalVector: `lucide-react::${iconName}`,
      viewBox: '0 0 24 24',
      structuralProportions: { grid: 24, strokeWidthCompact: 1.5, strokeWidthStandard: 2 },
      allowedTransformations: ['uniform-scale', 'stroke-width-approved-levels', 'currentColor'],
      version: '0.553.0',
      approvalStatus: 'implemented',
      provenance: `Upstream functional icon set lucide-react@0.553.0; used across navigation, Compute and Forma Lab`,
    });
  });

  // Geometric primitives
  GEOMETRIC_PRIMITIVES.forEach((primitive) => {
    entries.push({
      id: `primitive-${primitive.id}`,
      displayName: primitive.name,
      category: 'geometric-primitive',
      canonicalVector: primitive.renderSvg('currentColor', 'currentColor', 'preview'),
      viewBox: '0 0 120 120',
      structuralProportions: PRIMITIVE_PROPORTIONS[primitive.id],
      allowedTransformations: SHARED_PRIMITIVE_TRANSFORMS,
      version: '0.1.0',
      approvalStatus: 'implemented',
      provenance: `src/brand/geometry/primitives.ts (${primitive.family} family) — ${primitive.description}`,
    });
  });

  // Cultural master geometries
  CULTURAL_ARCHIVE.forEach((item) => {
    entries.push({
      id: `cultural-${item.id}`,
      displayName: `${item.region} — ${item.title}`,
      category: 'cultural-master',
      canonicalVector: getCulturalSvgString(item.id, 'currentColor'),
      viewBox: '0 0 120 120',
      structuralProportions: CULTURAL_PROPORTIONS[item.id],
      allowedTransformations: CULTURAL_TRANSFORMS,
      version: '0.1.0',
      approvalStatus: item.status,
      provenance: `${item.inspiration} ${item.note} — src/brand/cultural-archive/archive.ts`,
    });
  });

  // Hero master composition
  entries.push({
    id: 'hero-monumental',
    displayName: 'Composición monumental de portada',
    category: 'hero-master',
    canonicalVector: getHeroCompositionSvgString(600),
    viewBox: HERO_VIEWBOX,
    structuralProportions: {
      master: '600x300',
      mobile: '300x600',
      dominantSquare: '0..300',
      dominantHoleRadius: 109.5,
      circle: `cx ${HERO_MASTER_GEOMETRY.desktop.circle.cx} cy ${HERO_MASTER_GEOMETRY.desktop.circle.cy} r ${HERO_MASTER_GEOMETRY.desktop.circle.r}`,
      diagonalModule: '300..450 x 150..300',
      smallSquare: '450..600 x 150..300',
      smallHoleRadius: 54.75,
    },
    allowedTransformations: ['uniform-scale', 'responsive-mobile-recomposition'],
    version: '1.0.0',
    approvalStatus: 'approved',
    provenance: 'AGENTS.md §11.1 approved Monumental hero direction; src/brand/assets/hero-composition.tsx',
  });

  // Editorial compositions (referenced canonical components)
  entries.push({
    id: 'editorial-community-mural',
    displayName: 'Mural colectivo de comunidad',
    category: 'editorial-composition',
    canonicalVector:
      'source::src/components/editorial/CommunityMural.tsx#CommunityMural (desktop 1200x400, mobile 400x400 inline SVG)',
    viewBox: '0 0 1200 400',
    structuralProportions: {
      desktop: '1200x400 (6x2 dominant grid)',
      mobile: '400x400',
      dominantFocal: '400x400 plate at x200',
      palette: 'bermellon ground, caliza and carbon geometry',
    },
    allowedTransformations: ['responsive-recomposition'],
    version: '0.1.0',
    approvalStatus: 'implemented',
    provenance: 'AGENTS.md §11.5 Colectividad direction; src/components/editorial/CommunityMural.tsx',
  });

  entries.push({
    id: 'editorial-compute-conceptual-plate',
    displayName: 'Lámina conceptual de familias de hardware',
    category: 'editorial-composition',
    canonicalVector:
      'source::src/components/compute/ComputeLandingArtwork.tsx#ConceptualHardwareComposition (desktop 1200x320 inline SVG)',
    viewBox: '0 0 1200 320',
    structuralProportions: {
      width: 1200,
      height: 320,
      columns: 4,
      columnWidth: 300,
      baseline: 160,
    },
    allowedTransformations: ['uniform-scale'],
    version: '0.1.0',
    approvalStatus: 'implemented',
    provenance: 'AGENTS.md §16.4 hardware mapping; src/components/compute/ComputeLandingArtwork.tsx (conceptual illustration)',
  });

  // Compute geometric families
  (Object.keys(COMPUTE_FAMILY_GLYPHS) as HardwareFamily[]).forEach((family) => {
    const glyph = COMPUTE_FAMILY_GLYPHS[family];
    let canonicalVector = '';
    if (family === 'dedicated-gpu') {
      canonicalVector = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${glyph.viewBox}"><path fill="currentColor" fill-rule="evenodd" d="${COMPUTE_FAMILY_GLYPHS['dedicated-gpu'].perforatedSquare}"/></svg>`;
    } else if (family === 'integrated-ai-workstation') {
      canonicalVector = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${glyph.viewBox}"><path fill="currentColor" fill-rule="evenodd" d="${COMPUTE_FAMILY_GLYPHS['integrated-ai-workstation'].nestedDiamond}"/><path fill="currentColor" d="${COMPUTE_FAMILY_GLYPHS['integrated-ai-workstation'].innerDiamond}"/></svg>`;
    } else if (family === 'apple-silicon') {
      const c = COMPUTE_FAMILY_GLYPHS['apple-silicon'].circle;
      canonicalVector = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${glyph.viewBox}"><circle cx="${c.cx}" cy="${c.cy}" r="${c.r}" fill="currentColor"/></svg>`;
    } else {
      canonicalVector = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${glyph.viewBox}"><path fill="currentColor" d="${COMPUTE_FAMILY_GLYPHS['cpu-other'].arch}"/></svg>`;
    }

    entries.push({
      id: `compute-family-${family}`,
      displayName: `Familia de hardware ${family}`,
      category: 'compute-family',
      canonicalVector,
      viewBox: glyph.viewBox,
      structuralProportions: COMPUTE_PROPORTIONS[family],
      allowedTransformations: ['uniform-scale', 'color-state-by-verified-status', 'outline-state'],
      version: '0.1.0',
      approvalStatus: 'implemented',
      provenance: `AGENTS.md §16.4 mapping; src/components/compute/ComputeVisualization.tsx#HardwareGlyph`,
    });
  });

  return entries;
}

export const GEOMETRY_REGISTRY: GeometryRegistryEntry[] = buildRegistry();

export const GEOMETRY_REGISTRY_MAP: Record<string, GeometryRegistryEntry> = Object.fromEntries(
  GEOMETRY_REGISTRY.map((entry) => [entry.id, entry])
);

export function getGeometryEntry(id: string): GeometryRegistryEntry | undefined {
  return GEOMETRY_REGISTRY_MAP[id];
}

export function getGeometryByCategory(category: GeometryCategory): GeometryRegistryEntry[] {
  return GEOMETRY_REGISTRY.filter((entry) => entry.category === category);
}

import type { GraphicPaletteId } from '@/src/brand/tokens/palette';
import type { PrimitiveId } from '@/src/brand/geometry/primitives';
import type { CulturalRegionId } from '@/src/brand/cultural-archive/archive';

export type FormaFormat = 'cuadrado' | 'horizontal' | 'vertical';
export type SymmetryMode = 'ninguna' | 'horizontal' | 'vertical' | 'radial';
export type OrganicityMode = 'rigida' | 'hibrida' | 'curvilinea';

export interface ColectividadConfig {
  engineVersion: string;
  seed: string;
  palette: GraphicPaletteId;
  format: FormaFormat;
  density: number; // 1 (low) to 6 (high)
  organicity: OrganicityMode;
  symmetry: SymmetryMode;
  negativeSpace: number; // 0 to 0.65 target empty ratio
  maxFamilies: number; // 1 to 6
  enabledFamilies: PrimitiveId[];
  includeCultural: CulturalRegionId[];
  multiscale: boolean;
}

export interface ColectividadModule {
  id: string;
  col: number;
  row: number;
  span: number; // 1 = detail/base, 2 = dominant
  rotation: 0 | 90 | 180 | 270;
  kind: 'empty' | 'primitive' | 'cultural';
  primitiveId?: PrimitiveId;
  culturalId?: CulturalRegionId;
  primaryColor: string;
  secondaryColor?: string;
  locked?: boolean;
}

export interface ColectividadEvaluation {
  uniqueFamilies: number;
  emptyRatio: number;
  flagStripeRisk: boolean;
  dominantCount: number;
  score: number;
}

export interface ColectividadResult {
  config: ColectividadConfig;
  cols: number;
  rows: number;
  cellSize: number;
  width: number;
  height: number;
  modules: ColectividadModule[];
  evaluation: ColectividadEvaluation;
}

export interface GenomaCapabilityProfile {
  precision: number; // 0..1 affects grid sharpness and spacing
  continuity: number; // 0..1 affects concentric/radial repetition
  modularity: number; // 0..1 affects subdivision count
  openness: number; // 0..1 affects negative space scale
}

export interface GenomaConfig {
  engineVersion: string;
  identifier: string; // e.g. synthetic example ID
  version: number; // 1..8
  culturalBase: CulturalRegionId;
  palette: GraphicPaletteId;
  profile: GenomaCapabilityProfile;
}

export interface ContinuidadConfig {
  engineVersion: string;
  seed: string;
  palette: GraphicPaletteId;
  format: FormaFormat;
  mode: 'concentrico' | 'frecuencia' | 'tangencial';
  density: number; // 6..28 lines
  solidTransition: number; // 0..1
}

export const FORMA_ENGINE_VERSION = '0.1.0';

export const FORMAT_DIMENSIONS: Record<FormaFormat, { cols: number; rows: number; cellSize: number }> = {
  cuadrado: { cols: 6, rows: 6, cellSize: 120 },
  horizontal: { cols: 8, rows: 4, cellSize: 120 },
  vertical: { cols: 4, rows: 6, cellSize: 120 },
};

export const DEFAULT_COLECTIVIDAD_CONFIG: ColectividadConfig = {
  engineVersion: FORMA_ENGINE_VERSION,
  seed: 'enne-comunidad-01',
  palette: 'completa',
  format: 'horizontal',
  density: 4,
  organicity: 'hibrida',
  symmetry: 'ninguna',
  negativeSpace: 0.24,
  maxFamilies: 4,
  enabledFamilies: [
    'solid-circle',
    'solid-square',
    'perforated-square',
    'diagonal-square',
    'monumental-arch',
    'quarter-circle',
    'paired-semicircles',
    'orthogonal-fragment',
  ],
  includeCultural: [],
  multiscale: true,
};

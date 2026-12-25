import tokens from './tokens.json';

export { tokens as TOKENS };
export { BRAND_COLORS, PRIMARY_PALETTE, MINERAL_SCALE, GRAPHIC_PALETTES } from './palette';
export type { GraphicPaletteId, PaletteSwatch, GraphicPaletteSpec } from './palette';

export const TOKEN_VERSION = tokens.meta.version;
export const COLOR_PRIMITIVES = tokens.primitives.colors;
export const DERIVED_COLORS = tokens.primitives.derivedColors;
export const TYPOGRAPHY_TOKENS = tokens.typography;
export const SPACING_TOKENS = tokens.spacing;
export const BORDER_WIDTH_TOKENS = tokens.borderWidths;
export const RADIUS_TOKENS = tokens.radii;
export const LAYOUT_TOKENS = tokens.layout;
export const MOTION_TOKENS = tokens.motion;
export const ICON_TOKENS = tokens.icons;
export const COMPONENT_TOKENS = tokens.components;
export const SEMANTIC_TOKENS = tokens.semantic;
export const PROVISIONAL_SEMANTIC_TOKENS = tokens.provisionalSemanticTokens;

export type MineralThemeName = keyof typeof tokens.semantic;
export type SemanticTokens = (typeof tokens.semantic)['light'];

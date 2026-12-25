import tokens from './tokens.json';

export type GraphicPaletteId = 'completa' | 'bermellon' | 'ocre' | 'carbon';

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
  contrastOnCaliza: string;
  contrastOnCarbon: string;
}

/**
 * Brand and mineral colors are sourced from tokens.json.
 * Hex values must not be duplicated in components.
 */
export const BRAND_COLORS = tokens.primitives.colors;

export const PRIMARY_PALETTE: PaletteSwatch[] = [
  {
    name: 'Caliza',
    hex: tokens.primitives.colors.caliza,
    role: 'Superficie principal y luz mineral',
    contrastOnCaliza: '1.0:1',
    contrastOnCarbon: '15.8:1',
  },
  {
    name: 'Carbón',
    hex: tokens.primitives.colors.carbon,
    role: 'Tinta principal, masa y contraste',
    contrastOnCaliza: '15.8:1',
    contrastOnCarbon: '1.0:1',
  },
  {
    name: 'Bermellón',
    hex: tokens.primitives.colors.bermellon,
    role: 'Acento expresivo y acción de contribución',
    contrastOnCaliza: '5.1:1',
    contrastOnCarbon: '3.1:1',
  },
  {
    name: 'Ocre',
    hex: tokens.primitives.colors.ocre,
    role: 'Tono mineral cálido para obra gráfica',
    contrastOnCaliza: '2.0:1',
    contrastOnCarbon: '7.9:1',
  },
  {
    name: 'Hierro',
    hex: tokens.primitives.colors.hierro,
    role: 'Equilibrio neutro y estructura secundaria',
    contrastOnCaliza: '3.3:1',
    contrastOnCarbon: '4.7:1',
  },
];

export const MINERAL_SCALE: Array<{ name: string; hex: string; note: string }> = [
  { name: 'Luz', hex: tokens.primitives.colors.luz, note: 'Superficie elevada' },
  { name: 'Caliza', hex: tokens.primitives.colors.caliza, note: 'Fondo principal' },
  { name: 'Arena', hex: tokens.primitives.colors.arena, note: 'Superficie editorial' },
  { name: 'Piedra', hex: tokens.primitives.colors.piedra, note: 'División suave' },
  { name: 'Sombra', hex: tokens.primitives.colors.sombra, note: 'Bordes estructurales' },
];

export interface GraphicPaletteSpec {
  id: GraphicPaletteId;
  label: string;
  description: string;
  background: string;
  foregrounds: string[];
  accent: string;
  secondary: string;
}

export const GRAPHIC_PALETTES: Record<GraphicPaletteId, GraphicPaletteSpec> =
  tokens.graphicPalettes as Record<GraphicPaletteId, GraphicPaletteSpec>;

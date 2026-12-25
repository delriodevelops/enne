export type GraphicPaletteId = 'completa' | 'bermellon' | 'ocre' | 'carbon';

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
  contrastOnCaliza: string;
  contrastOnCarbon: string;
}

export const BRAND_COLORS = {
  luz: '#FCFAF6',
  caliza: '#F5F1E8',
  arena: '#EBE6DA',
  piedra: '#DCD5C7',
  sombra: '#C5BDAE',
  carbon: '#181818',
  bermellon: '#BF282D',
  ocre: '#D4A43A',
  hierro: '#85847E',
} as const;

export const PRIMARY_PALETTE: PaletteSwatch[] = [
  {
    name: 'Caliza',
    hex: '#F5F1E8',
    role: 'Superficie principal y luz mineral',
    contrastOnCaliza: '1.0:1',
    contrastOnCarbon: '15.8:1',
  },
  {
    name: 'Carbón',
    hex: '#181818',
    role: 'Tinta principal, masa y contraste',
    contrastOnCaliza: '15.8:1',
    contrastOnCarbon: '1.0:1',
  },
  {
    name: 'Bermellón',
    hex: '#BF282D',
    role: 'Acento expresivo y acción de contribución',
    contrastOnCaliza: '5.1:1',
    contrastOnCarbon: '3.1:1',
  },
  {
    name: 'Ocre',
    hex: '#D4A43A',
    role: 'Tono mineral cálido para obra gráfica',
    contrastOnCaliza: '2.0:1',
    contrastOnCarbon: '7.9:1',
  },
  {
    name: 'Hierro',
    hex: '#85847E',
    role: 'Equilibrio neutro y estructura secundaria',
    contrastOnCaliza: '3.3:1',
    contrastOnCarbon: '4.7:1',
  },
];

export const MINERAL_SCALE: Array<{ name: string; hex: string; note: string }> = [
  { name: 'Luz', hex: '#FCFAF6', note: 'Superficie elevada' },
  { name: 'Caliza', hex: '#F5F1E8', note: 'Fondo principal' },
  { name: 'Arena', hex: '#EBE6DA', note: 'Superficie editorial' },
  { name: 'Piedra', hex: '#DCD5C7', note: 'División suave' },
  { name: 'Sombra', hex: '#C5BDAE', note: 'Bordes estructurales' },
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

export const GRAPHIC_PALETTES: Record<GraphicPaletteId, GraphicPaletteSpec> = {
  completa: {
    id: 'completa',
    label: 'Completa',
    description: 'Carbón, bermellón, ocre y hierro sobre caliza.',
    background: BRAND_COLORS.caliza,
    foregrounds: [
      BRAND_COLORS.carbon,
      BRAND_COLORS.bermellon,
      BRAND_COLORS.ocre,
      BRAND_COLORS.hierro,
    ],
    accent: BRAND_COLORS.bermellon,
    secondary: BRAND_COLORS.ocre,
  },
  bermellon: {
    id: 'bermellon',
    label: 'Monocromo bermellón',
    description: 'Estudio cromático en bermellón y caliza.',
    background: BRAND_COLORS.caliza,
    foregrounds: [BRAND_COLORS.bermellon, '#8E1D21', '#D9565A'],
    accent: BRAND_COLORS.bermellon,
    secondary: '#8E1D21',
  },
  ocre: {
    id: 'ocre',
    label: 'Monocromo ocre',
    description: 'Estudio cromático en ocre mineral y caliza.',
    background: BRAND_COLORS.caliza,
    foregrounds: [BRAND_COLORS.ocre, '#9E751F', '#E2BD6B'],
    accent: '#9E751F',
    secondary: BRAND_COLORS.ocre,
  },
  carbon: {
    id: 'carbon',
    label: 'Monocromo carbón',
    description: 'Rigor constructivo en carbón y hierro.',
    background: BRAND_COLORS.caliza,
    foregrounds: [BRAND_COLORS.carbon, '#3E3E3B', BRAND_COLORS.hierro],
    accent: BRAND_COLORS.carbon,
    secondary: BRAND_COLORS.hierro,
  },
};

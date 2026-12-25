export type CulturalRegionId =
  | 'pais-vasco'
  | 'andalucia'
  | 'cataluna'
  | 'canarias'
  | 'castilla-y-leon'
  | 'aragon'
  | 'galicia'
  | 'asturias'
  | 'comunidad-valenciana';

export interface CulturalGeometrySpec {
  id: CulturalRegionId;
  region: string;
  title: string;
  inspiration: string;
  note: string;
  status: 'direccion-seleccionada' | 'refinamiento-optico';
  renderSvg: (
    color: string,
    options?: { maskPrefix?: string; manisesGap?: 0 | 2; edgeToEdge?: boolean }
  ) => string;
}

export const CULTURAL_ARCHIVE: CulturalGeometrySpec[] = [
  {
    id: 'pais-vasco',
    region: 'País Vasco',
    title: 'Arcos',
    inspiration: 'Geometría rotacional inspirada en el lauburu.',
    note: 'Cuatro arcos rotados alrededor de (60, 60) en pasos de 90°.',
    status: 'direccion-seleccionada',
    renderSvg: (color) =>
      `<g fill="${color}">${[0, 90, 180, 270]
        .map(
          (deg) =>
            `<path transform="rotate(${deg} 60 60)" d="M60 60 V32 A28 28 0 0 1 116 32 V60 H88 V32 A28 28 0 0 0 60 60Z"/>`
        )
        .join('')}</g>`,
  },
  {
    id: 'andalucia',
    region: 'Andalucía',
    title: 'Tesela',
    inspiration: 'Interpretación contemporánea de lacería geométrica cerámica.',
    note: 'Cuadrado base con estrella octogonal sustraída y rombo central restaurado.',
    status: 'direccion-seleccionada',
    renderSvg: (color, options) => {
      const id = options?.maskPrefix ?? 'and-mask';
      return `<defs><mask id="${id}"><rect width="120" height="120" fill="white"/><path d="M60 12 L74 26 H94 V46 L108 60 L94 74 V94 H74 L60 108 L46 94 H26 V74 L12 60 L26 46 V26 H46Z" fill="black"/><path d="M60 32 L88 60 L60 88 L32 60Z" fill="white"/></mask></defs><rect x="4" y="4" width="112" height="112" fill="${color}" mask="url(#${id})"/>`;
    },
  },
  {
    id: 'cataluna',
    region: 'Cataluña',
    title: 'Panot 28',
    inspiration: 'Módulo floral geométrico inspirado en pavimento urbano.',
    note: 'Cuatro pétalos sustraídos en 0°, 90°, 180° y 270° sobre cuadrado de 112 u.',
    status: 'direccion-seleccionada',
    renderSvg: (color, options) => {
      const id = options?.maskPrefix ?? 'cat-mask';
      const petals = [0, 90, 180, 270]
        .map(
          (deg) =>
            `<path transform="rotate(${deg} 60 60)" d="M60 60 A28 28 0 0 1 60 4 A28 28 0 0 1 60 60Z" fill="black"/>`
        )
        .join('');
      return `<defs><mask id="${id}"><rect width="120" height="120" fill="white"/>${petals}</mask></defs><rect x="4" y="4" width="112" height="112" fill="${color}" mask="url(#${id})"/>`;
    },
  },
  {
    id: 'canarias',
    region: 'Canarias',
    title: 'Vacío triangular',
    inspiration: 'Masa cuadrada perforada por un triángulo equilátero invertido.',
    note: 'Proporción exacta sobre base 112 × 112 u mediante trazado compuesto.',
    status: 'direccion-seleccionada',
    renderSvg: (color) =>
      `<path fill="${color}" fill-rule="evenodd" d="M4 4 H116 V116 H4Z M27 40.947 H93 L60 98.105Z"/>`,
  },
  {
    id: 'castilla-y-leon',
    region: 'Castilla y León',
    title: 'Profundidad',
    inspiration: 'Juego de figura y fondo en ornamentación geométrica histórica.',
    note: 'Semicírculos opuestos sustraídos y lóbulos interiores restaurados.',
    status: 'direccion-seleccionada',
    renderSvg: (color, options) => {
      const id = options?.maskPrefix ?? 'cyl-mask';
      return `<defs><mask id="${id}"><rect width="120" height="120" fill="white"/><path d="M4 4 A56 56 0 0 1 4 116Z M116 4 A56 56 0 0 0 116 116Z" fill="black"/><path d="M4 32 A28 28 0 0 1 4 88Z M116 32 A28 28 0 0 0 116 88Z" fill="white"/></mask></defs><rect x="4" y="4" width="112" height="112" fill="${color}" mask="url(#${id})"/>`;
    },
  },
  {
    id: 'aragon',
    region: 'Aragón',
    title: 'Núcleo',
    inspiration: 'Síntesis inspirada en la geometría mudéjar.',
    note: 'Marco rómbico hueco con núcleo interior sólido.',
    status: 'direccion-seleccionada',
    renderSvg: (color) =>
      `<g fill="${color}"><path fill-rule="evenodd" d="M60 4 L116 60 L60 116 L4 60Z M60 32 L32 60 L60 88 L88 60Z"/><path d="M60 46 L74 60 L60 74 L46 60Z"/></g>`,
  },
  {
    id: 'galicia',
    region: 'Galicia',
    title: 'Negativo Monumental',
    inspiration: 'Continuidad rotacional inspirada en el trisquel.',
    note: 'Tres brazos sustraídos (0°, 120°, 240°) unidos al núcleo circular de radio 10.',
    status: 'refinamiento-optico',
    renderSvg: (color, options) => {
      const id = options?.maskPrefix ?? 'gal-mask';
      const arms = [0, 120, 240]
        .map(
          (deg) =>
            `<path transform="rotate(${deg} 60 60)" d="M60 69 C39 57 34 31 49 17 C67 1 94 14 94 34 Q94 37 91 37 H79 Q76 37 76 34 C76 25 66 23 61 30 C54 38 57 47 69 53Z" fill="black"/>`
        )
        .join('');
      return `<defs><mask id="${id}"><rect width="120" height="120" fill="white"/>${arms}<circle cx="60" cy="60" r="10" fill="black"/></mask></defs><rect x="4" y="4" width="112" height="112" fill="${color}" mask="url(#${id})"/>`;
    },
  },
  {
    id: 'asturias',
    region: 'Asturias',
    title: 'Hexapétala',
    inspiration: 'Trama geométrica de simetría senaria sobre base cuadrada.',
    note: 'Seis rotaciones de 60° sustraídas del bloque de 112 × 112 u.',
    status: 'direccion-seleccionada',
    renderSvg: (color, options) => {
      const id = options?.maskPrefix ?? 'ast-mask';
      const petals = [0, 60, 120, 180, 240, 300]
        .map(
          (deg) =>
            `<path transform="rotate(${deg} 60 60)" d="M60 60 A48 48 0 0 1 60 12 A48 48 0 0 1 60 60Z" fill="black"/>`
        )
        .join('');
      return `<defs><mask id="${id}"><rect width="120" height="120" fill="white"/>${petals}</mask></defs><rect x="4" y="4" width="112" height="112" fill="${color}" mask="url(#${id})"/>`;
    },
  },
  {
    id: 'comunidad-valenciana',
    region: 'Comunidad Valenciana',
    title: 'Manises Cerámica',
    inspiration: 'Interpretación de azulejería geométrica valenciana.',
    note: 'Admite separación de pétalo de 0 o 2 unidades (por defecto: 2 u) y variante borde a borde.',
    status: 'refinamiento-optico',
    renderSvg: (color, options) => {
      const id = options?.maskPrefix ?? 'val-mask';
      const gap = options?.manisesGap ?? 2;
      const edge = options?.edgeToEdge ?? false;
      const baseOrigin = edge ? 0 : 4;
      const baseSize = edge ? 120 : 112;
      const rOuter = edge ? 60 : 56;
      const rMid = edge ? 48 : 44;
      const rInner = edge ? 32 : 28;
      const petalShift = gap === 2 ? -2 : 0;

      const corners = [0, 90, 180, 270]
        .map(
          (deg) => `<g transform="rotate(${deg} 60 60)">
            <path d="M${baseOrigin} ${baseOrigin} H${baseOrigin + rOuter} A${rOuter} ${rOuter} 0 0 1 ${baseOrigin} ${baseOrigin + rOuter}Z" fill="black"/>
            <path d="M${baseOrigin} ${baseOrigin} H${baseOrigin + rMid} A${rMid} ${rMid} 0 0 1 ${baseOrigin} ${baseOrigin + rMid}Z" fill="white"/>
            <path d="M${baseOrigin} ${baseOrigin} H${baseOrigin + rInner} A${rInner} ${rInner} 0 0 1 ${baseOrigin} ${baseOrigin + rInner}Z" fill="black"/>
            <path transform="translate(0 ${petalShift})" d="M60 58 Q42 43 60 26 Q78 43 60 58Z" fill="black"/>
          </g>`
        )
        .join('');
      return `<defs><mask id="${id}"><rect width="120" height="120" fill="white"/>${corners}</mask></defs><rect x="${baseOrigin}" y="${baseOrigin}" width="${baseSize}" height="${baseSize}" fill="${color}" mask="url(#${id})"/>`;
    },
  },
];

export const CULTURAL_ARCHIVE_MAP: Record<CulturalRegionId, CulturalGeometrySpec> =
  Object.fromEntries(CULTURAL_ARCHIVE.map((item) => [item.id, item])) as Record<
    CulturalRegionId,
    CulturalGeometrySpec
  >;

export function getCulturalSvgString(
  id: CulturalRegionId,
  color = '#181818',
  options?: { size?: number; manisesGap?: 0 | 2; edgeToEdge?: boolean }
): string {
  const spec = CULTURAL_ARCHIVE_MAP[id];
  const size = options?.size ?? 240;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${size}" height="${size}">${spec.renderSvg(
    color,
    {
      maskPrefix: `exp-${id}`,
      manisesGap: options?.manisesGap,
      edgeToEdge: options?.edgeToEdge,
    }
  )}</svg>`;
}

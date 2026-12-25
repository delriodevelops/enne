export type PrimitiveId =
  | 'solid-circle'
  | 'solid-square'
  | 'perforated-square'
  | 'diagonal-square'
  | 'monumental-arch'
  | 'orthogonal-fragment'
  | 'equilateral-triangle'
  | 'quarter-circle'
  | 'paired-semicircles'
  | 'intersecting-circles'
  | 'parallel-bars'
  | 'arch-and-tilde';

export type PrimitiveFamily = 'rigid' | 'hybrid' | 'curvilinear';

export interface PrimitiveDefinition {
  id: PrimitiveId;
  name: string;
  family: PrimitiveFamily;
  description: string;
  /** Returns valid SVG inner markup in normalized 120 x 120 coordinates */
  renderSvg: (primary: string, secondary?: string, maskPrefix?: string) => string;
}

export const GEOMETRIC_PRIMITIVES: PrimitiveDefinition[] = [
  {
    id: 'solid-circle',
    name: 'Círculo sólido',
    family: 'curvilinear',
    description: 'Unidad continua y punto de concentración óptica.',
    renderSvg: (primary) => `<circle cx="60" cy="60" r="56" fill="${primary}"/>`,
  },
  {
    id: 'solid-square',
    name: 'Cuadrado sólido',
    family: 'rigid',
    description: 'Masa ortogonal pura que estructura la retícula.',
    renderSvg: (primary) => `<rect x="4" y="4" width="112" height="112" fill="${primary}"/>`,
  },
  {
    id: 'perforated-square',
    name: 'Cuadrado perforado',
    family: 'hybrid',
    description: 'Vacío circular sustraído mediante trazado compuesto.',
    renderSvg: (primary) =>
      `<path fill="${primary}" fill-rule="evenodd" d="M4 4 H116 V116 H4Z M60 19.12 A40.88 40.88 0 1 0 60 100.88 A40.88 40.88 0 1 0 60 19.12Z"/>`,
  },
  {
    id: 'diagonal-square',
    name: 'Cuadrado en diagonal',
    family: 'rigid',
    description: 'Bipartición diagonal para tensión direccional controlada.',
    renderSvg: (primary, secondary = '#BF282D') =>
      `<path d="M4 4 H116 V116Z" fill="${primary}"/><path d="M4 4 V116 H116Z" fill="${secondary}"/>`,
  },
  {
    id: 'monumental-arch',
    name: 'Arco monumental',
    family: 'hybrid',
    description: 'Estructura base derivada del glifo n de enne.',
    renderSvg: (primary) =>
      `<path d="M12 112 V56 A48 48 0 0 1 108 56 V112 H84 V56 A24 24 0 0 0 36 56 V112Z" fill="${primary}"/>`,
  },
  {
    id: 'orthogonal-fragment',
    name: 'Fragmento ortogonal',
    family: 'rigid',
    description: 'Escuadra modular de proporción 2:1 para articulación.',
    renderSvg: (primary) =>
      `<path d="M4 4 H116 V44 H44 V116 H4Z" fill="${primary}"/>`,
  },
  {
    id: 'equilateral-triangle',
    name: 'Triángulo equilátero',
    family: 'rigid',
    description: 'Dirección limpia inscrita en la celda normalizada.',
    renderSvg: (primary) =>
      `<path d="M60 11.5 L116 108.5 H4Z" fill="${primary}"/>`,
  },
  {
    id: 'quarter-circle',
    name: 'Cuarto de círculo',
    family: 'curvilinear',
    description: 'Módulo tangencial para continuidad de curva entre celdas.',
    renderSvg: (primary) =>
      `<path d="M4 4 H116 A112 112 0 0 1 4 116Z" fill="${primary}"/>`,
  },
  {
    id: 'paired-semicircles',
    name: 'Semicírculos pareados',
    family: 'curvilinear',
    description: 'Encuentro frontal de dos mitades que definen un eje.',
    renderSvg: (primary, secondary) =>
      `<path d="M4 4 A56 56 0 0 1 4 116Z" fill="${primary}"/><path d="M116 4 A56 56 0 0 0 116 116Z" fill="${
        secondary ?? primary
      }"/>`,
  },
  {
    id: 'intersecting-circles',
    name: 'Círculos intersecados',
    family: 'curvilinear',
    description: 'Dos elementos que se encuentran con lente sustraída.',
    renderSvg: (primary, _secondary, maskPrefix = 'ic') =>
      `<defs><mask id="${maskPrefix}"><rect width="120" height="120" fill="white"/><path d="M60 35.85 A32.4 32.4 0 0 1 60 84.15 A32.4 32.4 0 0 1 60 35.85Z" fill="black"/></mask></defs><g mask="url(#${maskPrefix})" fill="${primary}"><circle cx="38.4" cy="60" r="32.4"/><circle cx="81.6" cy="60" r="32.4"/></g>`,
  },
  {
    id: 'parallel-bars',
    name: 'Barras paralelas',
    family: 'rigid',
    description: 'Frecuencia lineal y ritmo arquitectónico uniforme.',
    renderSvg: (primary) =>
      `<g fill="${primary}"><rect x="4" y="4" width="112" height="16"/><rect x="4" y="36" width="112" height="16"/><rect x="4" y="68" width="112" height="16"/><rect x="4" y="100" width="112" height="16"/></g>`,
  },
  {
    id: 'arch-and-tilde',
    name: 'Síntesis arco y tilde',
    family: 'hybrid',
    description: 'Proporción oficial del símbolo ñ en retícula de 120 unidades.',
    renderSvg: (primary, secondary) =>
      `<path d="M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z" fill="${primary}"/><rect x="25" y="7" width="70" height="10" fill="${
        secondary ?? primary
      }"/>`,
  },
];

export const PRIMITIVE_MAP: Record<PrimitiveId, PrimitiveDefinition> = Object.fromEntries(
  GEOMETRIC_PRIMITIVES.map((p) => [p.id, p])
) as Record<PrimitiveId, PrimitiveDefinition>;

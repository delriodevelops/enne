import React from 'react';
import { BRAND_COLORS } from '@/src/brand/tokens/palette';
import {
  HARDWARE_FAMILY_META,
  type HardwareFamily,
  type LiveNodeStatus,
} from '@/src/features/compute/types';

export const COMPUTE_FAMILY_GLYPHS = {
  'dedicated-gpu': {
    viewBox: '0 0 120 120',
    perforatedSquare:
      'M10 10 H110 V110 H10Z M60 28 A32 32 0 1 0 60 92 A32 32 0 1 0 60 28Z',
  },
  'integrated-ai-workstation': {
    viewBox: '0 0 120 120',
    nestedDiamond:
      'M60 6 L114 60 L60 114 L6 60Z M60 32 L32 60 L60 88 L88 60Z',
    innerDiamond: 'M60 44 L76 60 L60 76 L44 60Z',
  },
  'apple-silicon': {
    viewBox: '0 0 120 120',
    circle: { cx: 60, cy: 60, r: 46 },
  },
  'cpu-other': {
    viewBox: '0 0 120 120',
    arch: 'M16 106 V60 A44 44 0 0 1 104 60 V106 H80 V60 A20 20 0 0 0 40 60 V106Z',
  },
} as const;

export interface ComputeGeometryItem {
  id: string;
  hardwareFamily: HardwareFamily;
  deviceCount: number;
  label?: string;
  liveStatus: LiveNodeStatus;
}

export function HardwareGlyph({
  family,
  status = 'registrado',
  size = 44,
  darkSurface = false,
}: {
  family: HardwareFamily;
  status?: LiveNodeStatus;
  size?: number;
  darkSurface?: boolean;
}) {
  const baseInk = darkSurface ? BRAND_COLORS.caliza : BRAND_COLORS.carbon;
  const fillColor =
    status === 'disponible'
      ? BRAND_COLORS.ocre
      : status === 'computando'
        ? BRAND_COLORS.bermellon
        : baseInk;
  const isOutlineOnly = status === 'desconectado' || status === 'sin-verificar';
  const dash = status === 'sin-verificar' ? '6 4' : undefined;

  const paintAttrs = isOutlineOnly
    ? { fill: 'none', stroke: baseInk, strokeWidth: 4, strokeDasharray: dash }
    : { fill: fillColor };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label={`${HARDWARE_FAMILY_META[family].shortLabel} — estado ${status}`}
    >
      {family === 'dedicated-gpu' && (
        <path
          fillRule="evenodd"
          d={COMPUTE_FAMILY_GLYPHS['dedicated-gpu'].perforatedSquare}
          {...paintAttrs}
        />
      )}
      {family === 'integrated-ai-workstation' && (
        <g>
          <path
            fillRule="evenodd"
            d={COMPUTE_FAMILY_GLYPHS['integrated-ai-workstation'].nestedDiamond}
            {...paintAttrs}
          />
          <path
            d={COMPUTE_FAMILY_GLYPHS['integrated-ai-workstation'].innerDiamond}
            fill={isOutlineOnly ? 'none' : fillColor}
            stroke={isOutlineOnly ? baseInk : 'none'}
            strokeWidth={isOutlineOnly ? 4 : 0}
          />
        </g>
      )}
      {family === 'apple-silicon' && (
        <circle
          cx={COMPUTE_FAMILY_GLYPHS['apple-silicon'].circle.cx}
          cy={COMPUTE_FAMILY_GLYPHS['apple-silicon'].circle.cy}
          r={COMPUTE_FAMILY_GLYPHS['apple-silicon'].circle.r}
          {...paintAttrs}
        />
      )}
      {family === 'cpu-other' && (
        <path
          d={COMPUTE_FAMILY_GLYPHS['cpu-other'].arch}
          {...paintAttrs}
        />
      )}
    </svg>
  );
}

const STATUS_TEXT: Record<LiveNodeStatus, string> = {
  registrado: 'Registrado (sin agente)',
  'sin-verificar': 'Sin verificar',
  disponible: 'Disponible',
  reservado: 'Reservado',
  computando: 'Computando',
  desconectado: 'Desconectado',
  mantenimiento: 'Mantenimiento',
};

export function ComputeLegend({ darkSurface = false }: { darkSurface?: boolean }) {
  const families: HardwareFamily[] = [
    'dedicated-gpu',
    'integrated-ai-workstation',
    'apple-silicon',
    'cpu-other',
  ];
  const muted = darkSurface ? 'text-[#B8B5AC]' : 'text-[var(--ink-secondary)]';
  const primary = darkSurface ? 'text-[#F5F1E8]' : 'text-[var(--ink-primary)]';
  const border = darkSurface ? 'border-[#F5F1E8]/15' : 'border-[var(--surface-border-subtle)]';

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t ${border}`}>
      {families.map((family) => (
        <div key={family} className="flex items-start gap-3.5">
          <div className="shrink-0 pt-0.5">
            <HardwareGlyph family={family} size={28} darkSurface={darkSurface} />
          </div>
          <div>
            <p className={`text-sm font-medium ${primary}`}>
              {HARDWARE_FAMILY_META[family].shortLabel}
            </p>
            <p className={`text-xs mt-0.5 ${muted}`}>
              {HARDWARE_FAMILY_META[family].geometryName}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ComputeGeometryField({
  items,
  darkSurface = false,
  isSynthetic = false,
}: {
  items: ComputeGeometryItem[];
  darkSurface?: boolean;
  isSynthetic?: boolean;
}) {
  const border = darkSurface ? 'border-[#F5F1E8]/15' : 'border-[var(--surface-border-subtle)]';
  const textPrimary = darkSurface ? 'text-[#F5F1E8]' : 'text-[var(--ink-primary)]';
  const textMuted = darkSurface ? 'text-[#B8B5AC]' : 'text-[var(--ink-muted)]';

  if (items.length === 0) {
    return (
      <div className={`border ${border} p-8 md:p-12`}>
        <p className={`text-lg font-semibold ${textPrimary}`}>
          Inventario aún vacío
        </p>
        <p className={`mt-2 max-w-xl text-sm leading-relaxed ${textMuted}`}>
          Todavía no se han registrado equipos en este entorno. Cuando los participantes añadan hardware de forma voluntaria, cada sistema aparecerá aquí representado según su familia geométrica.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {isSynthetic && (
        <p className="text-xs font-medium text-[#D4A43A]">
          Vista de ejemplo sintética — estos módulos ilustran la gramática visual y no representan nodos reales ni una red activa.
        </p>
      )}
      <div
        className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-px border ${border}`}
        style={{ backgroundColor: darkSurface ? 'rgba(245,241,232,0.15)' : 'rgba(24,24,24,0.12)' }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="p-5 flex flex-col items-center justify-between gap-4 text-center"
            style={{ backgroundColor: darkSurface ? '#181818' : '#FCFAF6' }}
          >
            <HardwareGlyph
              family={item.hardwareFamily}
              status={item.liveStatus}
              size={56}
              darkSurface={darkSurface}
            />
            <div className="space-y-1">
              <p className={`text-xs font-medium ${textPrimary}`}>
                {item.deviceCount} {item.deviceCount === 1 ? 'dispositivo' : 'dispositivos'}
              </p>
              <p className={`text-[11px] ${textMuted}`}>
                {STATUS_TEXT[item.liveStatus]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import {
  HARDWARE_FAMILY_META,
  type HardwareFamily,
  type LiveNodeStatus,
} from '@/src/features/compute/types';

export interface ComputeLandingItem {
  id: string;
  hardwareFamily: HardwareFamily;
  deviceCount: number;
  liveStatus: LiveNodeStatus;
}

/**
 * Curated architectural composition illustrating the four geometric hardware families
 * when no real systems are registered yet. Strictly identified as conceptual.
 *
 * On desktop (>=768px) the original horizontal composition is preserved exactly.
 * Below 768px the same four families are recomposed as a 2x2 grid, reusing the
 * exact cell geometry so the artwork does not simply shrink.
 */
function ConceptualHardwareComposition() {
  return (
    <div className="w-full space-y-5">
      {/* Mobile recomposition: 2x2 grid of the four families, <768px */}
      <div
        className="md:hidden grid grid-cols-2 gap-3 border-t border-l border-[var(--inverse-ink)]/14"
        role="img"
        aria-label="Composición conceptual en 2x2 que muestra las cuatro geometrías previstas para GPU dedicadas, estaciones integradas, Apple Silicon y sistemas CPU."
      >
        {/* Cell 1: Dedicated GPU — monumental perforated square */}
        <div className="border-r border-b border-[var(--inverse-ink)]/14">
          <svg viewBox="0 0 300 320" className="w-full h-auto block">
            <path fill="none" stroke="var(--inverse-ink)" strokeWidth="2" d="M40 40 H260 V280 H40Z" />
            <circle cx="150" cy="160" r="76" fill="none" stroke="var(--inverse-ink)" strokeWidth="2" />
            <path
              fill="var(--inverse-ink)"
              fillOpacity="0.08"
              fillRule="evenodd"
              d="M40 40 H260 V280 H40Z M150 84 A76 76 0 1 0 150 236 A76 76 0 1 0 150 84Z"
            />
          </svg>
        </div>
        {/* Cell 2: Integrated AI Workstation / DGX Spark — nested diamond */}
        <div className="border-r border-b border-[var(--inverse-ink)]/14">
          <svg viewBox="0 0 300 320" className="w-full h-auto block">
            <path d="M150 36 L274 160 L150 284 L26 160Z" fill="none" stroke="var(--accent-ochre)" strokeWidth="2" />
            <path d="M150 88 L222 160 L150 232 L78 160Z" fill="var(--accent-ochre)" fillOpacity="0.16" stroke="var(--accent-ochre)" strokeWidth="2" />
            <path d="M150 128 L182 160 L150 192 L118 160Z" fill="var(--accent-ochre)" />
          </svg>
        </div>
        {/* Cell 3: Apple Silicon — concentric circular geometry */}
        <div className="border-r border-b border-[var(--inverse-ink)]/14">
          <svg viewBox="0 0 300 320" className="w-full h-auto block">
            <circle cx="150" cy="160" r="112" fill="none" stroke="var(--inverse-ink)" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="150" cy="160" r="74" fill="var(--inverse-ink)" fillOpacity="0.1" stroke="var(--inverse-ink)" strokeWidth="2" />
            <circle cx="150" cy="160" r="24" fill="var(--accent-vermilion)" />
          </svg>
        </div>
        {/* Cell 4: CPU & other systems — monumental arch */}
        <div className="border-r border-b border-[var(--inverse-ink)]/14">
          <svg viewBox="0 0 300 320" className="w-full h-auto block">
            <path
              d="M52 280 V142 A98 98 0 0 1 248 142 V280 H200 V142 A50 50 0 0 0 100 142 V280Z"
              fill="none"
              stroke="var(--inverse-ink)"
              strokeWidth="2"
            />
            <path
              d="M52 280 V142 A98 98 0 0 1 248 142 V280 H200 V142 A50 50 0 0 0 100 142 V280Z"
              fill="var(--inverse-ink)"
              fillOpacity="0.06"
            />
          </svg>
        </div>
      </div>

      {/* Desktop composition: original horizontal artwork, preserved at >=768px */}
      <div className="hidden md:block border-y border-[var(--inverse-ink)]/14 overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 320"
          className="w-full h-auto block"
          role="img"
          aria-label="Composición conceptual que muestra las cuatro geometrías previstas para GPU dedicadas, estaciones integradas, Apple Silicon y sistemas CPU."
        >
          {/* Structural subtle grid hairlines */}
          <g stroke="var(--inverse-ink)" strokeOpacity="0.12" strokeWidth="1">
            <line x1="300" y1="0" x2="300" y2="320" />
            <line x1="600" y1="0" x2="600" y2="320" />
            <line x1="900" y1="0" x2="900" y2="320" />
            <line x1="0" y1="160" x2="1200" y2="160" />
          </g>

          {/* Cell 1: Dedicated GPU — monumental perforated square (outline/mass contrast) */}
          <path
            fill="none"
            stroke="var(--inverse-ink)"
            strokeWidth="1.5"
            d="M40 40 H260 V280 H40Z"
          />
          <circle cx="150" cy="160" r="76" fill="none" stroke="var(--inverse-ink)" strokeWidth="1.5" />
          <path
            fill="var(--inverse-ink)"
            fillOpacity="0.08"
            fillRule="evenodd"
            d="M40 40 H260 V280 H40Z M150 84 A76 76 0 1 0 150 236 A76 76 0 1 0 150 84Z"
          />

          {/* Cell 2: Integrated AI Workstation / DGX Spark — nested diamond */}
          <g transform="translate(300 0)">
            <path
              d="M150 36 L274 160 L150 284 L26 160Z"
              fill="none"
              stroke="var(--accent-ochre)"
              strokeWidth="1.5"
            />
            <path
              d="M150 88 L222 160 L150 232 L78 160Z"
              fill="var(--accent-ochre)"
              fillOpacity="0.16"
              stroke="var(--accent-ochre)"
              strokeWidth="1.5"
            />
            <path d="M150 128 L182 160 L150 192 L118 160Z" fill="var(--accent-ochre)" />
          </g>

          {/* Cell 3: Apple Silicon — concentric circular geometry */}
          <g transform="translate(600 0)">
            <circle cx="150" cy="160" r="112" fill="none" stroke="var(--inverse-ink)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="150" cy="160" r="74" fill="var(--inverse-ink)" fillOpacity="0.1" stroke="var(--inverse-ink)" strokeWidth="1.5" />
            <circle cx="150" cy="160" r="24" fill="var(--accent-vermilion)" />
          </g>

          {/* Cell 4: CPU & other systems — monumental arch */}
          <g transform="translate(900 0)">
            <path
              d="M52 280 V142 A98 98 0 0 1 248 142 V280 H200 V142 A50 50 0 0 0 100 142 V280Z"
              fill="none"
              stroke="var(--inverse-ink)"
              strokeWidth="1.5"
            />
            <path
              d="M52 280 V142 A98 98 0 0 1 248 142 V280 H200 V142 A50 50 0 0 0 100 142 V280Z"
              fill="var(--inverse-ink)"
              fillOpacity="0.06"
            />
          </g>
        </svg>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[var(--inverse-muted)]">
        <p>
          Composición conceptual — representa el vocabulario geométrico de hardware posible, no equipos registrados ni activos.
        </p>
        <p className="font-mono text-[var(--color-hierro)] shrink-0">
          Sin red distribuida conectada
        </p>
      </div>
    </div>
  );
}

function RealHardwareField({ items }: { items: ComputeLandingItem[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 border-t border-l border-[var(--inverse-ink)]/14">
      {items.map((item) => {
        const isOutline = item.liveStatus === 'desconectado' || item.liveStatus === 'sin-verificar';
        const dash = item.liveStatus === 'sin-verificar' ? '5 4' : undefined;
        const fill =
          item.liveStatus === 'computando'
            ? 'var(--accent-vermilion)'
            : item.liveStatus === 'disponible'
              ? 'var(--accent-ochre)'
              : 'var(--inverse-ink)';

        const paint = isOutline
          ? { fill: 'none', stroke: 'var(--inverse-ink)', strokeWidth: 3.5, strokeDasharray: dash }
          : { fill };

        return (
          <div
            key={item.id}
            className="border-r border-b border-[var(--inverse-ink)]/14 p-6 flex flex-col items-center justify-between gap-4"
          >
            <svg viewBox="0 0 120 120" className="w-16 h-16" role="img" aria-label={HARDWARE_FAMILY_META[item.hardwareFamily].shortLabel}>
              {item.hardwareFamily === 'dedicated-gpu' && (
                <path
                  fillRule="evenodd"
                  d="M12 12 H108 V108 H12Z M60 30 A30 30 0 1 0 60 90 A30 30 0 1 0 60 30Z"
                  {...paint}
                />
              )}
              {item.hardwareFamily === 'integrated-ai-workstation' && (
                <g>
                  <path fillRule="evenodd" d="M60 10 L110 60 L60 110 L10 60Z M60 36 L36 60 L60 84 L84 60Z" {...paint} />
                  <path d="M60 46 L74 60 L60 74 L46 60Z" {...paint} />
                </g>
              )}
              {item.hardwareFamily === 'apple-silicon' && (
                <circle cx="60" cy="60" r="44" {...paint} />
              )}
              {item.hardwareFamily === 'cpu-other' && (
                <path d="M18 104 V60 A42 42 0 0 1 102 60 V104 H78 V60 A18 18 0 0 0 42 60 V104Z" {...paint} />
              )}
            </svg>
            <span className="text-sm font-mono text-[var(--inverse-muted)] tabular-nums">
              {item.deviceCount} u
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function ComputeLandingArtwork({ items }: { items: ComputeLandingItem[] }) {
  if (items.length === 0) {
    return <ConceptualHardwareComposition />;
  }
  return <RealHardwareField items={items} />;
}
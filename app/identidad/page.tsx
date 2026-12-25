import React from 'react';
import type { Metadata } from 'next';
import { EditorialKicker } from '@/src/components/mineral/BrandPrimitives';
import { BrandBookClient } from '@/src/features/brand-book/BrandBookClient';

export const metadata: Metadata = {
  title: 'Identidad — Libro de marca enne',
  description: 'Manual visual y técnico interactivo de enne: símbolo, logotipo, color, tipografía, Forma, archivo cultural y descargas vectoriales.',
};

export default function IdentidadPage() {
  return (
    <div className="mineral-grid py-16 md:py-24 space-y-14">
      <header className="space-y-4 max-w-3xl border-b border-[var(--surface-border-subtle)] pb-10">
        <EditorialKicker>Libro de marca · Sistema visual y técnico</EditorialKicker>
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
          Identidad de enne.
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)]">
          Documentación viva que distingue con claridad entre decisiones aprobadas, elecciones técnicas provisionales, gráficos experimentales, piezas en refinamiento óptico y capacidades futuras.
        </p>
      </header>

      <BrandBookClient />
    </div>
  );
}

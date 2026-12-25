import React from 'react';
import type { Metadata } from 'next';
import { EditorialKicker } from '@/src/components/mineral/BrandPrimitives';
import { FormaLabClient } from '@/src/features/forma-lab/FormaLabClient';

export const metadata: Metadata = {
  title: 'Forma Lab — enne',
  description: 'Espacio de trabajo generativo de enne: Colectividad, Genoma, Continuidad y archivo cultural.',
};

export default function FormaPage() {
  return (
    <div className="mineral-grid py-16 md:py-24 space-y-12">
      <header className="space-y-4 max-w-3xl">
        <EditorialKicker>enne / forma · Laboratorio de diseño</EditorialKicker>
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
          Sistema gráfico generativo y dirección de arte.
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)]">
          Motor determinista de geometría vectorial real. El azar dirigido queda siempre subordinado a jerarquía, contraste, espacio negativo y curación manual.
        </p>
      </header>

      <FormaLabClient />
    </div>
  );
}

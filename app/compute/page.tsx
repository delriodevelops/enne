import React from 'react';
import type { Metadata } from 'next';
import { EditorialKicker } from '@/src/components/mineral/BrandPrimitives';
import { ComputeDashboardClient } from '@/src/features/compute/ComputeDashboardClient';
import {
  getPublicComputeSummary,
  getPublicDistribution,
} from '@/src/features/compute/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'enne / compute — Inventario heterogéneo',
  description:
    'Registro voluntario de hardware heterogéneo para enne: GPU dedicadas, estaciones integradas, Apple Silicon y CPU.',
};

export default function ComputePage() {
  const summary = getPublicComputeSummary();
  const distribution = getPublicDistribution();

  return (
    <div className="mineral-grid py-16 md:py-24 space-y-14">
      <header className="space-y-4 max-w-3xl">
        <EditorialKicker>enne / compute</EditorialKicker>
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
          Recursos de computación heterogénea declarados en común.
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)]">
          Este inventario distingue entre participantes, sistemas físicos, dispositivos y categorías de memoria. Ningún equipo se conecta ni ejecuta código remoto al registrarse.
        </p>
      </header>

      <ComputeDashboardClient
        initialSummary={summary}
        initialDistribution={distribution}
      />
    </div>
  );
}

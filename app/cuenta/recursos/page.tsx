import React from 'react';
import type { Metadata } from 'next';
import { EditorialKicker, MineralLinkButton } from '@/src/components/mineral/BrandPrimitives';
import { MyResourcesClient } from '@/src/features/compute/MyResourcesClient';

export const metadata: Metadata = {
  title: 'Mis recursos — enne',
  description: 'Gestiona o elimina tus sistemas de computación registrados voluntariamente.',
};

export default function MisRecursosPage() {
  return (
    <div className="mineral-grid py-16 md:py-24 space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--surface-border-subtle)] pb-10">
        <div className="space-y-3 max-w-2xl">
          <EditorialKicker>Cuenta · Recursos</EditorialKicker>
          <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)]">
            Mis equipos registrados
          </h1>
          <p className="text-sm md:text-base text-[var(--ink-secondary)]">
            Desde aquí puedes revisar o eliminar los registros voluntarios creados en tu sesión.
          </p>
        </div>
        <MineralLinkButton href="/participar" variant="contribute" size="md">
          Añadir equipo
        </MineralLinkButton>
      </header>

      <MyResourcesClient />
    </div>
  );
}

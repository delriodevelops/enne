import React from 'react';
import type { Metadata } from 'next';
import { EditorialKicker } from '@/src/components/mineral/BrandPrimitives';
import { ParticiparClient } from '@/src/features/compute/ParticiparClient';

export const metadata: Metadata = {
  title: 'Participar — enne',
  description: 'Contribuye a enne con ingeniería, lingüística, diseño, evaluación o declarando hardware de forma voluntaria.',
};

export default function ParticiparPage() {
  return (
    <div className="mineral-grid py-16 md:py-24 space-y-14">
      <header className="space-y-4 max-w-3xl border-b border-[var(--surface-border-subtle)] pb-10">
        <EditorialKicker>Participar</EditorialKicker>
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
          Nada se construye solo.
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)]">
          El registro de hardware es breve, progresivo y completamente voluntario. Puedes modificar o eliminar tu información en cualquier momento desde la sección de recursos.
        </p>
      </header>

      <ParticiparClient />
    </div>
  );
}

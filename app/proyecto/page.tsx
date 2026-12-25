import React from 'react';
import type { Metadata } from 'next';
import { PublicOriginSequence } from '@/src/components/motion/PublicOriginSequence';
import { EditorialKicker, MineralLinkButton } from '@/src/components/mineral/BrandPrimitives';
import { CuratedColectividad } from '@/src/components/editorial/CuratedColectividad';
import { FORMA_ENGINE_VERSION } from '@/src/forma/core/types';

export const metadata: Metadata = {
  title: 'Proyecto — enne',
  description: 'Origen, principios, estado actual y plantillas editoriales Cuadernos Enne.',
};

const CURRENT_EXISTS = [
  'Una comunidad en formación que conversa sobre el proyecto en Discord.',
  'Participantes compartiendo voluntariamente información sobre su hardware disponible.',
  'Una identidad gráfica propia y herramientas generativas abiertas.',
  'Una base técnica inicial para inventariar computación heterogénea.',
];

const NOT_YET_EXISTS = [
  'No hay arquitectura de modelo confirmada ni modelo entrenado.',
  'No existe un corpus de datos cerrado ni auditado.',
  'No hay infraestructura de entrenamiento ni red distribuida activa.',
  'No hay hoja de ruta cerrada, fechas de lanzamiento ni métricas de rendimiento.',
];

export default function ProyectoPage() {
  return (
    <div className="mineral-grid py-16 md:py-24 space-y-24">
      <header className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-b border-[var(--surface-border-subtle)] pb-12">
        <div className="md:col-span-8 space-y-4">
          <EditorialKicker>Proyecto · Estado real</EditorialKicker>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
            Una comunidad formándose en torno a un reto técnico abierto.
          </h1>
        </div>
        <div className="md:col-span-4 md:text-right">
          <MineralLinkButton href="/participar" variant="contribute" size="md">
            Participar
          </MineralLinkButton>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-6 space-y-6">
          <h2 className="text-2xl font-semibold text-[var(--ink-primary)]">
            Qué existe hoy
          </h2>
          <ul className="divide-y divide-[var(--surface-border-subtle)] border-y border-[var(--surface-border-subtle)] text-sm md:text-base text-[var(--ink-secondary)]">
            {CURRENT_EXISTS.map((item) => (
              <li key={item} className="py-4 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6 space-y-6">
          <h2 className="text-2xl font-semibold text-[var(--ink-primary)]">
            Qué no existe todavía
          </h2>
          <ul className="divide-y divide-[var(--surface-border-subtle)] border-y border-[var(--surface-border-subtle)] text-sm md:text-base text-[var(--ink-secondary)]">
            {NOT_YET_EXISTS.map((item) => (
              <li key={item} className="py-4 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-10 border-t border-[var(--surface-border-subtle)] pt-16">
        <div className="max-w-2xl space-y-3">
          <EditorialKicker>Identidad conceptual</EditorialKicker>
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            nn → ñ → enne
          </h2>
          <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
            El nombre evoca la transformación histórica de la doble n en ñ: dos elementos independientes se encuentran y generan una forma distinta.
          </p>
        </div>
        <div className="text-[var(--ink-primary)]">
          <PublicOriginSequence />
        </div>
      </section>

      <section className="space-y-8 border-t border-[var(--surface-border-subtle)] pt-16">
        <div className="space-y-2 max-w-2xl">
          <EditorialKicker>Cuadernos Enne · Plantilla editorial (sin artículos publicados)</EditorialKicker>
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Sistema para futuras notas y decisiones técnicas
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            No existen publicaciones ficticias. A continuación se muestra una vista previa estructural de la plantilla reutilizable que derivará su identidad gráfica a partir de un identificador estable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)] p-6 md:p-8 items-center">
          <div className="md:col-span-5 bg-[#F5F1E8] overflow-hidden [&>div>svg]:w-full [&>div>svg]:h-auto [&>div>svg]:block">
            <CuratedColectividad
              idPrefix="cuaderno-preview"
              ariaLabel="Ejemplo gráfico determinista para plantilla Cuadernos Enne"
              config={{
                engineVersion: FORMA_ENGINE_VERSION,
                seed: 'cuaderno-plantilla-000',
                palette: 'carbon',
                format: 'cuadrado',
                density: 3,
                organicity: 'rigida',
                symmetry: 'horizontal',
                negativeSpace: 0.28,
                maxFamilies: 3,
                enabledFamilies: ['solid-square', 'perforated-square', 'diagonal-square', 'parallel-bars'],
                includeCultural: [],
                multiscale: true,
              }}
            />
          </div>
          <div className="md:col-span-7 space-y-4">
            <p className="text-xs font-mono text-[var(--ink-muted)]">
              Plantilla · Identificador de referencia: cuaderno-000
            </p>
            <h3 className="text-2xl font-semibold text-[var(--ink-primary)]">
              Título de nota técnica o decisión comunitaria
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-xl">
              Reservada para futuras notas de investigación, acuerdos sobre licencias, auditorías de datos y actas de computación verificables. Cada publicación genera su propia cubierta reproducible en Forma.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

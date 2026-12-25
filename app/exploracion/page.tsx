import React from 'react';
import type { Metadata } from 'next';
import { SymbolicIcon, type SymbolicIconName } from '@/src/brand/icons/symbolic';
import { EditorialKicker, MineralLinkButton } from '@/src/components/mineral/BrandPrimitives';

export const metadata: Metadata = {
  title: 'Exploración — enne',
  description: 'Preguntas técnicas abiertas sobre arquitectura, datos en español, computación distribuida y evaluación.',
};

const EXPLORATION_AREAS: Array<{
  num: string;
  icon: SymbolicIconName;
  title: string;
  questions: string[];
}> = [
  {
    num: '01',
    icon: 'modelos',
    title: 'Arquitectura del modelo',
    questions: [
      '¿Qué familia de tamaño resulta realista como primera prueba de concepto comunitaria?',
      '¿Conviene explorar entrenamiento desde cero o estudiar primero adaptaciones controladas?',
      '¿Cómo diseñar tokenizadores que respeten el léxico y la morfología del español y sus variantes?',
    ],
  },
  {
    num: '02',
    icon: 'datos',
    title: 'Datos en español',
    questions: [
      '¿Qué fuentes abiertas y con licencia compatible ofrecen diversidad geográfica y de registro?',
      '¿Cómo documentar la procedencia, el filtrado y la deduplicación de forma auditable?',
      '¿Qué mecanismos permiten respetar exclusiones y derechos de autor desde el diseño?',
    ],
  },
  {
    num: '03',
    icon: 'codigo',
    title: 'Computación distribuida',
    questions: [
      '¿Qué tareas toleran latencia alta y hardware heterogéneo (GPU dedicada, DGX Spark, Apple Silicon, CPU)?',
      '¿Cómo separar tareas de preprocesado, evaluación e inferencia de experimentos de entrenamiento?',
      '¿Qué garantías de aislamiento y consentimiento exige cualquier agente local voluntario?',
    ],
  },
  {
    num: '04',
    icon: 'investigacion',
    title: 'Viabilidad de entrenamiento',
    questions: [
      '¿Qué capacidad efectiva real aportan los sistemas voluntarios tras descontar disponibilidad y red?',
      '¿Cómo estimar consumo energético y tiempos antes de comprometer recursos?',
      '¿Qué criterios objetivos determinan si una propuesta técnica debe descartarse o escalarse?',
    ],
  },
  {
    num: '05',
    icon: 'forma',
    title: 'Evaluación',
    questions: [
      '¿Qué conjuntos de evaluación en español evitan contaminación y sesgos de traducción literal?',
      '¿Cómo publicar resultados reproducibles incluyendo limitaciones y fallos conocidos?',
      '¿Qué evaluaciones lingüísticas y culturales requieren revisión humana directa?',
    ],
  },
  {
    num: '06',
    icon: 'comunidad',
    title: 'Licencias y gobernanza',
    questions: [
      '¿Cómo atribuir de forma justa las contribuciones de cómputo, datos, código y diseño?',
      '¿Qué estructura organizativa preserva independencia y continuidad a largo plazo?',
      '¿Bajo qué condiciones se publicarán futuros pesos, código o informes técnicos?',
    ],
  },
];

export default function ExploracionPage() {
  return (
    <div className="mineral-grid py-16 md:py-24 space-y-16">
      <header className="space-y-4 max-w-3xl border-b border-[var(--surface-border-subtle)] pb-10">
        <EditorialKicker>Exploración · Sin hoja de ruta cerrada</EditorialKicker>
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
          Preguntas abiertas antes de comprometer soluciones.
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)]">
          Estos seis frentes no son hitos confirmados ni entregables con fecha. Reúnen las cuestiones técnicas y organizativas que la comunidad necesita debatir con rigor.
        </p>
      </header>

      <div className="divide-y divide-[var(--surface-border-subtle)] border-b border-[var(--surface-border-subtle)]">
        {EXPLORATION_AREAS.map((area) => (
          <article
            key={area.num}
            className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
          >
            <div className="md:col-span-4 flex items-start gap-5">
              <SymbolicIcon name={area.icon} size={48} className="text-[var(--ink-primary)] shrink-0" />
              <div>
                <p className="font-mono text-xs text-[var(--ink-muted)]">{area.num}</p>
                <h2 className="mt-1 text-xl md:text-2xl font-semibold text-[var(--ink-primary)]">
                  {area.title}
                </h2>
              </div>
            </div>
            <ul className="md:col-span-8 space-y-3 text-sm md:text-base leading-relaxed text-[var(--ink-secondary)]">
              {area.questions.map((q) => (
                <li key={q} className="pb-3 border-b border-[var(--surface-border-subtle)] last:border-b-0 last:pb-0">
                  {q}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6">
        <p className="text-sm text-[var(--ink-secondary)] max-w-xl">
          Si quieres aportar criterio en alguno de estos frentes, únete a la conversación o registra tu perfil de colaboración.
        </p>
        <MineralLinkButton href="/participar" variant="primary" size="md">
          Participar en el debate
        </MineralLinkButton>
      </div>
    </div>
  );
}

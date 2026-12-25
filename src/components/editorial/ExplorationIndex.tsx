'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { generateContinuidadSvg } from '@/src/forma/continuidad/engine';
import { FORMA_ENGINE_VERSION } from '@/src/forma/core/types';

interface Topic {
  num: string;
  title: string;
  question: string;
}

const TOPICS: Topic[] = [
  {
    num: '01',
    title: 'Arquitectura',
    question:
      'Qué familias y escalas de modelo resultan realistas para un esfuerzo comunitario abierto antes de comprometer recursos.',
  },
  {
    num: '02',
    title: 'Datos y lenguaje',
    question:
      'Cómo reunir, depurar y licenciar corpus en español con diversidad geográfica, rigor lingüístico y trazabilidad completa.',
  },
  {
    num: '03',
    title: 'Computación distribuida',
    question:
      'Qué cargas toleran hardware heterogéneo —GPU dedicadas, estaciones integradas, Apple Silicon y CPU— con conectividad diversa.',
  },
  {
    num: '04',
    title: 'Entrenamiento',
    question:
      'Qué pruebas pequeñas permiten estimar tiempos, memoria real y energía antes de plantear campañas mayores.',
  },
  {
    num: '05',
    title: 'Evaluación',
    question:
      'Cómo medir capacidades reales en español de forma reproducible, documentando límites y errores sin cifras promocionales.',
  },
  {
    num: '06',
    title: 'Licencias y gobernanza',
    question:
      'Qué acuerdos técnicos y legales garantizan apertura real, atribución justa y continuidad a largo plazo.',
  },
];

const CURATED_CONTINUIDAD_SVG = generateContinuidadSvg({
  engineVersion: FORMA_ENGINE_VERSION,
  seed: 'enne-exploracion-curada-01',
  palette: 'carbon',
  format: 'vertical',
  mode: 'tangencial',
  density: 18,
  solidTransition: 0.72,
});

export function ExplorationIndex() {
  const [active, setActive] = useState<string>('01');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Editorial Index */}
      <div className="lg:col-span-7 border-t border-[var(--surface-border-subtle)]">
        {TOPICS.map((topic) => {
          const isOpen = active === topic.num;
          return (
            <div key={topic.num} className="border-b border-[var(--surface-border-subtle)]">
              <button
                type="button"
                onClick={() => setActive(isOpen ? '' : topic.num)}
                aria-expanded={isOpen}
                className="w-full py-6 md:py-7 flex items-baseline justify-between gap-6 text-left cursor-pointer group"
              >
                <span className="flex items-baseline gap-6 md:gap-8">
                  <span className="font-mono text-xs md:text-sm text-[var(--ink-muted)] tabular-nums shrink-0">
                    {topic.num}
                  </span>
                  <span
                    className={`text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-[-0.025em] leading-[1.1] transition-colors ${
                      isOpen
                        ? 'text-[#A52024] dark:text-[#EC6F73]'
                        : 'text-[var(--ink-primary)] group-hover:text-[#A52024] dark:group-hover:text-[#EC6F73]'
                    }`}
                  >
                    {topic.title}
                  </span>
                </span>
                <span
                  className="font-mono text-lg text-[var(--ink-muted)] shrink-0"
                  aria-hidden="true"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-7 pl-10 md:pl-14 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
                      {topic.question}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Single curated Continuidad optical depth artwork */}
      <div className="lg:col-span-5">
        <div
          className="w-full bg-[#F5F1E8] [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
          role="img"
          aria-label="Composición óptica de líneas y arcos tangenciales."
          dangerouslySetInnerHTML={{ __html: CURATED_CONTINUIDAD_SVG }}
        />
      </div>
    </div>
  );
}

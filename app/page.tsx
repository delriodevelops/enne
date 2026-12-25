import React from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { EnneWordmark } from '@/src/brand/assets/wordmark';
import { HeroArtworkStage } from '@/src/components/motion/HeroArtworkStage';
import { PublicOriginSequence } from '@/src/components/motion/PublicOriginSequence';
import { ComputeLandingArtwork } from '@/src/components/compute/ComputeLandingArtwork';
import { ExplorationIndex } from '@/src/components/editorial/ExplorationIndex';
import { CommunityMural } from '@/src/components/editorial/CommunityMural';
import {
  getPublicComputeSummary,
  getPublicDistribution,
} from '@/src/features/compute/store';

export const dynamic = 'force-dynamic';

const DISCORD_URL = process.env.NEXT_PUBLIC_DISCORD_URL || '';

export default function HomePage() {
  const summary = getPublicComputeSummary();
  const distribution = getPublicDistribution();
  const hasRealInventory = summary.systemsCount > 0;

  const geometryItems = distribution.map((item, idx) => ({
    id: `sys-${idx}`,
    hardwareFamily: item.hardwareFamily,
    deviceCount: item.deviceCount,
    liveStatus: item.liveStatus,
  }));

  return (
    <div className="w-full">
      {/* 01 — MONUMENTAL EXPRESSION (Caliza) */}
      <section className="w-full bg-[var(--surface-bg)] pt-4 pb-12 md:pt-6 md:pb-16">
        <div className="editorial-frame flex flex-col gap-8 md:gap-10">
          {/* Viewport-scale curated artwork — zero borders or container cards */}
          <HeroArtworkStage />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:items-end pt-4 border-t border-[var(--surface-border-subtle)]">
            <div className="md:col-span-7 space-y-2.5">
              <h1 className="text-[clamp(2.5rem,5.4vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[var(--ink-primary)] editorial-balance">
                Inteligencia en común.
              </h1>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-base md:text-lg text-[var(--ink-secondary)]">
                <p>Inteligencia artificial en español.</p>
                <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                <p className="text-sm md:text-base text-[var(--ink-muted)]">
                  Un proyecto colectivo en construcción.
                </p>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-wrap items-center md:justify-end gap-7">
              <a
                href="#origen"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors py-2"
              >
                <span>Descubrir</span>
                <ArrowDown size={15} strokeWidth={1.5} />
              </a>
              <Link
                href="/participar"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-[2px] bg-[#181818] text-[#F5F1E8] dark:bg-[#F5F1E8] dark:text-[#181818] hover:opacity-88 transition-opacity whitespace-nowrap"
              >
                <span>Participar</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — GEOMETRIC REDUCTION (Caliza) */}
      <section
        id="origen"
        className="w-full bg-[var(--surface-bg)] border-t border-[var(--surface-border-subtle)] py-24 md:py-32"
      >
        <div className="editorial-frame space-y-16 md:space-y-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <h2 className="text-[clamp(2.25rem,4.8vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
                La unión transforma.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)] reading-measure">
                Dos letras dieron lugar a una nueva. Una comunidad puede dar lugar a una nueva inteligencia.
              </p>
            </div>
          </div>

          <div className="w-full text-[var(--ink-primary)]">
            <PublicOriginSequence />
          </div>
        </div>
      </section>

      {/* 03 — COMPUTATIONAL DEPTH (Carbón) */}
      <section className="w-full bg-[#181818] text-[#F5F1E8] py-24 md:py-32">
        <div className="editorial-frame space-y-14 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-[clamp(2.25rem,4.8vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] editorial-balance">
                Toda capacidad cuenta.
              </h2>
              <p className="text-base md:text-xl leading-relaxed text-[#D8D4CB] reading-measure">
                Estamos reuniendo los recursos de nuestra comunidad.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-6">
              <Link
                href="/compute"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D8D4CB] hover:text-[#F5F1E8] transition-colors py-2"
              >
                <span>Ver inventario</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
              <Link
                href="/participar"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-[2px] bg-[#BF282D] text-[#FCFAF6] hover:bg-[#A52024] transition-colors whitespace-nowrap"
              >
                Aporta tu equipo
              </Link>
            </div>
          </div>

          <ComputeLandingArtwork items={geometryItems} />

          {/* Quiet supporting metrics only when real data exists, otherwise honest state line */}
          {hasRealInventory ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6 border-t border-[#F5F1E8]/14 text-sm">
              <div>
                <p className="text-xs text-[#B8B5AC]">Participantes</p>
                <p className="mt-1 font-mono text-2xl tabular-nums">{summary.participantsCount}</p>
              </div>
              <div>
                <p className="text-xs text-[#B8B5AC]">Sistemas</p>
                <p className="mt-1 font-mono text-2xl tabular-nums">{summary.systemsCount}</p>
              </div>
              <div>
                <p className="text-xs text-[#B8B5AC]">VRAM dedicada</p>
                <p className="mt-1 font-mono text-2xl tabular-nums">
                  {summary.totalDedicatedMemoryGb > 0 ? `${summary.totalDedicatedMemoryGb} GB` : '—'}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B8B5AC]">Memoria unificada</p>
                <p className="mt-1 font-mono text-2xl tabular-nums">
                  {summary.totalUnifiedMemoryGb > 0 ? `${summary.totalUnifiedMemoryGb} GB` : '—'}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-[#F5F1E8]/14 text-xs text-[#B8B5AC]">
              <p>GPU dedicadas · Cuadrado perforado</p>
              <p>Estaciones integradas · Rombo anidado</p>
              <p>Apple Silicon · Geometría circular</p>
              <p>CPU y otros · Arco ortogonal</p>
            </div>
          )}
        </div>
      </section>

      {/* 04 — EDITORIAL PRECISION (Caliza) */}
      <section className="w-full bg-[var(--surface-bg)] py-24 md:py-32">
        <div className="editorial-frame space-y-14 md:space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8">
              <h2 className="text-[clamp(2.25rem,4.8vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--ink-primary)] editorial-balance">
                Todo por construir.
              </h2>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Link
                href="/exploracion"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>Ver todas las preguntas</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <ExplorationIndex />
        </div>
      </section>

      {/* 05 — COLLECTIVE EXPRESSION (Bermellón full-bleed) */}
      <section className="w-full bg-[#BF282D] text-[#F5F1E8] pt-20 md:pt-28">
        <div className="editorial-frame pb-14 md:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7 space-y-3">
              <h2 className="text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] editorial-balance">
                Nada se construye solo.
              </h2>
            </div>
            <div className="md:col-span-5 flex flex-wrap items-center md:justify-end gap-6">
              {DISCORD_URL && (
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#F5F1E8] underline underline-offset-4 decoration-[#F5F1E8]/50 hover:decoration-[#F5F1E8] transition-colors"
                >
                  Discord
                </a>
              )}
              <Link
                href="/participar"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-[2px] bg-[#F5F1E8] text-[#181818] hover:bg-[#EBE6DA] transition-colors whitespace-nowrap"
              >
                <span>Construye con nosotros</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>

        {/* Full-bleed seamless curated Colectividad mural */}
        <CommunityMural />
      </section>

      {/* 06 — MONUMENTAL CLOSURE (Carbón) */}
      <section className="w-full bg-[#181818] text-[#F5F1E8] pt-24 pb-16 md:pt-36 md:pb-20">
        <div className="editorial-frame space-y-10 md:space-y-12">
          <div className="w-full overflow-hidden">
            <EnneWordmark
              variant="caliza"
              height={320}
              className="w-full h-auto block"
              title="enne"
            />
          </div>
          <div className="pt-6 border-t border-[#F5F1E8]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-lg md:text-2xl font-medium tracking-[-0.015em] text-[#F5F1E8]">
              La inteligencia se construye en común.
            </p>
            <Link
              href="/proyecto"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B8B5AC] hover:text-[#F5F1E8] transition-colors"
            >
              <span>Conocer el proyecto</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

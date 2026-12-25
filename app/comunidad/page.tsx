import React from 'react';
import type { Metadata } from 'next';
import { EditorialKicker, MineralLinkButton } from '@/src/components/mineral/BrandPrimitives';
import { CommunityMural } from '@/src/components/editorial/CommunityMural';
import { CONTRIBUTION_AREA_LABELS, type ContributionArea } from '@/src/features/compute/types';

export const metadata: Metadata = {
  title: 'Comunidad — enne',
  description: 'Formas de colaborar en enne desde el principio.',
};

const DISCORD_URL = process.env.NEXT_PUBLIC_DISCORD_URL || '';

const AREA_DESCRIPTIONS: Record<ContributionArea, string> = {
  computo: 'Declaración voluntaria de equipos heterogéneos para dimensionar qué experimentos serán viables.',
  'ingenieria-software': 'Herramientas reproducibles, seguridad, validación e infraestructura abierta.',
  'investigacion-ml': 'Discusión crítica sobre arquitecturas, eficiencia de memoria y viabilidad real.',
  'datos-linguistica': 'Curación, licencias, calidad lingüística y diversidad geográfica del español.',
  evaluacion: 'Diseño de pruebas reproducibles, revisión humana y documentación de limitaciones.',
  diseno: 'Evolución de la identidad gráfica, tipografía, geometría y comunicación editorial.',
  organizacion: 'Facilitación comunitaria, gobernanza, documentación y transparencia.',
};

export default function ComunidadPage() {
  const keys = Object.keys(CONTRIBUTION_AREA_LABELS) as ContributionArea[];

  return (
    <div className="w-full">
      <section className="bg-[#BF282D] text-[#F5F1E8] pt-16 md:pt-24">
        <div className="editorial-frame pb-14 md:pb-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7 space-y-4">
            <p className="text-xs font-medium tracking-[0.06em] text-[#F5F1E8]/80">
              Comunidad
            </p>
            <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] editorial-balance">
              Muchas partes. Una inteligencia.
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-[#F5F1E8]/90 reading-measure">
              Un punto de encuentro abierto para pensar, probar y construir inteligencia artificial en español en común.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-wrap md:justify-end gap-4">
            {DISCORD_URL && (
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium rounded-[2px] border border-[#F5F1E8]/45 text-[#F5F1E8] hover:bg-[#F5F1E8]/10 transition-colors"
              >
                Unirse a Discord
              </a>
            )}
            <MineralLinkButton href="/participar" variant="inverse" size="lg">
              Participar
            </MineralLinkButton>
          </div>
        </div>
        <CommunityMural />
      </section>

      <section className="editorial-frame py-20 md:py-28 space-y-10">
        <EditorialKicker>Frentes abiertos de colaboración</EditorialKicker>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10 border-t border-[var(--surface-border-subtle)] pt-10">
          {keys.map((key) => (
            <div key={key} className="space-y-2 pb-6 border-b border-[var(--surface-border-subtle)]">
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                {CONTRIBUTION_AREA_LABELS[key]}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {AREA_DESCRIPTIONS[key]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

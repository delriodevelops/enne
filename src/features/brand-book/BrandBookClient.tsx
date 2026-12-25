'use client';

import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { EnneSymbol, getEnneSymbolSvgString } from '@/src/brand/assets/symbol';
import { EnneWordmark, getEnneWordmarkSvgString } from '@/src/brand/assets/wordmark';
import {
  HeroMonumentalArtwork,
  getHeroCompositionSvgString,
} from '@/src/brand/assets/hero-composition';
import {
  SymbolicIcon,
  getSymbolicIconSvgString,
  type SymbolicIconName,
} from '@/src/brand/icons/symbolic';
import {
  GRAPHIC_PALETTES,
  MINERAL_SCALE,
  PRIMARY_PALETTE,
} from '@/src/brand/tokens/palette';
import { GEOMETRIC_PRIMITIVES } from '@/src/brand/geometry/primitives';
import { CULTURAL_ARCHIVE, getCulturalSvgString } from '@/src/brand/cultural-archive/archive';
import { generateColectividad, renderColectividadSvg } from '@/src/forma/colectividad/engine';
import { generateContinuidadSvg } from '@/src/forma/continuidad/engine';
import { generateGenoma } from '@/src/forma/genoma/engine';
import { FORMA_ENGINE_VERSION } from '@/src/forma/core/types';
import { downloadSvg } from '@/src/forma/exporters/export';
import { ComputeLegend } from '@/src/components/compute/ComputeVisualization';
import { OriginSequence } from '@/src/components/motion/OriginSequence';
import { MineralButton } from '@/src/components/mineral/BrandPrimitives';

const INDEX_ITEMS = [
  { id: 'fundamentos', num: '01', label: 'Fundamentos' },
  { id: 'simbolo', num: '02', label: 'Símbolo oficial' },
  { id: 'wordmark', num: '03', label: 'Logotipo' },
  { id: 'color', num: '04', label: 'Color y paletas' },
  { id: 'tipografia', num: '05', label: 'Tipografía' },
  { id: 'gramatica', num: '06', label: 'Gramática geométrica' },
  { id: 'archivo', num: '07', label: 'Archivo cultural' },
  { id: 'colectividad', num: '08', label: 'Colectividad' },
  { id: 'genoma', num: '09', label: 'Genoma' },
  { id: 'continuidad', num: '10', label: 'Continuidad' },
  { id: 'mineral', num: '11', label: 'Sistema Mineral' },
  { id: 'iconografia', num: '12', label: 'Iconografía simbólica' },
  { id: 'movimiento', num: '13', label: 'Movimiento' },
  { id: 'editorial', num: '14', label: 'Aplicaciones editoriales' },
  { id: 'digital', num: '15', label: 'Dirección digital' },
  { id: 'compute', num: '16', label: 'Visualización Compute' },
  { id: 'usos', num: '17', label: 'Usos correctos e incorrectos' },
  { id: 'descargas', num: '18', label: 'Activos vectoriales' },
];

const SYMBOLIC_LIST: SymbolicIconName[] = [
  'modelos',
  'forma',
  'comunidad',
  'datos',
  'codigo',
  'investigacion',
];

export function BrandBookClient() {
  const [manisesGap, setManisesGap] = useState<0 | 2>(2);

  const sampleColectividad = renderColectividadSvg(
    generateColectividad(
      {
        engineVersion: FORMA_ENGINE_VERSION,
        seed: 'manual-colectividad',
        palette: 'completa',
        format: 'horizontal',
        density: 4,
        organicity: 'hibrida',
        symmetry: 'ninguna',
        negativeSpace: 0.24,
        maxFamilies: 4,
        enabledFamilies: ['perforated-square', 'solid-circle', 'monumental-arch', 'diagonal-square'],
        includeCultural: [],
        multiscale: true,
      },
      { candidates: 4 }
    ),
    'bb-col'
  );

  const sampleGenoma = generateGenoma({
    engineVersion: FORMA_ENGINE_VERSION,
    identifier: 'ejemplo-manual-genoma',
    version: 2,
    culturalBase: 'aragon',
    palette: 'completa',
    profile: { precision: 0.65, continuity: 0.6, modularity: 0.5, openness: 0.5 },
  });

  const sampleContinuidad = generateContinuidadSvg({
    engineVersion: FORMA_ENGINE_VERSION,
    seed: 'manual-continuidad',
    palette: 'carbon',
    format: 'horizontal',
    mode: 'tangencial',
    density: 16,
    solidTransition: 0.65,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Sticky table of contents */}
      <aside className="lg:col-span-3 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-r border-[var(--surface-border-subtle)] pt-6 lg:pt-0 lg:pr-6">
        <p className="text-xs font-medium text-[var(--ink-muted)] mb-4">Índice (18 secciones)</p>
        <nav className="grid grid-cols-2 lg:grid-cols-1 gap-1.5 text-xs">
          {INDEX_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="py-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors flex items-center gap-2.5"
            >
              <span className="font-mono text-[var(--ink-muted)]">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      {/* Sections */}
      <div className="lg:col-span-9 space-y-24">
        {/* 01 Fundamentos */}
        <section id="fundamentos" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">01. Fundamentos de marca</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
            <strong className="font-semibold text-[var(--ink-primary)]">enne</strong> siempre se escribe en minúsculas. Surge de la transformación histórica de la doble n en <strong className="font-semibold text-[var(--ink-primary)]">ñ</strong>: nn → ñ → enne. Dos elementos individuales se encuentran, se sintetizan y se transforman en algo nuevo.
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[var(--surface-border-subtle)] pt-6 text-sm">
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Declaración principal</dt>
              <dd className="mt-1 font-semibold">La inteligencia se construye en común.</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Apertura de portada</dt>
              <dd className="mt-1 font-semibold">Inteligencia en común.</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Expresión secundaria</dt>
              <dd className="mt-1 font-semibold">La unión transforma.</dd>
            </div>
          </dl>
        </section>

        {/* 02 Símbolo */}
        <section id="simbolo" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">02. Construcción del símbolo</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#F5F1E8] p-10 flex items-center justify-center border border-[var(--surface-border-subtle)]">
              <EnneSymbol size={110} variant="carbon" />
            </div>
            <div className="bg-[#F5F1E8] p-10 flex items-center justify-center border border-[var(--surface-border-subtle)]">
              <EnneSymbol size={110} variant="vermilion-tilde" />
            </div>
            <div className="bg-[#181818] p-10 flex items-center justify-center">
              <EnneSymbol size={110} variant="caliza" />
            </div>
          </div>
          <p className="text-sm text-[var(--ink-secondary)] font-mono">
            viewBox 0 0 120 125 · Unidad base: 10 · Radio ext.: 4 u · Radio int.: 2 u · Espesor: 2 u · Ancho arco: 8 u · Tilde: 7 × 1 u · Separación vertical: 0.9 u.
          </p>
        </section>

        {/* 03 Wordmark */}
        <section id="wordmark" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">03. Logotipo personalizado</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado · Revisión óptica continua</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#F5F1E8] p-10 flex items-center justify-center border border-[var(--surface-border-subtle)]">
              <EnneWordmark height={48} variant="carbon" />
            </div>
            <div className="bg-[#F5F1E8] p-10 flex items-center justify-center border border-[var(--surface-border-subtle)]">
              <EnneWordmark height={48} variant="dual" />
            </div>
            <div className="bg-[#181818] p-10 flex items-center justify-center">
              <EnneWordmark height={48} variant="caliza" />
            </div>
            <div className="bg-[#181818] p-10 flex items-center justify-center">
              <EnneWordmark height={48} variant="dual-inverted" />
            </div>
          </div>
          <p className="text-sm text-[var(--ink-secondary)]">
            Geometría vectorial propia independiente de Manrope. Ambas letras <strong className="font-semibold text-[var(--ink-primary)]">n</strong> son idénticas al arco oficial sin tilde y permanecen claramente separadas. El remate derecho del travesaño de la <strong className="font-semibold text-[var(--ink-primary)]">e</strong> incorpora un redondeo sutil de 6 unidades SVG.
          </p>
        </section>

        {/* 04 Color */}
        <section id="color" className="scroll-mt-24 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">04. Sistema cromático</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {PRIMARY_PALETTE.map((swatch) => (
              <div key={swatch.hex} className="space-y-2">
                <div
                  className="aspect-[4/3] w-full border border-[var(--surface-border-subtle)]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div>
                  <p className="text-sm font-semibold">{swatch.name}</p>
                  <p className="text-xs font-mono text-[var(--ink-muted)]">{swatch.hex}</p>
                  <p className="text-[11px] text-[var(--ink-secondary)] mt-1">
                    s/ Caliza {swatch.contrastOnCaliza} · s/ Carbón {swatch.contrastOnCarbon}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-[var(--ink-muted)]">Escala mineral de soporte</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {MINERAL_SCALE.map((tone) => (
                <div key={tone.hex} className="border border-[var(--surface-border-subtle)]">
                  <div className="h-12" style={{ backgroundColor: tone.hex }} />
                  <div className="p-2 text-[11px]">
                    <p className="font-medium text-[var(--ink-primary)]">{tone.name}</p>
                    <p className="font-mono text-[var(--ink-muted)]">{tone.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.values(GRAPHIC_PALETTES).map((pal) => (
              <div key={pal.id} className="border border-[var(--surface-border-subtle)] p-4 space-y-3">
                <p className="text-sm font-semibold">{pal.label}</p>
                <p className="text-xs text-[var(--ink-secondary)]">{pal.description}</p>
                <div className="flex h-6">
                  {pal.foregrounds.map((hex) => (
                    <div key={hex} className="flex-1" style={{ backgroundColor: hex }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Tipografía */}
        <section id="tipografia" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">05. Tipografía</h2>
            <span className="text-xs text-[var(--ink-muted)]">Manrope (aprobado) · IBM Plex Mono (provisional)</span>
          </div>
          <div className="space-y-6 divide-y divide-[var(--surface-border-subtle)]">
            <div className="pb-4">
              <p className="text-xs font-mono text-[var(--ink-muted)]">Monumental · 700</p>
              <p className="text-4xl md:text-6xl font-bold tracking-[-0.03em] mt-1">
                Inteligencia en común.
              </p>
            </div>
            <div className="py-4">
              <p className="text-xs font-mono text-[var(--ink-muted)]">Editorial · 600</p>
              <p className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] mt-1">
                Construir para comprender.
              </p>
            </div>
            <div className="py-4">
              <p className="text-xs font-mono text-[var(--ink-muted)]">Lectura · 400</p>
              <p className="text-base md:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-2xl mt-1">
                Manrope aporta claridad contemporánea, excelente proporción en español y consistencia entre titular editorial e interfaz funcional.
              </p>
            </div>
            <div className="pt-4">
              <p className="text-xs font-mono text-[var(--ink-muted)]">Metadatos técnicos · IBM Plex Mono (tabular-nums)</p>
              <p className="font-mono text-sm tabular-nums mt-1">
                0123456789 · viewBox 0 0 600 300 · #F5F1E8 · #181818 · #BF282D
              </p>
            </div>
          </div>
        </section>

        {/* 06 Gramática */}
        <section id="gramatica" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">06. Gramática geométrica</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {GEOMETRIC_PRIMITIVES.map((prim) => (
              <div key={prim.id} className="border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)]">
                <div className="p-6 bg-[#F5F1E8] flex items-center justify-center">
                  <svg viewBox="0 0 120 120" className="w-20 h-20">
                    <g
                      dangerouslySetInnerHTML={{
                        __html: prim.renderSvg('#181818', '#BF282D', `gram-${prim.id}`),
                      }}
                    />
                  </svg>
                </div>
                <div className="p-3 border-t border-[var(--surface-border-subtle)]">
                  <p className="text-xs font-semibold">{prim.name}</p>
                  <p className="text-[11px] text-[var(--ink-muted)] capitalize mt-0.5">{prim.family}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 07 Archivo cultural */}
        <section id="archivo" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">07. Archivo cultural geométrico</h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setManisesGap((g) => (g === 2 ? 0 : 2))}
                className="text-xs px-2.5 py-1 border border-[var(--surface-border)] rounded-[2px] cursor-pointer"
              >
                Manises sep.: {manisesGap} u
              </button>
              <span className="text-xs text-[var(--ink-muted)]">Direcciones seleccionadas</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {CULTURAL_ARCHIVE.map((item) => (
              <div key={item.id} className="border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)]">
                <div className="p-6 bg-[#F5F1E8] flex items-center justify-center">
                  <div
                    className="w-24 h-24 [&>svg]:w-full [&>svg]:h-full"
                    dangerouslySetInnerHTML={{
                      __html: getCulturalSvgString(item.id, '#181818', {
                        size: 160,
                        manisesGap: item.id === 'comunidad-valenciana' ? manisesGap : undefined,
                      }),
                    }}
                  />
                </div>
                <div className="p-3 border-t border-[var(--surface-border-subtle)]">
                  <p className="text-[11px] text-[var(--ink-muted)]">{item.region}</p>
                  <p className="text-sm font-semibold">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 08 Colectividad */}
        <section id="colectividad" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">08. Colectividad</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Experimental / en producción</span>
          </div>
          <div
            className="border border-[var(--surface-border-subtle)] bg-[#F5F1E8] [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
            dangerouslySetInnerHTML={{ __html: sampleColectividad }}
          />
        </section>

        {/* 09 Genoma */}
        <section id="genoma" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">09. Genoma (herencia visual)</h2>
            <span className="text-xs text-[var(--ink-muted)]">Ejemplo sintético · Futuro</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div
              className="sm:col-span-5 border border-[var(--surface-border-subtle)] bg-[#F5F1E8] [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: sampleGenoma.svg }}
            />
            <div className="sm:col-span-7 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              <p>
                Arquitectura conceptual: geometría cultural → reglas estructurales → perfil de capacidad → identidad de familia → variación por versión.
              </p>
              <p className="font-mono text-xs text-[var(--ink-muted)]">
                Ejemplo hash: {sampleGenoma.hashHex} · Rotación heredada: {sampleGenoma.inheritedRotation}°
              </p>
            </div>
          </div>
        </section>

        {/* 10 Continuidad */}
        <section id="continuidad" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">10. Continuidad</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Experimental</span>
          </div>
          <div
            className="border border-[var(--surface-border-subtle)] bg-[#F5F1E8] [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
            dangerouslySetInnerHTML={{ __html: sampleContinuidad }}
          />
        </section>

        {/* 11 Mineral */}
        <section id="mineral" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">11. Sistema de diseño Mineral</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MineralButton variant="primary">Acción principal</MineralButton>
            <MineralButton variant="secondary">Acción secundaria</MineralButton>
            <MineralButton variant="contribute">Contribuir</MineralButton>
          </div>
          <p className="text-sm text-[var(--ink-secondary)]">
            Radios contenidos (2 px en controles, 0 px en obra gráfica), bordes de una línea fina, contraste WCAG AA y alternancia completa entre tema Caliza y tema Carbón.
          </p>
        </section>

        {/* 12 Iconografía */}
        <section id="iconografia" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">12. Iconografía simbólica (100 × 100)</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {SYMBOLIC_LIST.map((name) => (
              <div
                key={name}
                className="border border-[var(--surface-border-subtle)] p-6 flex items-center justify-between gap-4 bg-[var(--surface-elevated)]"
              >
                <div className="flex items-center gap-4">
                  <SymbolicIcon name={name} size={44} className="text-[var(--ink-primary)]" />
                  <span className="text-sm font-medium capitalize">{name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => downloadSvg(`enne-icono-${name}.svg`, getSymbolicIconSvgString(name))}
                  aria-label={`Descargar icono ${name}`}
                  className="text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  SVG
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 13 Movimiento */}
        <section id="movimiento" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">13. Identidad de movimiento</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <OriginSequence variant="light" />
        </section>

        {/* 14 Editorial */}
        <section id="editorial" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">14. Aplicaciones editoriales</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Plantilla</span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
            Cuadernos Enne establece una retícula editorial de 12 columnas en escritorio (64 px de margen, 24 px de medianil), 8 en tableta y 4 en móvil. Nunca publica notas ficticias ni utiliza fotografía genérica de banco.
          </p>
        </section>

        {/* 15 Dirección digital */}
        <section id="digital" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">15. Dirección de arte digital (portada 600 × 300)</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <div className="bg-[#F5F1E8] border border-[var(--surface-border-subtle)] overflow-hidden">
            <HeroMonumentalArtwork className="w-full h-auto block" />
          </div>
        </section>

        {/* 16 Compute */}
        <section id="compute" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">16. Visualización Compute</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Provisional y configurable</span>
          </div>
          <ComputeLegend />
        </section>

        {/* 17 Usos */}
        <section id="usos" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">17. Usos correctos e incorrectos</h2>
            <span className="text-xs text-[var(--ink-muted)]">Estado: Aprobado</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="border border-[var(--surface-border-subtle)] p-6 space-y-2">
              <p className="font-semibold text-[var(--ink-primary)]">Permitido</p>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                <li>Escribir siempre enne en minúsculas.</li>
                <li>Mantener el espacio negativo como sustracción vectorial real.</li>
                <li>Separar ambas n del logotipo con nitidez.</li>
                <li>Comunicar con honestidad la fase temprana del proyecto.</li>
              </ul>
            </div>
            <div className="border border-[var(--surface-border-subtle)] p-6 space-y-2">
              <p className="font-semibold text-[#A52024] dark:text-[#EC6F73]">Evitar</p>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                <li>No deformar círculos ni arcos mediante escalado no uniforme.</li>
                <li>No apilar bandas carbón-bermellón-ocre que evoquen banderas.</li>
                <li>No usar gradientes neón, 3D decorativo ni vidrio difuminado.</li>
                <li>No inventar modelos, métricas, nodos activos ni fechas.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 18 Descargas */}
        <section id="descargas" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--surface-border-subtle)] pb-3">
            <h2 className="text-2xl font-semibold">18. Descarga de activos vectoriales</h2>
            <span className="text-xs text-[var(--ink-muted)]">Formato SVG maestro</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Símbolo oficial (carbón)', file: 'enne-simbolo-carbon.svg', svg: getEnneSymbolSvgString('carbon', 240) },
              { label: 'Símbolo oficial (tilde bermellón)', file: 'enne-simbolo-bermellon.svg', svg: getEnneSymbolSvgString('vermilion-tilde', 240) },
              { label: 'Símbolo oficial (caliza)', file: 'enne-simbolo-caliza.svg', svg: getEnneSymbolSvgString('caliza', 240) },
              { label: 'Logotipo (carbón)', file: 'enne-wordmark-carbon.svg', svg: getEnneWordmarkSvgString('carbon', 360) },
              { label: 'Logotipo (dual bermellón)', file: 'enne-wordmark-dual.svg', svg: getEnneWordmarkSvgString('dual', 360) },
              { label: 'Logotipo (caliza)', file: 'enne-wordmark-caliza.svg', svg: getEnneWordmarkSvgString('caliza', 360) },
              { label: 'Composición portada 600 × 300', file: 'enne-portada-monumental.svg', svg: getHeroCompositionSvgString(1200) },
            ].map((asset) => (
              <button
                key={asset.file}
                type="button"
                onClick={() => downloadSvg(asset.file, asset.svg)}
                className="flex items-center justify-between gap-3 p-4 border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-muted)] transition-colors text-sm cursor-pointer"
              >
                <span className="font-medium text-[var(--ink-primary)]">{asset.label}</span>
                <Download size={15} strokeWidth={1.5} className="text-[var(--ink-muted)] shrink-0" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

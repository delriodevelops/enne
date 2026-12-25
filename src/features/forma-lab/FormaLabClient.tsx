'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Download, Lock, Unlock, RefreshCw, Save, Trash2 } from 'lucide-react';
import {
  GRAPHIC_PALETTES,
  type GraphicPaletteId,
} from '@/src/brand/tokens/palette';
import {
  GEOMETRIC_PRIMITIVES,
  PRIMITIVE_MAP,
  type PrimitiveId,
} from '@/src/brand/geometry/primitives';
import {
  CULTURAL_ARCHIVE,
  CULTURAL_ARCHIVE_MAP,
  getCulturalSvgString,
  type CulturalRegionId,
} from '@/src/brand/cultural-archive/archive';
import {
  DEFAULT_COLECTIVIDAD_CONFIG,
  FORMA_ENGINE_VERSION,
  type ColectividadConfig,
  type ColectividadModule,
  type ColectividadResult,
  type ContinuidadConfig,
  type FormaFormat,
  type OrganicityMode,
  type SymmetryMode,
} from '@/src/forma/core/types';
import {
  generateColectividad,
  renderColectividadSvg,
} from '@/src/forma/colectividad/engine';
import { generateGenoma } from '@/src/forma/genoma/engine';
import { generateContinuidadSvg } from '@/src/forma/continuidad/engine';
import {
  downloadJson,
  downloadPngFromSvg,
  downloadSvg,
} from '@/src/forma/exporters/export';
import {
  MineralButton,
  MineralInput,
  MineralSelect,
} from '@/src/components/mineral/BrandPrimitives';

type LabEngine = 'colectividad' | 'genoma' | 'continuidad' | 'archivo';
type ColectividadMode = 'generativo' | 'direccion';

interface SavedComposition {
  id: string;
  label: string;
  savedAt: string;
  config: ColectividadConfig;
  lockedModules: ColectividadModule[];
}

const STORAGE_KEY = 'enne-forma-saved-v1';

export function FormaLabClient() {
  const [engine, setEngine] = useState<LabEngine>('colectividad');
  const [mode, setMode] = useState<ColectividadMode>('generativo');

  // Colectividad state
  const [config, setConfig] = useState<ColectividadConfig>(DEFAULT_COLECTIVIDAD_CONFIG);
  const [lockedModules, setLockedModules] = useState<ColectividadModule[]>([]);
  const [candidateNonce, setCandidateNonce] = useState(0);
  const [saved, setSaved] = useState<SavedComposition[]>(() => []);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  // Genoma state (explicitly labeled synthetic examples)
  const [genomaId, setGenomaId] = useState('familia-ejemplo-norte');
  const [genomaCulture, setGenomaCulture] = useState<CulturalRegionId>('pais-vasco');
  const [genomaPalette, setGenomaPalette] = useState<GraphicPaletteId>('completa');
  const [genomaPrecision, setGenomaPrecision] = useState(0.6);
  const [genomaContinuity, setGenomaContinuity] = useState(0.55);
  const [genomaModularity, setGenomaModularity] = useState(0.5);
  const [genomaOpenness, setGenomaOpenness] = useState(0.55);

  // Continuidad state
  const [contConfig, setContConfig] = useState<ContinuidadConfig>({
    engineVersion: FORMA_ENGINE_VERSION,
    seed: 'enne-continuidad-01',
    palette: 'carbon',
    format: 'horizontal',
    mode: 'concentrico',
    density: 16,
    solidTransition: 0.6,
  });

  // Cultural archive controls
  const [manisesGap, setManisesGap] = useState<0 | 2>(2);
  const [manisesEdge, setManisesEdge] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) setSaved(JSON.parse(raw));
      } catch {
        // Ignore storage access errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const currentResult: ColectividadResult = useMemo(() => {
    return generateColectividad(
      { ...config, seed: candidateNonce === 0 ? config.seed : `${config.seed}-r${candidateNonce}` },
      { lockedModules, candidates: 6 }
    );
  }, [config, lockedModules, candidateNonce]);

  const currentColectividadSvg = useMemo(
    () => renderColectividadSvg(currentResult, 'lab-main'),
    [currentResult]
  );

  const candidates = useMemo(() => {
    if (mode !== 'direccion') return [];
    return [0, 1, 2, 3].map((idx) =>
      generateColectividad(
        {
          ...config,
          seed: `${config.seed}-opt-${candidateNonce}-${idx}`,
        },
        { lockedModules, candidates: 3 }
      )
    );
  }, [mode, config, lockedModules, candidateNonce]);

  const continuidadSvg = useMemo(() => generateContinuidadSvg(contConfig), [contConfig]);

  const genomaVersions = useMemo(
    () =>
      [1, 2, 3, 4].map((v) => ({
        version: v,
        ...generateGenoma({
          engineVersion: FORMA_ENGINE_VERSION,
          identifier: genomaId || 'familia-ejemplo',
          version: v,
          culturalBase: genomaCulture,
          palette: genomaPalette,
          profile: {
            precision: genomaPrecision,
            continuity: genomaContinuity,
            modularity: genomaModularity,
            openness: genomaOpenness,
          },
        }),
      })),
    [
      genomaId,
      genomaCulture,
      genomaPalette,
      genomaPrecision,
      genomaContinuity,
      genomaModularity,
      genomaOpenness,
    ]
  );

  const togglePrimitive = (id: PrimitiveId) => {
    setConfig((prev) => {
      const exists = prev.enabledFamilies.includes(id);
      if (exists && prev.enabledFamilies.length === 1) return prev;
      return {
        ...prev,
        enabledFamilies: exists
          ? prev.enabledFamilies.filter((p) => p !== id)
          : [...prev.enabledFamilies, id],
      };
    });
  };

  const toggleCultural = (id: CulturalRegionId) => {
    setConfig((prev) => ({
      ...prev,
      includeCultural: prev.includeCultural.includes(id)
        ? prev.includeCultural.filter((c) => c !== id)
        : [...prev.includeCultural, id],
    }));
  };

  const toggleModuleLock = (mod: ColectividadModule) => {
    setLockedModules((prev) => {
      const exists = prev.find((l) => l.col === mod.col && l.row === mod.row && l.span === mod.span);
      if (exists) {
        return prev.filter((l) => !(l.col === mod.col && l.row === mod.row && l.span === mod.span));
      }
      return [...prev, { ...mod, locked: true }];
    });
  };

  const isModuleLocked = (mod: ColectividadModule) =>
    lockedModules.some((l) => l.col === mod.col && l.row === mod.row && l.span === mod.span);

  const handleSaveCurrent = () => {
    const entry: SavedComposition = {
      id: `${Date.now()}`,
      label: `Composición ${saved.length + 1} (${config.seed})`,
      savedAt: new Date().toISOString(),
      config: currentResult.config,
      lockedModules,
    };
    const next = [entry, ...saved].slice(0, 12);
    setSaved(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setExportStatus('Composición guardada en el navegador.');
  };

  const handleDeleteSaved = (id: string) => {
    const next = saved.filter((s) => s.id !== id);
    setSaved(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleExportPng = async (name: string, svg: string) => {
    try {
      await downloadPngFromSvg(name, svg, 2);
      setExportStatus('Archivo PNG exportado.');
    } catch {
      setExportStatus('No se pudo exportar PNG en este navegador.');
    }
  };

  return (
    <div className="space-y-10">
      {/* Top Engine & Mode Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--surface-border-subtle)] pb-5">
        <div className="flex flex-wrap gap-1">
          {(
            [
              { id: 'colectividad', label: 'Colectividad' },
              { id: 'genoma', label: 'Genoma' },
              { id: 'continuidad', label: 'Continuidad' },
              { id: 'archivo', label: 'Archivo cultural' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setEngine(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                engine === tab.id
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {engine === 'colectividad' && (
          <div className="flex items-center gap-1 p-1 bg-[var(--surface-muted)] rounded-[2px] self-start">
            <button
              type="button"
              onClick={() => setMode('generativo')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer ${
                mode === 'generativo'
                  ? 'bg-[var(--surface-elevated)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              Modo generativo
            </button>
            <button
              type="button"
              onClick={() => setMode('direccion')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer ${
                mode === 'direccion'
                  ? 'bg-[var(--surface-elevated)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              Dirección de arte
            </button>
          </div>
        )}
      </div>

      {/* 1. COLECTIVIDAD */}
      {engine === 'colectividad' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Controls rail */}
          <aside className="lg:col-span-4 space-y-6 border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)] p-6">
            <div className="space-y-2">
              <label className="text-xs font-medium text-[var(--ink-secondary)] block">
                Semilla determinista
              </label>
              <div className="flex gap-2">
                <MineralInput
                  value={config.seed}
                  onChange={(e) => {
                    setCandidateNonce(0);
                    setConfig((p) => ({ ...p, seed: e.target.value }));
                  }}
                />
                <MineralButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  aria-label="Regenerar semilla"
                  onClick={() => setCandidateNonce((n) => n + 1)}
                  className="px-3"
                >
                  <RefreshCw size={15} strokeWidth={1.5} />
                </MineralButton>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--ink-secondary)]">Paleta</span>
                <MineralSelect
                  value={config.palette}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, palette: e.target.value as GraphicPaletteId }))
                  }
                >
                  {Object.values(GRAPHIC_PALETTES).map((pal) => (
                    <option key={pal.id} value={pal.id}>
                      {pal.label}
                    </option>
                  ))}
                </MineralSelect>
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--ink-secondary)]">Formato</span>
                <MineralSelect
                  value={config.format}
                  onChange={(e) => {
                    setLockedModules([]);
                    setConfig((p) => ({ ...p, format: e.target.value as FormaFormat }));
                  }}
                >
                  <option value="cuadrado">Cuadrado</option>
                  <option value="horizontal">Horizontal</option>
                  <option value="vertical">Vertical</option>
                </MineralSelect>
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--ink-secondary)]">Organicidad</span>
                <MineralSelect
                  value={config.organicity}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, organicity: e.target.value as OrganicityMode }))
                  }
                >
                  <option value="rigida">Rígida</option>
                  <option value="hibrida">Híbrida</option>
                  <option value="curvilinea">Curvilínea</option>
                </MineralSelect>
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--ink-secondary)]">Simetría</span>
                <MineralSelect
                  value={config.symmetry}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, symmetry: e.target.value as SymmetryMode }))
                  }
                >
                  <option value="ninguna">Ninguna</option>
                  <option value="horizontal">Horizontal</option>
                  <option value="vertical">Vertical</option>
                  <option value="radial">Radial</option>
                </MineralSelect>
              </label>
            </div>

            <div className="space-y-4 pt-2 border-t border-[var(--surface-border-subtle)]">
              <label className="block space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--ink-secondary)]">Densidad de retícula</span>
                  <span className="font-mono tabular-nums text-[var(--ink-primary)]">{config.density}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={6}
                  step={1}
                  value={config.density}
                  onChange={(e) => {
                    setLockedModules([]);
                    setConfig((p) => ({ ...p, density: Number(e.target.value) }));
                  }}
                  className="w-full accent-[#181818] dark:accent-[#F5F1E8]"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--ink-secondary)]">Diversidad máxima de familias</span>
                  <span className="font-mono tabular-nums text-[var(--ink-primary)]">{config.maxFamilies}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={config.maxFamilies}
                  onChange={(e) => setConfig((p) => ({ ...p, maxFamilies: Number(e.target.value) }))}
                  className="w-full accent-[#181818] dark:accent-[#F5F1E8]"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--ink-secondary)]">Espacio negativo objetivo</span>
                  <span className="font-mono tabular-nums text-[var(--ink-primary)]">
                    {Math.round(config.negativeSpace * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={0.6}
                  step={0.05}
                  value={config.negativeSpace}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, negativeSpace: Number(e.target.value) }))
                  }
                  className="w-full accent-[#181818] dark:accent-[#F5F1E8]"
                />
              </label>

              <label className="flex items-center gap-2.5 text-xs text-[var(--ink-primary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.multiscale}
                  onChange={(e) => setConfig((p) => ({ ...p, multiscale: e.target.checked }))}
                  className="accent-[#181818]"
                />
                <span>Jerarquía multiescala (módulos dominantes 2×2)</span>
              </label>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[var(--surface-border-subtle)]">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                Primitivas activas ({config.enabledFamilies.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {GEOMETRIC_PRIMITIVES.map((prim) => {
                  const active = config.enabledFamilies.includes(prim.id);
                  return (
                    <button
                      key={prim.id}
                      type="button"
                      onClick={() => togglePrimitive(prim.id)}
                      className={`px-2 py-1 text-[11px] rounded-[2px] border cursor-pointer transition-colors ${
                        active
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-transparent'
                          : 'border-[var(--surface-border-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {prim.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[var(--surface-border-subtle)]">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                Incluir geometrías del archivo cultural
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CULTURAL_ARCHIVE.map((item) => {
                  const active = config.includeCultural.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCultural(item.id)}
                      className={`px-2 py-1 text-[11px] rounded-[2px] border cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#BF282D] text-[#FCFAF6] border-transparent'
                          : 'border-[var(--surface-border-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.region}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Canvas & Art Direction area */}
          <div className="lg:col-span-8 space-y-6">
            {/* Main Interactive Composition */}
            <div className="border border-[var(--surface-border-subtle)] bg-[#F5F1E8] overflow-hidden">
              <svg
                viewBox={`0 0 ${currentResult.width} ${currentResult.height}`}
                className="w-full h-auto block"
                role="img"
                aria-label="Lienzo activo de Colectividad. Haz clic en cualquier módulo para bloquearlo o desbloquearlo."
              >
                <rect
                  width={currentResult.width}
                  height={currentResult.height}
                  fill={GRAPHIC_PALETTES[currentResult.config.palette].background}
                />
                {currentResult.modules.map((mod) => {
                  const x = mod.col * currentResult.cellSize;
                  const y = mod.row * currentResult.cellSize;
                  const size = mod.span * currentResult.cellSize;
                  const locked = isModuleLocked(mod);
                  let inner = '';
                  if (mod.kind === 'primitive' && mod.primitiveId) {
                    inner = PRIMITIVE_MAP[mod.primitiveId].renderSvg(
                      mod.primaryColor,
                      mod.secondaryColor,
                      `live-${mod.id}`
                    );
                  } else if (mod.kind === 'cultural' && mod.culturalId) {
                    inner = CULTURAL_ARCHIVE_MAP[mod.culturalId].renderSvg(mod.primaryColor, {
                      maskPrefix: `live-${mod.id}`,
                    });
                  }
                  return (
                    <g
                      key={mod.id}
                      onClick={() => toggleModuleLock(mod)}
                      className="cursor-pointer"
                    >
                      <rect x={x} y={y} width={size} height={size} fill="transparent" />
                      {inner && (
                        <g
                          transform={`translate(${x} ${y}) scale(${mod.span}) rotate(${mod.rotation} 60 60)`}
                          dangerouslySetInnerHTML={{ __html: inner }}
                        />
                      )}
                      {locked && (
                        <rect
                          x={x + 4}
                          y={y + 4}
                          width={size - 8}
                          height={size - 8}
                          fill="none"
                          stroke="#BF282D"
                          strokeWidth={4}
                          strokeDasharray="10 6"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Metadata & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--surface-border-subtle)] pb-5">
              <p className="text-xs font-mono tabular-nums text-[var(--ink-secondary)]">
                Familias: {currentResult.evaluation.uniqueFamilies}
                {' · '}Vacío: {Math.round(currentResult.evaluation.emptyRatio * 100)}%
                {' · '}Dominantes: {currentResult.evaluation.dominantCount}
                {' · '}Bloqueados: {lockedModules.length}
                {currentResult.evaluation.flagStripeRisk ? ' · Alerta banda cromática' : ''}
              </p>

              <div className="flex flex-wrap gap-2">
                {lockedModules.length > 0 && (
                  <MineralButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setLockedModules([])}
                  >
                    <Unlock size={14} strokeWidth={1.5} />
                    <span>Desbloquear todo</span>
                  </MineralButton>
                )}
                <MineralButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleSaveCurrent}
                >
                  <Save size={14} strokeWidth={1.5} />
                  <span>Guardar</span>
                </MineralButton>
                <MineralButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    downloadSvg(`enne-colectividad-${config.seed}.svg`, currentColectividadSvg);
                    setExportStatus('Archivo SVG descargado.');
                  }}
                >
                  <Download size={14} strokeWidth={1.5} />
                  <span>SVG</span>
                </MineralButton>
                <MineralButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    handleExportPng(`enne-colectividad-${config.seed}.png`, currentColectividadSvg)
                  }
                >
                  <span>PNG</span>
                </MineralButton>
                <MineralButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    downloadJson(`enne-colectividad-${config.seed}.json`, {
                      engineVersion: FORMA_ENGINE_VERSION,
                      config: currentResult.config,
                      lockedModules,
                    });
                    setExportStatus('Configuración JSON exportada.');
                  }}
                >
                  <span>JSON</span>
                </MineralButton>
              </div>
            </div>

            <p className="text-xs text-[var(--ink-muted)] flex items-center gap-1.5">
              <Lock size={12} strokeWidth={1.5} />
              <span>
                Haz clic en cualquier celda del lienzo para bloquearla y regenerar únicamente el resto. La evaluación automática ayuda a descartar colisiones pero no sustituye el criterio editorial.
              </span>
            </p>
            {exportStatus && (
              <p role="status" className="text-xs font-medium text-[#A52024] dark:text-[#EC6F73]">
                {exportStatus}
              </p>
            )}

            {/* Art Direction Mode: Candidate Strip */}
            {mode === 'direccion' && (
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                    Selección de candidatos
                  </h2>
                  <MineralButton
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setCandidateNonce((n) => n + 1)}
                  >
                    Nuevos candidatos
                  </MineralButton>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {candidates.map((cand, idx) => (
                    <button
                      key={cand.config.seed}
                      type="button"
                      onClick={() => {
                        setConfig((p) => ({ ...p, seed: cand.config.seed }));
                        setCandidateNonce(0);
                      }}
                      className="text-left border border-[var(--surface-border-subtle)] hover:border-[var(--ink-primary)] bg-[#F5F1E8] transition-colors cursor-pointer overflow-hidden"
                    >
                      <div
                        className="[&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                        dangerouslySetInnerHTML={{
                          __html: renderColectividadSvg(cand, `cand-${idx}`),
                        }}
                      />
                      <div className="px-2.5 py-2 bg-[var(--surface-elevated)] text-[11px] font-mono text-[var(--ink-secondary)]">
                        Opción {idx + 1} · {cand.evaluation.uniqueFamilies} fam.
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Saved curated compositions */}
            {saved.length > 0 && (
              <div className="space-y-3 pt-6 border-t border-[var(--surface-border-subtle)]">
                <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                  Composiciones guardadas ({saved.length})
                </h2>
                <div className="divide-y divide-[var(--surface-border-subtle)] border-y border-[var(--surface-border-subtle)]">
                  {saved.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                      <button
                        type="button"
                        onClick={() => {
                          setConfig(item.config);
                          setLockedModules(item.lockedModules);
                          setCandidateNonce(0);
                        }}
                        className="text-left hover:text-[#BF282D] transition-colors cursor-pointer"
                      >
                        <span className="font-medium text-[var(--ink-primary)]">{item.label}</span>
                        <span className="ml-2 text-xs text-[var(--ink-muted)] font-mono">
                          {new Date(item.savedAt).toLocaleDateString('es-ES')}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(item.id)}
                        aria-label={`Eliminar ${item.label}`}
                        className="p-1.5 text-[var(--ink-muted)] hover:text-[#BF282D] cursor-pointer"
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. GENOMA */}
      {engine === 'genoma' && (
        <div className="space-y-10">
          <div className="border border-[var(--surface-border-subtle)] bg-[var(--surface-muted)] p-5 text-sm text-[var(--ink-secondary)]">
            <strong className="font-semibold text-[var(--ink-primary)]">Ejemplos sintéticos internos:</strong>{' '}
            No existe ningún modelo público de enne todavía. Esta vista demuestra la herencia geométrica determinista (base cultural → reglas estructurales → perfil de capacidad → identidad de familia → variación por versión) a partir de identificadores de prueba.
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <aside className="lg:col-span-4 space-y-5 border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)] p-6">
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                  Identificador estable (ejemplo)
                </span>
                <MineralInput
                  value={genomaId}
                  onChange={(e) => setGenomaId(e.target.value)}
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                  Base cultural geométrica
                </span>
                <MineralSelect
                  value={genomaCulture}
                  onChange={(e) => setGenomaCulture(e.target.value as CulturalRegionId)}
                >
                  {CULTURAL_ARCHIVE.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.region} — {c.title}
                    </option>
                  ))}
                </MineralSelect>
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--ink-secondary)]">Paleta</span>
                <MineralSelect
                  value={genomaPalette}
                  onChange={(e) => setGenomaPalette(e.target.value as GraphicPaletteId)}
                >
                  {Object.values(GRAPHIC_PALETTES).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </MineralSelect>
              </label>

              {(
                [
                  { label: 'Precisión', val: genomaPrecision, set: setGenomaPrecision },
                  { label: 'Continuidad', val: genomaContinuity, set: setGenomaContinuity },
                  { label: 'Modularidad', val: genomaModularity, set: setGenomaModularity },
                  { label: 'Apertura (vacío)', val: genomaOpenness, set: setGenomaOpenness },
                ] as const
              ).map((ctrl) => (
                <label key={ctrl.label} className="block space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--ink-secondary)]">{ctrl.label}</span>
                    <span className="font-mono tabular-nums">{ctrl.val.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={ctrl.val}
                    onChange={(e) => ctrl.set(Number(e.target.value))}
                    className="w-full accent-[#181818] dark:accent-[#F5F1E8]"
                  />
                </label>
              ))}
            </aside>

            <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {genomaVersions.map((item) => (
                  <div
                    key={item.version}
                    className="border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)]"
                  >
                    <div
                      className="bg-[#F5F1E8] [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                      dangerouslySetInnerHTML={{ __html: item.svg }}
                    />
                    <div className="p-4 flex items-center justify-between gap-3 border-t border-[var(--surface-border-subtle)]">
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink-primary)]">
                          Versión sintética {item.version}
                        </p>
                        <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                          Hash {item.hashHex} · Rot. {item.inheritedRotation}° · Anillos {item.ringCount}
                        </p>
                      </div>
                      <MineralButton
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => downloadSvg(`genoma-${genomaId}-v${item.version}.svg`, item.svg)}
                      >
                        SVG
                      </MineralButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. CONTINUIDAD */}
      {engine === 'continuidad' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-4 space-y-5 border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)] p-6">
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--ink-secondary)]">Semilla</span>
              <MineralInput
                value={contConfig.seed}
                onChange={(e) => setContConfig((p) => ({ ...p, seed: e.target.value }))}
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--ink-secondary)]">Modo óptico</span>
              <MineralSelect
                value={contConfig.mode}
                onChange={(e) =>
                  setContConfig((p) => ({
                    ...p,
                    mode: e.target.value as ContinuidadConfig['mode'],
                  }))
                }
              >
                <option value="concentrico">Concéntrico</option>
                <option value="frecuencia">Frecuencia lineal</option>
                <option value="tangencial">Arcos tangenciales</option>
              </MineralSelect>
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--ink-secondary)]">Paleta</span>
              <MineralSelect
                value={contConfig.palette}
                onChange={(e) =>
                  setContConfig((p) => ({ ...p, palette: e.target.value as GraphicPaletteId }))
                }
              >
                {Object.values(GRAPHIC_PALETTES).map((pal) => (
                  <option key={pal.id} value={pal.id}>
                    {pal.label}
                  </option>
                ))}
              </MineralSelect>
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--ink-secondary)]">Formato</span>
              <MineralSelect
                value={contConfig.format}
                onChange={(e) =>
                  setContConfig((p) => ({ ...p, format: e.target.value as FormaFormat }))
                }
              >
                <option value="horizontal">Horizontal</option>
                <option value="cuadrado">Cuadrado</option>
                <option value="vertical">Vertical</option>
              </MineralSelect>
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--ink-secondary)]">Frecuencia de líneas</span>
                <span className="font-mono tabular-nums">{contConfig.density}</span>
              </div>
              <input
                type="range"
                min={6}
                max={28}
                step={1}
                value={contConfig.density}
                onChange={(e) => setContConfig((p) => ({ ...p, density: Number(e.target.value) }))}
                className="w-full accent-[#181818] dark:accent-[#F5F1E8]"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--ink-secondary)]">Transición línea a masa</span>
                <span className="font-mono tabular-nums">{contConfig.solidTransition.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={contConfig.solidTransition}
                onChange={(e) =>
                  setContConfig((p) => ({ ...p, solidTransition: Number(e.target.value) }))
                }
                className="w-full accent-[#181818] dark:accent-[#F5F1E8]"
              />
            </label>
          </aside>

          <div className="lg:col-span-8 space-y-5">
            <div
              className="border border-[var(--surface-border-subtle)] bg-[#F5F1E8] [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: continuidadSvg }}
            />
            <div className="flex flex-wrap gap-2">
              <MineralButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => downloadSvg(`enne-continuidad-${contConfig.mode}.svg`, continuidadSvg)}
              >
                Descargar SVG
              </MineralButton>
              <MineralButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => handleExportPng(`enne-continuidad-${contConfig.mode}.png`, continuidadSvg)}
              >
                Descargar PNG
              </MineralButton>
              <MineralButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => downloadJson(`enne-continuidad-${contConfig.mode}.json`, contConfig)}
              >
                Exportar JSON
              </MineralButton>
            </div>
          </div>
        </div>
      )}

      {/* 4. ARCHIVO CULTURAL */}
      {engine === 'archivo' && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--surface-border-subtle)] pb-4">
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl">
              Nueve interpretaciones geométricas contemporáneas en sistema normalizado 120 × 120 u. No son emblemas oficiales ni banderas; constituyen direcciones de diseño extensibles sujetas a refinamiento óptico final.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setManisesGap((g) => (g === 2 ? 0 : 2))}
                className="px-3 py-1.5 text-xs font-medium rounded-[2px] border border-[var(--surface-border)] hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                Manises sep.: {manisesGap} u
              </button>
              <button
                type="button"
                onClick={() => setManisesEdge((v) => !v)}
                className="px-3 py-1.5 text-xs font-medium rounded-[2px] border border-[var(--surface-border)] hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                {manisesEdge ? 'Borde a borde' : 'Con margen 4 u'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CULTURAL_ARCHIVE.map((item) => {
              const svg = getCulturalSvgString(item.id, '#181818', {
                size: 240,
                manisesGap: item.id === 'comunidad-valenciana' ? manisesGap : undefined,
                edgeToEdge: item.id === 'comunidad-valenciana' ? manisesEdge : undefined,
              });
              return (
                <article
                  key={item.id}
                  className="border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)] flex flex-col justify-between"
                >
                  <div className="p-8 bg-[#F5F1E8] flex items-center justify-center">
                    <div
                      className="w-40 h-40 [&>svg]:w-full [&>svg]:h-full"
                      dangerouslySetInnerHTML={{ __html: svg }}
                    />
                  </div>
                  <div className="p-5 space-y-3 border-t border-[var(--surface-border-subtle)]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[var(--ink-muted)]">{item.region}</p>
                        <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
                          {item.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => downloadSvg(`enne-archivo-${item.id}.svg`, svg)}
                        className="text-xs font-medium px-2.5 py-1.5 border border-[var(--surface-border)] rounded-[2px] hover:bg-[var(--surface-muted)] cursor-pointer"
                      >
                        SVG
                      </button>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.inspiration} {item.note}
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)]">
                      Estado:{' '}
                      {item.status === 'direccion-seleccionada'
                        ? 'Dirección seleccionada'
                        : 'Requiere refinamiento óptico'}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

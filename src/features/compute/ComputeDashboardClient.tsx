'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AVAILABILITY_LABELS,
  HARDWARE_FAMILY_META,
  SYNTHETIC_DEMO_SYSTEMS,
  type AvailabilityWindow,
  type ComputeSummaryResponse,
  type HardwareFamily,
} from '@/src/features/compute/types';
import {
  ComputeGeometryField,
  ComputeLegend,
  type ComputeGeometryItem,
} from '@/src/components/compute/ComputeVisualization';
import { MineralButton, MineralLinkButton } from '@/src/components/mineral/BrandPrimitives';

interface DistributionItem {
  hardwareFamily: HardwareFamily;
  deviceCount: number;
  verificationStatus: 'autodeclarado' | 'verificado';
  liveStatus: ComputeGeometryItem['liveStatus'];
  availability: AvailabilityWindow;
}

export function ComputeDashboardClient({
  initialSummary,
  initialDistribution,
}: {
  initialSummary: ComputeSummaryResponse;
  initialDistribution: DistributionItem[];
}) {
  const [summary, setSummary] = useState(initialSummary);
  const [distribution, setDistribution] = useState(initialDistribution);
  const [showSynthetic, setShowSynthetic] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const [sRes, dRes] = await Promise.all([
        fetch('/api/v1/compute/summary', { cache: 'no-store' }),
        fetch('/api/v1/compute/distribution', { cache: 'no-store' }),
      ]);
      if (sRes.ok) setSummary(await sRes.json());
      if (dRes.ok) {
        const dJson = await dRes.json();
        setDistribution(dJson.items ?? []);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const displayedItems: ComputeGeometryItem[] = showSynthetic
    ? SYNTHETIC_DEMO_SYSTEMS.map((s) => ({
        id: s.id,
        hardwareFamily: s.hardwareFamily,
        deviceCount: s.deviceCount,
        liveStatus: s.liveStatus,
      }))
    : distribution.map((d, idx) => ({
        id: `real-${idx}`,
        hardwareFamily: d.hardwareFamily,
        deviceCount: d.deviceCount,
        liveStatus: d.liveStatus,
      }));

  const families: HardwareFamily[] = [
    'dedicated-gpu',
    'integrated-ai-workstation',
    'apple-silicon',
    'cpu-other',
  ];

  const availabilities = Object.keys(AVAILABILITY_LABELS) as AvailabilityWindow[];

  return (
    <div className="space-y-16">
      {/* Honest persistence notice */}
      <div className="border-y border-[var(--surface-border-subtle)] py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <p className="text-sm font-medium text-[var(--ink-primary)]">
            Fase actual: inventario voluntario (sin red distribuida activa)
          </p>
          <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
            {summary.persistenceNotice}
            {summary.lastUpdatedAt
              ? ` Última actualización: ${new Date(summary.lastUpdatedAt).toLocaleString('es-ES')}.`
              : ' Todavía no hay registros almacenados.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <MineralButton
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            {refreshing ? 'Actualizando…' : 'Actualizar datos'}
          </MineralButton>
          <MineralLinkButton href="/participar" variant="contribute" size="sm">
            Registrar hardware
          </MineralLinkButton>
        </div>
      </div>

      {/* Key metrics with strict memory category separation */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        <div className="space-y-1">
          <p className="text-xs text-[var(--ink-muted)]">Participantes</p>
          <p className="font-mono text-3xl md:text-4xl font-medium tabular-nums text-[var(--ink-primary)]">
            {summary.participantsCount}
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            Equipos multi-GPU cuentan como un único participante.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[var(--ink-muted)]">Sistemas físicos</p>
          <p className="font-mono text-3xl md:text-4xl font-medium tabular-nums text-[var(--ink-primary)]">
            {summary.systemsCount}
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            {summary.devicesCount} {summary.devicesCount === 1 ? 'dispositivo' : 'dispositivos'} declarados en total.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[var(--ink-muted)]">VRAM dedicada</p>
          <p className="font-mono text-3xl md:text-4xl font-medium tabular-nums text-[var(--ink-primary)]">
            {summary.totalDedicatedMemoryGb} GB
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            No se suma con memoria unificada ni constituye un pool contiguo.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[var(--ink-muted)]">Memoria unificada</p>
          <p className="font-mono text-3xl md:text-4xl font-medium tabular-nums text-[var(--ink-primary)]">
            {summary.totalUnifiedMemoryGb} GB
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            RAM de sistema declarada aparte: {summary.totalSystemRamGb} GB.
          </p>
        </div>
      </div>

      {/* Geometric representation */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-[var(--ink-primary)]">
              Mapa geométrico del inventario
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              La forma indica la familia de hardware; el relleno y trazo indican estado operativo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSynthetic((v) => !v)}
            className="text-xs font-medium px-3.5 py-2 rounded-[2px] border border-[var(--surface-border)] text-[var(--ink-primary)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            {showSynthetic
              ? 'Volver al inventario real'
              : 'Mostrar ejemplo sintético'}
          </button>
        </div>

        <ComputeGeometryField
          items={displayedItems}
          isSynthetic={showSynthetic}
        />
        <ComputeLegend />
      </section>

      {/* Distribution tables */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-[var(--surface-border-subtle)] pt-12">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-xl font-semibold text-[var(--ink-primary)]">
            Distribución por familia de hardware
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--surface-border)] text-xs text-[var(--ink-muted)]">
                  <th className="py-3 pr-4 font-medium">Familia</th>
                  <th className="py-3 px-4 font-medium">Geometría</th>
                  <th className="py-3 px-4 font-medium text-right">Sistemas</th>
                  <th className="py-3 pl-4 font-medium text-right">Dispositivos</th>
                </tr>
              </thead>
              <tbody>
                {families.map((family) => (
                  <tr
                    key={family}
                    className="border-b border-[var(--surface-border-subtle)] text-[var(--ink-primary)]"
                  >
                    <td className="py-3.5 pr-4 font-medium">
                      {HARDWARE_FAMILY_META[family].shortLabel}
                    </td>
                    <td className="py-3.5 px-4 text-[var(--ink-secondary)]">
                      {HARDWARE_FAMILY_META[family].geometryName}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-right">
                      {summary.familyCounts[family].systems}
                    </td>
                    <td className="py-3.5 pl-4 font-mono tabular-nums text-right">
                      {summary.familyCounts[family].devices}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-xl font-semibold text-[var(--ink-primary)]">
            Disponibilidad declarada
          </h2>
          <dl className="divide-y divide-[var(--surface-border-subtle)] border-y border-[var(--surface-border-subtle)] text-sm">
            {availabilities.map((key) => (
              <div key={key} className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[var(--ink-secondary)]">{AVAILABILITY_LABELS[key]}</dt>
                <dd className="font-mono tabular-nums text-[var(--ink-primary)]">
                  {summary.availabilityCounts[key]}
                </dd>
              </div>
            ))}
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-[var(--ink-primary)] font-medium">
                Disponibilidad potencial estimada
              </dt>
              <dd className="font-mono tabular-nums text-[var(--ink-primary)]">
                {summary.estimatedWeeklyDeviceHours} h/sem
              </dd>
            </div>
          </dl>
          <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
            Las horas estimadas no equivalen a rendimiento efectivo de entrenamiento ni a disponibilidad confirmada en tiempo real.
          </p>
        </div>
      </section>

      {/* Future live telemetry & capacity requests */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[var(--surface-border-subtle)] pt-12">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[var(--ink-muted)]">Campañas de cómputo</p>
          <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
            No hay ninguna campaña activa
          </h3>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Las solicitudes de capacidad solo se publicarán cuando exista una carga de trabajo documentada con requisitos reales de hardware, memoria y conectividad.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium text-[var(--ink-muted)]">Telemetría futura</p>
          <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
            Nodos conectados ahora: {summary.liveConnectedNodes}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
            Un sistema registrado nunca aparecerá como conectado sin un latido reciente y válido de un futuro agente local opcional. Consulta o gestiona tus equipos en{' '}
            <Link href="/cuenta/recursos" className="underline underline-offset-4 text-[var(--ink-primary)] hover:text-[#BF282D]">
              Mis recursos
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

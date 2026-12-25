'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AVAILABILITY_LABELS,
  CONTRIBUTION_AREA_LABELS,
  HARDWARE_FAMILY_META,
  type AvailabilityWindow,
  type ContributionArea,
  type HardwareFamily,
} from '@/src/features/compute/types';
import { HardwareGlyph } from '@/src/components/compute/ComputeVisualization';
import {
  MineralButton,
  MineralInput,
  MineralSelect,
  MineralTextarea,
} from '@/src/components/mineral/BrandPrimitives';

const ALL_AREAS = Object.keys(CONTRIBUTION_AREA_LABELS) as ContributionArea[];
const ALL_FAMILIES = Object.keys(HARDWARE_FAMILY_META) as HardwareFamily[];
const ALL_AVAILABILITY = Object.keys(AVAILABILITY_LABELS) as AvailabilityWindow[];

export function ParticiparClient() {
  const [areas, setAreas] = useState<ContributionArea[]>(['computo']);
  const [hardwareFamily, setHardwareFamily] = useState<HardwareFamily>('dedicated-gpu');
  const [systemModel, setSystemModel] = useState('');
  const [acceleratorModel, setAcceleratorModel] = useState('');
  const [deviceCount, setDeviceCount] = useState('1');
  const [dedicatedMemoryGbPerDevice, setDedicatedMemoryGbPerDevice] = useState('');
  const [unifiedMemoryGb, setUnifiedMemoryGb] = useState('');
  const [systemRamGb, setSystemRamGb] = useState('');
  const [operatingSystem, setOperatingSystem] = useState('');
  const [availability, setAvailability] = useState<AvailabilityWindow>('por-definir');
  const [estimatedWeeklyHours, setEstimatedWeeklyHours] = useState('');
  const [networkNotes, setNetworkNotes] = useState('');
  const [technicalNotes, setTechnicalNotes] = useState('');
  const [consentAcknowledged, setConsentAcknowledged] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  const familyMeta = HARDWARE_FAMILY_META[hardwareFamily];

  const toggleArea = (area: ContributionArea) => {
    setAreas((prev) =>
      prev.includes(area)
        ? prev.length > 1
          ? prev.filter((a) => a !== area)
          : prev
        : [...prev, area]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessId(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/v1/me/systems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hardwareFamily,
          systemModel,
          acceleratorModel,
          deviceCount: Number(deviceCount),
          dedicatedMemoryGbPerDevice: familyMeta.usesDedicatedMemory
            ? dedicatedMemoryGbPerDevice || null
            : null,
          unifiedMemoryGb: familyMeta.usesUnifiedMemory ? unifiedMemoryGb || null : null,
          systemRamGb: systemRamGb || null,
          operatingSystem,
          availability,
          estimatedWeeklyHours: estimatedWeeklyHours || null,
          contributionAreas: areas,
          networkNotes,
          technicalNotes,
          consentAcknowledged,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'No se pudo guardar el registro.');
        return;
      }
      setSuccessId(data.system?.id ?? 'ok');
      setSystemModel('');
      setAcceleratorModel('');
      setDedicatedMemoryGbPerDevice('');
      setUnifiedMemoryGb('');
      setSystemRamGb('');
      setEstimatedWeeklyHours('');
      setNetworkNotes('');
      setTechnicalNotes('');
      setConsentAcknowledged(false);
    } catch {
      setError('Error de red al enviar el registro.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12 max-w-4xl">
      {/* Step 1: Contribution areas */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-[var(--ink-primary)]">
          1. Áreas en las que te interesa participar
        </legend>
        <div className="flex flex-wrap gap-2">
          {ALL_AREAS.map((area) => {
            const active = areas.includes(area);
            return (
              <button
                key={area}
                type="button"
                onClick={() => toggleArea(area)}
                aria-pressed={active}
                className={`px-3.5 py-2 text-xs font-medium rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-transparent'
                    : 'bg-[var(--surface-elevated)] text-[var(--ink-secondary)] border-[var(--surface-border)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {CONTRIBUTION_AREA_LABELS[area]}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Step 2: Hardware family */}
      <fieldset className="space-y-4 border-t border-[var(--surface-border-subtle)] pt-10">
        <legend className="text-lg font-semibold text-[var(--ink-primary)]">
          2. Familia de hardware
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ALL_FAMILIES.map((fam) => {
            const active = hardwareFamily === fam;
            const meta = HARDWARE_FAMILY_META[fam];
            return (
              <button
                key={fam}
                type="button"
                onClick={() => setHardwareFamily(fam)}
                aria-pressed={active}
                className={`text-left p-5 border rounded-[2px] flex items-start gap-4 transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--ink-primary)] bg-[var(--surface-elevated)]'
                    : 'border-[var(--surface-border-subtle)] hover:border-[var(--surface-border)] bg-transparent'
                }`}
              >
                <div className="shrink-0 pt-0.5">
                  <HardwareGlyph family={fam} size={34} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {meta.label}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {meta.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Step 3: Conditional technical specs */}
      <div className="space-y-6 border-t border-[var(--surface-border-subtle)] pt-10">
        <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
          3. Características del equipo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Modelo o descripción del sistema *
            </span>
            <MineralInput
              required
              value={systemModel}
              onChange={(e) => setSystemModel(e.target.value)}
              placeholder="Ej.: Estación de trabajo propia, Mac Studio, servidor"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Acelerador / chip (si aplica)
            </span>
            <MineralInput
              value={acceleratorModel}
              onChange={(e) => setAcceleratorModel(e.target.value)}
              placeholder="Ej.: RTX 4090, M2 Ultra, DGX Spark"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Número de dispositivos en este equipo *
            </span>
            <MineralInput
              type="number"
              min={1}
              max={64}
              required
              value={deviceCount}
              onChange={(e) => setDeviceCount(e.target.value)}
            />
          </label>

          {familyMeta.usesDedicatedMemory && (
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--ink-secondary)]">
                VRAM dedicada por dispositivo (GB)
              </span>
              <MineralInput
                type="number"
                min={1}
                max={2048}
                step="0.5"
                value={dedicatedMemoryGbPerDevice}
                onChange={(e) => setDedicatedMemoryGbPerDevice(e.target.value)}
                placeholder="Ej.: 24"
              />
            </label>
          )}

          {familyMeta.usesUnifiedMemory && (
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--ink-secondary)]">
                Memoria unificada o compartida total (GB)
              </span>
              <MineralInput
                type="number"
                min={4}
                max={4096}
                step="1"
                value={unifiedMemoryGb}
                onChange={(e) => setUnifiedMemoryGb(e.target.value)}
                placeholder="Ej.: 64 o 128"
              />
            </label>
          )}

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              RAM del sistema (GB, opcional)
            </span>
            <MineralInput
              type="number"
              min={1}
              max={8192}
              value={systemRamGb}
              onChange={(e) => setSystemRamGb(e.target.value)}
              placeholder="Ej.: 64"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Sistema operativo
            </span>
            <MineralInput
              value={operatingSystem}
              onChange={(e) => setOperatingSystem(e.target.value)}
              placeholder="Ej.: Linux Ubuntu 24.04, macOS"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Disponibilidad orientativa
            </span>
            <MineralSelect
              value={availability}
              onChange={(e) => setAvailability(e.target.value as AvailabilityWindow)}
            >
              {ALL_AVAILABILITY.map((key) => (
                <option key={key} value={key}>
                  {AVAILABILITY_LABELS[key]}
                </option>
              ))}
            </MineralSelect>
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Horas semanales estimadas (opcional)
            </span>
            <MineralInput
              type="number"
              min={0}
              max={168}
              value={estimatedWeeklyHours}
              onChange={(e) => setEstimatedWeeklyHours(e.target.value)}
              placeholder="Ej.: 20"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Capacidad de red (opcional, sin IP ni hostname)
            </span>
            <MineralInput
              value={networkNotes}
              onChange={(e) => setNetworkNotes(e.target.value)}
              placeholder="Ej.: Fibra simétrica 1 Gbps"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Notas técnicas (opcional)
            </span>
            <MineralTextarea
              rows={2}
              value={technicalNotes}
              onChange={(e) => setTechnicalNotes(e.target.value)}
              placeholder="Detalles de interconexión, refrigeración o limitaciones."
            />
          </label>
        </div>
      </div>

      {/* Explicit consent boundary */}
      <div className="border-t border-[var(--surface-border-subtle)] pt-8 space-y-5">
        <div className="bg-[var(--surface-muted)] p-6 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <p className="font-semibold text-[var(--ink-primary)]">
            Alcance del registro voluntario
          </p>
          <p>
            Registrar hardware no lo conecta a ninguna red distribuida, no autoriza ejecución remota y no comienza a consumir recursos. Cualquier carga de trabajo futura requerirá una aceptación independiente y explícita.
          </p>
          <label className="flex items-start gap-3 pt-2 cursor-pointer text-[var(--ink-primary)]">
            <input
              type="checkbox"
              checked={consentAcknowledged}
              onChange={(e) => setConsentAcknowledged(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#BF282D]"
            />
            <span className="text-sm font-medium">
              Entiendo que este registro es meramente informativo y que podré editarlo o eliminarlo en cualquier momento.
            </span>
          </label>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-[#A52024] dark:text-[#EC6F73]">
            {error}
          </p>
        )}

        {successId && (
          <div
            role="status"
            className="border border-[var(--surface-border)] bg-[var(--surface-elevated)] p-5 space-y-2 text-sm"
          >
            <p className="font-semibold text-[var(--ink-primary)]">
              Registro guardado correctamente en el inventario local de desarrollo.
            </p>
            <p className="text-[var(--ink-secondary)]">
              Puedes revisarlo, editarlo o eliminarlo en{' '}
              <Link href="/cuenta/recursos" className="underline underline-offset-4 text-[var(--ink-primary)]">
                Mis recursos
              </Link>
              , o consultar el agregado anónimo en{' '}
              <Link href="/compute" className="underline underline-offset-4 text-[var(--ink-primary)]">
                enne / compute
              </Link>
              .
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <MineralButton
            type="submit"
            variant="contribute"
            size="lg"
            disabled={submitting}
          >
            {submitting ? 'Guardando registro…' : 'Registrar equipo'}
          </MineralButton>
          <Link
            href="/cuenta/recursos"
            className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] underline underline-offset-4"
          >
            Gestionar mis recursos
          </Link>
        </div>
      </div>
    </form>
  );
}

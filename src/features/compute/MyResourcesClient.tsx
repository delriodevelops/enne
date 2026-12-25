'use client';

import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  AVAILABILITY_LABELS,
  HARDWARE_FAMILY_META,
  type SystemRecord,
} from '@/src/features/compute/types';
import { HardwareGlyph } from '@/src/components/compute/ComputeVisualization';
import {
  EmptyState,
  MineralButton,
  MineralLinkButton,
} from '@/src/components/mineral/BrandPrimitives';

export function MyResourcesClient() {
  const [systems, setSystems] = useState<SystemRecord[]>([]);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/v1/me/systems', { cache: 'no-store' });
        const data = await res.json();
        if (!active) return;
        if (!res.ok) {
          setError(data.error || 'No se pudieron cargar los recursos.');
          return;
        }
        setSystems(data.systems ?? []);
        setNotice(data.notice ?? '');
      } catch {
        if (active) setError('Error de conexión al consultar tus recursos.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/v1/me/systems/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'No se pudo eliminar el registro.');
        return;
      }
      setSystems((prev) => prev.filter((s) => s.id !== id));
    } catch {
      setError('Error de red al eliminar el equipo.');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <p className="text-sm text-[var(--ink-muted)]">Cargando recursos registrados…</p>
    );
  }

  return (
    <div className="space-y-8">
      {notice && (
        <p className="text-xs leading-relaxed text-[var(--ink-muted)] border-b border-[var(--surface-border-subtle)] pb-4">
          {notice}
        </p>
      )}

      {error && (
        <p role="alert" className="text-sm font-medium text-[#A52024] dark:text-[#EC6F73]">
          {error}
        </p>
      )}

      {systems.length === 0 ? (
        <EmptyState
          title="No tienes equipos registrados en esta sesión"
          description="Cuando registres hardware de forma voluntaria aparecerá listado aquí para que puedas consultarlo o eliminarlo en cualquier momento."
          action={
            <MineralLinkButton href="/participar" variant="contribute" size="md">
              Registrar primer equipo
            </MineralLinkButton>
          }
        />
      ) : (
        <div className="divide-y divide-[var(--surface-border-subtle)] border-y border-[var(--surface-border-subtle)]">
          {systems.map((sys) => (
            <div
              key={sys.id}
              className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 pt-1">
                  <HardwareGlyph family={sys.hardwareFamily} size={40} />
                </div>
                <div className="space-y-1.5">
                  <p className="text-base font-semibold text-[var(--ink-primary)]">
                    {sys.systemModel}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {HARDWARE_FAMILY_META[sys.hardwareFamily].shortLabel}
                    {' · '}
                    {sys.deviceCount} {sys.deviceCount === 1 ? 'dispositivo' : 'dispositivos'}
                    {sys.dedicatedMemoryGbPerDevice
                      ? ` · ${sys.dedicatedMemoryGbPerDevice} GB VRAM/disp.`
                      : ''}
                    {sys.unifiedMemoryGb ? ` · ${sys.unifiedMemoryGb} GB unificada` : ''}
                    {sys.systemRamGb ? ` · ${sys.systemRamGb} GB RAM` : ''}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {AVAILABILITY_LABELS[sys.availability]} · Estado: autodeclarado · Sin agente conectado
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start md:self-center">
                <MineralButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => handleDelete(sys.id)}
                  disabled={deletingId === sys.id}
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                  <span>{deletingId === sys.id ? 'Eliminando…' : 'Eliminar'}</span>
                </MineralButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

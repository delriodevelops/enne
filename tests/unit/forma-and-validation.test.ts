import { describe, expect, it } from 'vitest';
import {
  DEFAULT_COLECTIVIDAD_CONFIG,
  FORMA_ENGINE_VERSION,
} from '@/src/forma/core/types';
import {
  generateColectividad,
  renderColectividadSvg,
} from '@/src/forma/colectividad/engine';
import { generateContinuidadSvg } from '@/src/forma/continuidad/engine';
import { generateGenoma } from '@/src/forma/genoma/engine';
import { validateSystemPayload } from '@/src/features/compute/validation';

describe('Forma deterministic generation', () => {
  it('reproduces Colectividad identically for identical canonical inputs', () => {
    const config = { ...DEFAULT_COLECTIVIDAD_CONFIG, seed: 'phase0-determinism' };
    const first = generateColectividad(config, { candidates: 6 });
    const second = generateColectividad(config, { candidates: 6 });
    expect(second).toEqual(first);
    expect(renderColectividadSvg(second, 'test')).toBe(renderColectividadSvg(first, 'test'));
    expect(first.config.engineVersion).toBe(FORMA_ENGINE_VERSION);
    expect(first.modules.length).toBeGreaterThan(0);
    for (const mod of first.modules) {
      expect(mod.col).toBeGreaterThanOrEqual(0);
      expect(mod.row).toBeGreaterThanOrEqual(0);
      expect(mod.col + mod.span).toBeLessThanOrEqual(first.cols);
      expect(mod.row + mod.span).toBeLessThanOrEqual(first.rows);
    }
  });

  it('changes Colectividad output when the seed changes', () => {
    const a = renderColectividadSvg(
      generateColectividad({ ...DEFAULT_COLECTIVIDAD_CONFIG, seed: 'seed-a' }, { candidates: 6 }),
      'seed-a'
    );
    const b = renderColectividadSvg(
      generateColectividad({ ...DEFAULT_COLECTIVIDAD_CONFIG, seed: 'seed-b' }, { candidates: 6 }),
      'seed-b'
    );
    expect(a).not.toBe(b);
  });

  it('reproduces Continuidad and Genoma identically for identical inputs', () => {
    const continuidadConfig = {
      engineVersion: FORMA_ENGINE_VERSION,
      seed: 'phase0-continuidad',
      palette: 'completa' as const,
      format: 'cuadrado' as const,
      mode: 'concentrico' as const,
      density: 14,
      solidTransition: 0.5,
    };
    expect(generateContinuidadSvg(continuidadConfig)).toBe(
      generateContinuidadSvg(continuidadConfig)
    );

    const genomaConfig = {
      engineVersion: FORMA_ENGINE_VERSION,
      identifier: 'demo-seed',
      version: 2,
      culturalBase: 'pais-vasco' as const,
      palette: 'completa' as const,
      profile: { precision: 0.7, continuity: 0.6, modularity: 0.5, openness: 0.4 },
    };
    const first = generateGenoma(genomaConfig);
    const second = generateGenoma(genomaConfig);
    expect(second).toEqual(first);
    expect(first.svg).toContain('viewBox="0 0 360 360"');

    const otherVersion = generateGenoma({ ...genomaConfig, version: 3 });
    expect(otherVersion.hashHex).toBe(first.hashHex);
    expect(otherVersion.svg).not.toBe(first.svg);
  });
});

describe('Compute system payload validation', () => {
  const validPayload = {
    hardwareFamily: 'dedicated-gpu',
    systemModel: 'Equipo de prueba',
    acceleratorModel: 'GPU genérica',
    deviceCount: 2,
    dedicatedMemoryGbPerDevice: 24,
    unitedMemoryGb: 999,
    systemRamGb: 64,
    operatingSystem: 'Linux',
    availability: 'nocturna',
    estimatedWeeklyHours: 20,
    contributionAreas: ['computo', 'evaluacion'],
    networkNotes: '',
    technicalNotes: 'Notas técnicas',
    consentAcknowledged: true,
  };

  it('accepts a valid declaration and keeps memory pools separate', () => {
    const result = validateSystemPayload(validPayload);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.hardwareFamily).toBe('dedicated-gpu');
      expect(result.data.deviceCount).toBe(2);
      expect(result.data.dedicatedMemoryGbPerDevice).toBe(24);
      expect(result.data.unifiedMemoryGb).toBeNull();
      expect(result.data.contributionAreas).toEqual(['computo', 'evaluacion']);
      expect(result.data.consentAcknowledged).toBe(true);
    }
  });

  it('rejects invalid family, required model, ranges and missing consent', () => {
    expect(validateSystemPayload(null).ok).toBe(false);
    expect(validateSystemPayload({ ...validPayload, hardwareFamily: 'invalid' }).ok).toBe(false);
    expect(validateSystemPayload({ ...validPayload, systemModel: 'x' }).ok).toBe(false);
    expect(validateSystemPayload({ ...validPayload, deviceCount: 0 }).ok).toBe(false);
    expect(validateSystemPayload({ ...validPayload, deviceCount: 1.5 }).ok).toBe(false);
    expect(validateSystemPayload({ ...validPayload, dedicatedMemoryGbPerDevice: 0 }).ok).toBe(false);
    expect(validateSystemPayload({ ...validPayload, systemRamGb: 9000 }).ok).toBe(false);
    expect(validateSystemPayload({ ...validPayload, consentAcknowledged: false }).ok).toBe(false);
  });

  it('allows editing without requiring consent again while retaining payload checks', () => {
    const result = validateSystemPayload(
      { ...validPayload, consentAcknowledged: false },
      false
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.consentAcknowledged).toBe(false);
    }
    expect(
      validateSystemPayload({ ...validPayload, hardwareFamily: 'invalid' }, false).ok
    ).toBe(false);
  });
});

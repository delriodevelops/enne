import {
  HARDWARE_FAMILY_META,
  type AvailabilityWindow,
  type ContributionArea,
  type HardwareFamily,
} from '@/src/features/compute/types';

export interface ValidatedSystemInput {
  hardwareFamily: HardwareFamily;
  systemModel: string;
  acceleratorModel: string | null;
  deviceCount: number;
  dedicatedMemoryGbPerDevice: number | null;
  unifiedMemoryGb: number | null;
  systemRamGb: number | null;
  operatingSystem: string;
  availability: AvailabilityWindow;
  estimatedWeeklyHours: number | null;
  contributionAreas: ContributionArea[];
  networkNotes: string | null;
  technicalNotes: string | null;
  consentAcknowledged: boolean;
}

const VALID_FAMILIES: HardwareFamily[] = [
  'dedicated-gpu',
  'integrated-ai-workstation',
  'apple-silicon',
  'cpu-other',
];

const VALID_AVAILABILITY: AvailabilityWindow[] = [
  'ocasional',
  'nocturna',
  'fines-de-semana',
  'continua-sujeta-a-acuerdo',
  'por-definir',
];

const VALID_AREAS: ContributionArea[] = [
  'computo',
  'ingenieria-software',
  'investigacion-ml',
  'datos-linguistica',
  'evaluacion',
  'diseno',
  'organizacion',
];

function cleanStr(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function parseOptionalNumber(value: unknown, min: number, max: number): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num) || num < min || num > max) return NaN;
  return Math.round(num * 10) / 10;
}

export function validateSystemPayload(
  payload: unknown,
  requireConsent = true
): { ok: true; data: ValidatedSystemInput } | { ok: false; error: string } {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, error: 'El formato de los datos enviados no es válido.' };
  }

  const body = payload as Record<string, unknown>;
  const hardwareFamily = body.hardwareFamily as HardwareFamily;
  if (!VALID_FAMILIES.includes(hardwareFamily)) {
    return { ok: false, error: 'Selecciona una familia de hardware válida.' };
  }

  const meta = HARDWARE_FAMILY_META[hardwareFamily];
  const systemModel = cleanStr(body.systemModel, 120);
  if (systemModel.length < 2) {
    return { ok: false, error: 'Indica el modelo o descripción del equipo (mínimo 2 caracteres).' };
  }

  const acceleratorModelRaw = cleanStr(body.acceleratorModel, 120);
  const acceleratorModel = acceleratorModelRaw.length > 0 ? acceleratorModelRaw : null;

  const deviceCountNum = Number(body.deviceCount ?? 1);
  if (!Number.isInteger(deviceCountNum) || deviceCountNum < 1 || deviceCountNum > 64) {
    return { ok: false, error: 'El número de dispositivos debe ser un entero entre 1 y 64.' };
  }

  let dedicatedMemoryGbPerDevice: number | null = null;
  if (meta.usesDedicatedMemory) {
    const parsed = parseOptionalNumber(body.dedicatedMemoryGbPerDevice, 1, 2048);
    if (Number.isNaN(parsed)) {
      return { ok: false, error: 'La memoria VRAM dedicada por dispositivo no es válida (1–2048 GB).' };
    }
    dedicatedMemoryGbPerDevice = parsed;
  }

  let unifiedMemoryGb: number | null = null;
  if (meta.usesUnifiedMemory) {
    const parsed = parseOptionalNumber(body.unifiedMemoryGb, 4, 4096);
    if (Number.isNaN(parsed)) {
      return { ok: false, error: 'La memoria unificada declarada no es válida (4–4096 GB).' };
    }
    unifiedMemoryGb = parsed;
  }

  const systemRamGb = parseOptionalNumber(body.systemRamGb, 1, 8192);
  if (Number.isNaN(systemRamGb)) {
    return { ok: false, error: 'La memoria RAM del sistema no es válida (1–8192 GB).' };
  }

  const operatingSystem = cleanStr(body.operatingSystem, 80) || 'No especificado';
  const availability = VALID_AVAILABILITY.includes(body.availability as AvailabilityWindow)
    ? (body.availability as AvailabilityWindow)
    : 'por-definir';

  const estimatedWeeklyHours = parseOptionalNumber(body.estimatedWeeklyHours, 0, 168);
  if (Number.isNaN(estimatedWeeklyHours)) {
    return { ok: false, error: 'Las horas semanales estimadas deben estar entre 0 y 168.' };
  }

  const rawAreas = Array.isArray(body.contributionAreas) ? body.contributionAreas : [];
  const contributionAreas = Array.from(
    new Set(rawAreas.filter((a): a is ContributionArea => VALID_AREAS.includes(a as ContributionArea)))
  );

  const networkNotesRaw = cleanStr(body.networkNotes, 240);
  const technicalNotesRaw = cleanStr(body.technicalNotes, 400);

  const consentAcknowledged = Boolean(body.consentAcknowledged);
  if (requireConsent && !consentAcknowledged) {
    return {
      ok: false,
      error:
        'Debes confirmar que comprendes que este registro es informativo y no autoriza ejecución remota.',
    };
  }

  return {
    ok: true,
    data: {
      hardwareFamily,
      systemModel,
      acceleratorModel,
      deviceCount: deviceCountNum,
      dedicatedMemoryGbPerDevice,
      unifiedMemoryGb,
      systemRamGb,
      operatingSystem,
      availability,
      estimatedWeeklyHours,
      contributionAreas: contributionAreas.length > 0 ? contributionAreas : ['computo'],
      networkNotes: networkNotesRaw.length > 0 ? networkNotesRaw : null,
      technicalNotes: technicalNotesRaw.length > 0 ? technicalNotesRaw : null,
      consentAcknowledged,
    },
  };
}

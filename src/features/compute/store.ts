import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  AvailabilityWindow,
  CapacityRequestRecord,
  ComputeSummaryResponse,
  HardwareFamily,
  SystemRecord,
} from '@/src/features/compute/types';
import type { ValidatedSystemInput } from '@/src/features/compute/validation';

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'compute-inventory.json');

interface StoreState {
  systems: SystemRecord[];
  updatedAt: string | null;
}

const globalForStore = globalThis as unknown as {
  __enneComputeStore?: StoreState;
};

function loadInitialState(): StoreState {
  if (globalForStore.__enneComputeStore) return globalForStore.__enneComputeStore;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as StoreState;
      if (Array.isArray(parsed.systems)) {
        globalForStore.__enneComputeStore = parsed;
        return parsed;
      }
    }
  } catch {
    // Read-only filesystem fallback — continue in memory
  }
  const empty: StoreState = { systems: [], updatedAt: null };
  globalForStore.__enneComputeStore = empty;
  return empty;
}

function persistState(state: StoreState) {
  globalForStore.__enneComputeStore = state;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf-8');
  } catch {
    // Safe fallback if runtime filesystem is ephemeral/read-only
  }
}

export function listSystemsByParticipant(participantId: string): SystemRecord[] {
  const state = loadInitialState();
  return state.systems.filter((s) => s.participantId === participantId);
}

export function createSystemRecord(
  participantId: string,
  input: ValidatedSystemInput
): SystemRecord {
  const state = loadInitialState();
  const now = new Date().toISOString();
  const record: SystemRecord = {
    id: crypto.randomUUID(),
    participantId,
    hardwareFamily: input.hardwareFamily,
    systemModel: input.systemModel,
    acceleratorModel: input.acceleratorModel,
    deviceCount: input.deviceCount,
    dedicatedMemoryGbPerDevice: input.dedicatedMemoryGbPerDevice,
    unifiedMemoryGb: input.unifiedMemoryGb,
    systemRamGb: input.systemRamGb,
    operatingSystem: input.operatingSystem,
    availability: input.availability,
    estimatedWeeklyHours: input.estimatedWeeklyHours,
    contributionAreas: input.contributionAreas,
    networkNotes: input.networkNotes,
    technicalNotes: input.technicalNotes,
    verificationStatus: 'autodeclarado',
    liveStatus: 'registrado',
    lastHeartbeatAt: null,
    consentAcknowledged: input.consentAcknowledged,
    consentTimestamp: now,
    createdAt: now,
    updatedAt: now,
  };
  state.systems.push(record);
  state.updatedAt = now;
  persistState(state);
  return record;
}

export function updateSystemRecord(
  participantId: string,
  systemId: string,
  input: ValidatedSystemInput
): SystemRecord | null {
  const state = loadInitialState();
  const idx = state.systems.findIndex(
    (s) => s.id === systemId && s.participantId === participantId
  );
  if (idx === -1) return null;
  const now = new Date().toISOString();
  const current = state.systems[idx];
  const updated: SystemRecord = {
    ...current,
    hardwareFamily: input.hardwareFamily,
    systemModel: input.systemModel,
    acceleratorModel: input.acceleratorModel,
    deviceCount: input.deviceCount,
    dedicatedMemoryGbPerDevice: input.dedicatedMemoryGbPerDevice,
    unifiedMemoryGb: input.unifiedMemoryGb,
    systemRamGb: input.systemRamGb,
    operatingSystem: input.operatingSystem,
    availability: input.availability,
    estimatedWeeklyHours: input.estimatedWeeklyHours,
    contributionAreas: input.contributionAreas,
    networkNotes: input.networkNotes,
    technicalNotes: input.technicalNotes,
    updatedAt: now,
  };
  state.systems[idx] = updated;
  state.updatedAt = now;
  persistState(state);
  return updated;
}

export function deleteSystemRecord(participantId: string, systemId: string): boolean {
  const state = loadInitialState();
  const next = state.systems.filter(
    (s) => !(s.id === systemId && s.participantId === participantId)
  );
  if (next.length === state.systems.length) return false;
  state.systems = next;
  state.updatedAt = new Date().toISOString();
  persistState(state);
  return true;
}

export function getPublicComputeSummary(): ComputeSummaryResponse {
  const state = loadInitialState();
  const participants = new Set<string>();
  const familyCounts: Record<HardwareFamily, { systems: number; devices: number }> = {
    'dedicated-gpu': { systems: 0, devices: 0 },
    'integrated-ai-workstation': { systems: 0, devices: 0 },
    'apple-silicon': { systems: 0, devices: 0 },
    'cpu-other': { systems: 0, devices: 0 },
  };
  const availabilityCounts: Record<AvailabilityWindow, number> = {
    ocasional: 0,
    nocturna: 0,
    'fines-de-semana': 0,
    'continua-sujeta-a-acuerdo': 0,
    'por-definir': 0,
  };

  let devicesCount = 0;
  let totalDedicatedMemoryGb = 0;
  let totalUnifiedMemoryGb = 0;
  let totalSystemRamGb = 0;
  let estimatedWeeklyDeviceHours = 0;

  for (const s of state.systems) {
    participants.add(s.participantId);
    devicesCount += s.deviceCount;
    familyCounts[s.hardwareFamily].systems += 1;
    familyCounts[s.hardwareFamily].devices += s.deviceCount;
    availabilityCounts[s.availability] += 1;

    if (s.dedicatedMemoryGbPerDevice !== null) {
      totalDedicatedMemoryGb += s.dedicatedMemoryGbPerDevice * s.deviceCount;
    }
    if (s.unifiedMemoryGb !== null) {
      // Never multiply unified memory across logical sub-blocks or add it to dedicated VRAM
      totalUnifiedMemoryGb += s.unifiedMemoryGb;
    }
    if (s.systemRamGb !== null) {
      totalSystemRamGb += s.systemRamGb;
    }
    if (s.estimatedWeeklyHours !== null) {
      estimatedWeeklyDeviceHours += s.estimatedWeeklyHours * s.deviceCount;
    }
  }

  return {
    mode: 'development-adapter',
    persistenceNotice:
      'Adaptador local de desarrollo activo. Los registros voluntarios se almacenan sin base de datos PostgreSQL ni autenticación Discord OAuth2 conectadas.',
    lastUpdatedAt: state.updatedAt,
    participantsCount: participants.size,
    systemsCount: state.systems.length,
    devicesCount,
    totalDedicatedMemoryGb: Math.round(totalDedicatedMemoryGb),
    totalUnifiedMemoryGb: Math.round(totalUnifiedMemoryGb),
    totalSystemRamGb: Math.round(totalSystemRamGb),
    estimatedWeeklyDeviceHours: Math.round(estimatedWeeklyDeviceHours),
    liveConnectedNodes: 0, // No live telemetry network exists yet
    activeWorkloadsCount: 0, // No active training workloads exist yet
    familyCounts,
    availabilityCounts,
  };
}

export function getPublicDistribution() {
  const state = loadInitialState();
  // Return strictly anonymized aggregate geometry points (no IPs, hostnames, serials, or participant IDs)
  return state.systems.map((s) => ({
    hardwareFamily: s.hardwareFamily,
    deviceCount: s.deviceCount,
    verificationStatus: s.verificationStatus,
    liveStatus: s.liveStatus,
    availability: s.availability,
  }));
}

export function getCapacityRequests(): CapacityRequestRecord[] {
  // Honest empty state: no active computing campaign exists yet.
  return [];
}

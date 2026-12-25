export type HardwareFamily =
  | 'dedicated-gpu'
  | 'integrated-ai-workstation'
  | 'apple-silicon'
  | 'cpu-other';

export type RegistryVerificationStatus = 'autodeclarado' | 'verificado';

export type LiveNodeStatus =
  | 'registrado'
  | 'sin-verificar'
  | 'disponible'
  | 'reservado'
  | 'computando'
  | 'desconectado'
  | 'mantenimiento';

export type AvailabilityWindow =
  | 'ocasional'
  | 'nocturna'
  | 'fines-de-semana'
  | 'continua-sujeta-a-acuerdo'
  | 'por-definir';

export type ContributionArea =
  | 'computo'
  | 'ingenieria-software'
  | 'investigacion-ml'
  | 'datos-linguistica'
  | 'evaluacion'
  | 'diseno'
  | 'organizacion';

export interface SystemRecord {
  id: string;
  participantId: string;
  hardwareFamily: HardwareFamily;
  systemModel: string;
  acceleratorModel: string | null;
  deviceCount: number;
  dedicatedMemoryGbPerDevice: number | null; // null when unified / CPU
  unifiedMemoryGb: number | null; // Apple Silicon / DGX Spark / shared pool
  systemRamGb: number | null;
  operatingSystem: string;
  availability: AvailabilityWindow;
  estimatedWeeklyHours: number | null;
  contributionAreas: ContributionArea[];
  networkNotes: string | null;
  technicalNotes: string | null;
  verificationStatus: RegistryVerificationStatus;
  liveStatus: LiveNodeStatus;
  lastHeartbeatAt: string | null;
  consentAcknowledged: boolean;
  consentTimestamp: string;
  createdAt: string;
  updatedAt: string;
}

export interface ComputeSummaryResponse {
  mode: 'development-adapter' | 'configured-database';
  persistenceNotice: string;
  lastUpdatedAt: string | null;
  participantsCount: number;
  systemsCount: number;
  devicesCount: number;
  totalDedicatedMemoryGb: number;
  totalUnifiedMemoryGb: number;
  totalSystemRamGb: number;
  estimatedWeeklyDeviceHours: number;
  liveConnectedNodes: number;
  activeWorkloadsCount: number;
  familyCounts: Record<HardwareFamily, { systems: number; devices: number }>;
  availabilityCounts: Record<AvailabilityWindow, number>;
}

export interface CapacityRequestRecord {
  id: string;
  title: string;
  workloadName: string;
  status: 'abierta' | 'cubierta' | 'en-espera';
  requiredHardwareFamilies: HardwareFamily[];
  justification: string;
  createdAt: string;
}

export const HARDWARE_FAMILY_META: Record<
  HardwareFamily,
  {
    label: string;
    shortLabel: string;
    geometryName: string;
    description: string;
    usesDedicatedMemory: boolean;
    usesUnifiedMemory: boolean;
  }
> = {
  'dedicated-gpu': {
    label: 'Acelerador dedicado (GPU)',
    shortLabel: 'GPU dedicada',
    geometryName: 'Cuadrado perforado',
    description: 'Sistemas con GPU NVIDIA, AMD o Intel con memoria VRAM dedicada.',
    usesDedicatedMemory: true,
    usesUnifiedMemory: false,
  },
  'integrated-ai-workstation': {
    label: 'Estación integrada de IA / DGX Spark',
    shortLabel: 'Estación integrada',
    geometryName: 'Rombo anidado',
    description: 'Equipos compactos integrados tipo NVIDIA DGX Spark o similares con memoria unificada o mixta.',
    usesDedicatedMemory: false,
    usesUnifiedMemory: true,
  },
  'apple-silicon': {
    label: 'Apple Silicon (memoria unificada)',
    shortLabel: 'Apple Silicon',
    geometryName: 'Geometría circular',
    description: 'Ordenadores Mac con arquitectura unificada (M1–M4 y sucesores).',
    usesDedicatedMemory: false,
    usesUnifiedMemory: true,
  },
  'cpu-other': {
    label: 'CPU y otros sistemas',
    shortLabel: 'CPU / otros',
    geometryName: 'Arco ortogonal',
    description: 'Servidores o equipos orientados a CPU, almacenamiento, evaluación o preprocesado.',
    usesDedicatedMemory: false,
    usesUnifiedMemory: false,
  },
};

export const AVAILABILITY_LABELS: Record<AvailabilityWindow, string> = {
  ocasional: 'Ocasional',
  nocturna: 'Franja nocturna',
  'fines-de-semana': 'Fines de semana',
  'continua-sujeta-a-acuerdo': 'Continua (sujeta a acuerdo)',
  'por-definir': 'Por definir',
};

export const CONTRIBUTION_AREA_LABELS: Record<ContributionArea, string> = {
  computo: 'Recursos de cómputo',
  'ingenieria-software': 'Ingeniería de software',
  'investigacion-ml': 'Investigación en aprendizaje automático',
  'datos-linguistica': 'Datos y lingüística',
  evaluacion: 'Evaluación',
  diseno: 'Diseño',
  organizacion: 'Organización comunitaria',
};

export const SYNTHETIC_DEMO_SYSTEMS: Array<
  Pick<
    SystemRecord,
    'id' | 'hardwareFamily' | 'systemModel' | 'acceleratorModel' | 'deviceCount' | 'dedicatedMemoryGbPerDevice' | 'unifiedMemoryGb' | 'liveStatus'
  >
> = [
  {
    id: 'demo-1',
    hardwareFamily: 'dedicated-gpu',
    systemModel: 'Ejemplo estación dual GPU',
    acceleratorModel: 'Acelerador dedicado (ejemplo)',
    deviceCount: 2,
    dedicatedMemoryGbPerDevice: 24,
    unifiedMemoryGb: null,
    liveStatus: 'registrado',
  },
  {
    id: 'demo-2',
    hardwareFamily: 'integrated-ai-workstation',
    systemModel: 'Ejemplo estación integrada',
    acceleratorModel: 'Clase DGX Spark (ejemplo)',
    deviceCount: 1,
    dedicatedMemoryGbPerDevice: null,
    unifiedMemoryGb: 128,
    liveStatus: 'sin-verificar',
  },
  {
    id: 'demo-3',
    hardwareFamily: 'apple-silicon',
    systemModel: 'Ejemplo equipo unificado',
    acceleratorModel: 'Apple Silicon (ejemplo)',
    deviceCount: 1,
    dedicatedMemoryGbPerDevice: null,
    unifiedMemoryGb: 64,
    liveStatus: 'registrado',
  },
  {
    id: 'demo-4',
    hardwareFamily: 'cpu-other',
    systemModel: 'Ejemplo nodo CPU',
    acceleratorModel: null,
    deviceCount: 1,
    dedicatedMemoryGbPerDevice: null,
    unifiedMemoryGb: null,
    liveStatus: 'desconectado',
  },
  {
    id: 'demo-5',
    hardwareFamily: 'dedicated-gpu',
    systemModel: 'Ejemplo GPU individual',
    acceleratorModel: 'Acelerador dedicado (ejemplo)',
    deviceCount: 1,
    dedicatedMemoryGbPerDevice: 16,
    unifiedMemoryGb: null,
    liveStatus: 'registrado',
  },
  {
    id: 'demo-6',
    hardwareFamily: 'apple-silicon',
    systemModel: 'Ejemplo portátil unificado',
    acceleratorModel: 'Apple Silicon (ejemplo)',
    deviceCount: 1,
    dedicatedMemoryGbPerDevice: null,
    unifiedMemoryGb: 36,
    liveStatus: 'registrado',
  },
];

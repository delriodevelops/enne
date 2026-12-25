# Hardware domain

Status: Domain model Implemented in types/validation/store; canonical hardware catalog and normalization are missing. No hardware specs, aliases or performance figures were invented in Phase 0.

## Domain separation

`AGENTS.md` §16 defines Participant → Physical systems → Processors / Accelerators / Memory pools / Storage / Connectivity / Availability. The current implementation simplifies the physical system record (`SystemRecord`) with:

- `hardwareFamily`: `'dedicated-gpu' | 'integrated-ai-workstation' | 'apple-silicon' | 'cpu-other'`.
- `systemModel`, optional `acceleratorModel` (free text, max 120 chars); `deviceCount` (1–64) representing accelerators/devices in that system.
- Separate memory fields: `dedicatedMemoryGbPerDevice` (VRAM, dedicated-gpu only), `unifiedMemoryGb` (unified-memory families only), `systemRamGb` (all).
- `operatingSystem`, `availability`, `estimatedWeeklyHours`, `contributionAreas`, `networkNotes`, `technicalNotes`.
- Metadata: `verificationStatus` (`autodeclarado` by default; `verificado` exists in type but no verification workflow), `liveStatus` (default `registrado`), `lastHeartbeatAt: null`, `consentAcknowledged`, `consentTimestamp`, timestamps.
- Participant identity (`participantId`) is separate from system records so one participant can own many systems; contribution interests are stored per system in current implementation (whereas `AGENTS.md` says participation interests belong to the participant — noted as a design discrepancy).

## Family geometry mapping (Implemented)

From `HARDWARE_FAMILY_META` and `ComputeVisualization.tsx` / registry:

| Family | Geometry | Memory semantics |
|---|---|---|
| `dedicated-gpu` | Perforated square | Dedicated VRAM per device |
| `integrated-ai-workstation` | Nested diamond | Unified memory |
| `apple-silicon` | Circular geometry | Unified memory |
| `cpu-other` | Architectural arch | No dedicated/unified accelerator memory; optional system RAM |

Status colors: `disponible` → Ocre, `computando` → Bermellón, otherwise ink; outline state used for non-active/disconnected states. No decorative variation should imply performance or availability.

## Hardware catalog gaps (missing, relative to `AGENTS.md` §16.2)

- No canonical identifiers/catalog for manufacturer, product family, canonical model, aliases, device category, specs, source, verification status or catalog version.
- No normalization (case, whitespace, punctuation, Unicode, aliases) — fields are trimmed/truncated only.
- No unlisted/custom hardware workflow separate from verified catalog records (everything is effectively custom free text).
- No desktop vs laptop GPU distinction, no memory-configuration variants.
- No created hardware spec data or redistribution of proprietary catalog data; `scripts/catalog/` and `tools/probe/` are empty.
- No consent/ownership model for participant-level interests beyond record-level acknowledgement.

## Device detection

Not implemented. Browser APIs are not used and must not be claimed to identify exact GPU/VRAM/CPU/RAM (`AGENTS.md` §17.3). A future local detection utility requires separate review and authorization.

## Test coverage

`tests/unit/forma-and-validation.test.ts` asserts family-specific validation, range rejection, and memory pool separation (dedicated VRAM retained, unified memory ignored for dedicated-gpu, invalid alternate field names not silently used). Canonical catalog matching is not testable because it does not exist.

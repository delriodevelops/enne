# Compute architecture

Status: Implemented inventory concept (`AGENTS.md` §16); not an operational distributed compute network. Production infrastructure is missing.

## Implemented components

- Domain types: `src/features/compute/types.ts` — hardware families, availability windows, contribution areas, `SystemRecord`, `ComputeSummaryResponse`, `CapacityRequestRecord`, labels and synthetic demo examples (not used as real stats).
- Validation: `src/features/compute/validation.ts` — server-side payload validation for hardware family, model name, device count (1–64 integer), family-specific memory ranges (dedicated VRAM 1–2048 GB/device only for `dedicated-gpu`; unified memory 4–4096 GB only for families where `usesUnifiedMemory`), system RAM 1–8192 GB, OS, availability, weekly hours 0–168, contribution areas, notes truncation, consent.
- Memory separation: dedicated memory, unified memory and system RAM are stored/aggregated separately; unified memory is never multiplied by device count and never added to dedicated VRAM. Aggregate memory is not presented as a contiguous pool or training feasibility.
- Persistence adapter: `src/features/compute/store.ts` — synchronous local JSON at `.data/compute-inventory.json` (gitignored) with global module cache and silent in-memory fallback on filesystem errors. `getPublicComputeSummary` returns `mode: 'development-adapter'`, explicit persistence notice, separate memory totals, rounded device-hours, zero live nodes/workloads, family/availability counts. `getPublicDistribution` returns anonymized `hardwareFamily/deviceCount/verificationStatus/liveStatus/availability` only (no participant IDs, IPs, hostnames, serials). `getCapacityRequests` intentionally returns `[]`.
- Session: `src/features/compute/session.ts` — httpOnly, `sameSite=lax` cookie `enne_dev_participant` containing a UUID; new UUID created when missing/invalid. Not signed, not cryptographic authentication, not production-safe.
- API routes: see `docs/architecture/overview.md`; ownership is enforced in store update/delete by matching `participantId`.
- UI: `src/features/compute/ParticiparClient.tsx` (progressive registration flow with community participation path), `MyResourcesClient.tsx` (list/delete own systems), `ComputeDashboardClient.tsx`, `ComputeVisualization.tsx` (HardwareGlyph geometry per family + status colors), `ComputeLandingArtwork.tsx` (conceptual editorial plate when no real inventory).
- Public landing reads summary/distribution dynamically (`force-dynamic`); shows conceptual artwork when `systemsCount === 0`, otherwise renders anonymized geometry items.

## Verification added in Phase 0

`tests/unit/forma-and-validation.test.ts` covers: valid declaration normalization, rejection of invalid families/models/ranges/missing consent, memory-pool separation, edit-mode validation without re-requiring consent, and the explicit consent boolean gap documented below.

## Known defects / limitations

- **Consent bug**: `Boolean(body.consentAcknowledged)` accepts arbitrary truthy values as consent. Must be strict boolean validation. Not fixed in Phase 0; tests document current behavior with boolean inputs.
- Local JSON/file-global adapter is not safe for multi-instance production, and failures are swallowed. `AGENTS.md` §18–19 require durable storage, migrations, explicit failure handling, duplicate prevention, rate limits, CSRF protection and secure sessions. None of that is present.
- No authentication provider connected (Discord OAuth is proposed only). `app/api/v1/me/systems` returns `authMode: 'development-adapter'` and a notice.
- No hardware catalog; model/accelerator fields are free text.
- No telemetry, heartbeat ingestion, workload orchestration, campaigns or real compute targets. `liveConnectedNodes` and `activeWorkloadsCount` are 0; `getCapacityRequests` returns empty honestly.
- Synthetic demo systems exist in `types.ts` as explicit examples; not seeded as real inventory.
- No audit logging, idempotency keys, or duplicate submission guard beyond client-side submit state (inspect before claiming).
- `lastHeartbeatAt` is always null for created records; UI should show non-connected/unavailable states rather than zero activity. `ComputeVisualization` maps statuses to palette colors; verify status semantics in UI copy during future work.

## Follow-up before production use

Select and document auth + database design (PostgreSQL proposed), implement strict consent booleans, explicit persistence failure responses, CSRF/rate limiting, canonical hardware catalog and accessible comboboxes, then telemetry/campaign models with verified requirements.

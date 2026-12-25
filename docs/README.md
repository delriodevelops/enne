# enne documentation

Status: Implemented (Phase 0 foundation documentation + foundation quality gate), pending owner review.

The root `AGENTS.md` remains the working contract. These documents record verified repository facts and distinguish approved decisions from implemented prototypes and proposals.

## Status vocabulary

- **Approved** — explicitly established by `AGENTS.md` or approved brand assets.
- **Implemented** — present in the repository and verified by reading code or running checks.
- **Verified** — supported by an executed automated or visual check; see the report for evidence.
- **Proposed** — suggested direction, not approved.
- **Pending approval** — implemented or documented work awaiting explicit owner acceptance.
- **Selected direction / optical refinement** — cultural archive statuses preserved from the existing archive.

## Canonical sources

- Design tokens: `src/brand/tokens/tokens.json` (TypeScript exports in `src/brand/tokens/`, generated CSS block in `app/globals.css` via `scripts/generate-tokens.mjs`).
- Canonical geometry: `src/brand/geometry/registry.ts` referencing existing vector source modules.
- Hardcoded color inventory: `docs/design-system/hardcoded-color-inventory.md` and `tests/unit/fixtures/legacy-color-inventory.json`.
- Quality commands and CI: `docs/quality/quality-gate.md`.
- Visual baseline environment and approval workflow: `docs/quality/visual-regression.md`.

## Index

- `brand/identity.md` — logo, wordmark, variants and brand rules.
- `brand/geometry.md` — geometry registry architecture and canonical assets.
- `brand/cultural-archive.md` — nine selected cultural directions and their status.
- `brand/art-direction.md` — art direction constraints and current implementation notes.
- `brand/motion.md` — motion tokens and implemented animation state.
- `design-system/mineral.md` — token architecture, provisional tokens, hardcoded-color baseline and Mineral status.
- `design-system/hardcoded-color-inventory.md` — generated inventory of pre-existing hardcoded color literals.
- `design-system/components.md` — Mineral component inventory and gaps.
- `design-system/accessibility.md` — automated accessibility baseline, confirmed issues and open gaps.
- `architecture/overview.md` — concise technical repository audit.
- `architecture/forma-engines.md` — Forma engines and determinism.
- `architecture/compute.md` — Compute architecture and current limitations.
- `architecture/hardware.md` — hardware domain and catalog gap.
- `product/current-state.md` — existing, partial, missing and proposed product state.
- `quality/quality-gate.md` — CI workflow, validation commands, token/color/geometry enforcement and limitations.
- `quality/visual-regression.md` — pinned visual environment, coverage matrix, baseline versioning and approval workflow.
- `decisions/0001-phase-0-foundation.md` — Phase 0 architectural decision record.
- `decisions/0002-foundation-quality-gate.md` — quality gate architectural decision record.

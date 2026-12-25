# Forma engines architecture

Status: Approved conceptual framework (`AGENTS.md` §13) and Implemented prototypes (engine version `0.1.0`). Anchored prototype does not equal completion of the full engine semantics.

## Shared foundation

- PRNG: `src/forma/core/prng.ts` — deterministic hash (`hashString`) and seeded generator (`createRng`); reproducible artwork must not use `Math.random()`.
- Types/config: `src/forma/core/types.ts` — `ColectividadConfig`, `ColectividadModule`, `ColectividadResult`, `GenomaConfig`, `ContinuidadConfig`, `FORMA_ENGINE_VERSION = '0.1.0'`, `FORMAT_DIMENSIONS` (cuadrado 6x6, horizontal 8x4, vertical 4x6 at 120px cells), `DEFAULT_COLECTIVIDAD_CONFIG`.
- Palettes: `GRAPHIC_PALETTES` sourced from `src/brand/tokens/tokens.json`.
- Geometry vocabulary: primitives (`src/brand/geometry/primitives.ts`) and cultural archive (`src/brand/cultural-archive/archive.ts`).
- Exporters: `src/forma/exporters/export.ts` (SVG/PNG/config exports used by Forma Lab).

## Engines

### Colectividad (`src/forma/colectividad/engine.ts`)

Produces modular compositions for community, publications, campaigns, contributions, editorial artwork and compute visualization.

- Generates candidate grids deterministically from seed and canonical config; supports `candidates` count.
- Evaluates candidates on unique families, empty ratio, flag-stripe risk, dominant count and score; rejects invalid candidates rather than selecting modules independently.
- Supports locked modules during regeneration (`art direction` mode integration in Forma Lab).
- Enforces family-count/diversity constraints through evaluation; supports cultural inclusion list, multiscale modules (span 1/2), symmetry and organicity modes.
- Renders SVG via `renderColectividadSvg(result, idPrefix)`.
- Verified in `tests/unit/forma-and-validation.test.ts`: identical canonical inputs produce identical results and SVG; different seed changes output; modules stay within grid bounds.

### Genoma (`src/forma/genoma/engine.ts`)

Generates original geometric identities for future model families/versions.

- Family seed derived from `identifier + culturalBase + engineVersion`; separate version RNG from `::v${version}`.
- Inherited family traits (rotation, palette) remain stable across versions; version changes modify parameters/structure while preserving family identity.
- Returns SVG plus `hashHex`, `inheritedRotation`, `ringCount`, `apertureRatio`, `frameInset`.
- Uses demonstration identifiers only; real checkpoint hashes are not available. Do not present generated identities as evidence of real model versions or capabilities.
- Verified deterministic in unit tests; different versions keep hash and change SVG.

### Continuidad (`src/forma/continuidad/engine.ts`)

Explores optical depth through concentric arcs, parallel curves, variable line frequency and continuous paths.

- Modes: `concentrico`, `frecuencia`, `tangencial`.
- Seeded deterministic; density clamped 6–32 lines; `solidTransition` controls line-to-mass growth.
- Output dimensions per format (640x640, 960x480, 480x720).
- Verified deterministic in unit tests.

## Forma Lab (`src/features/forma-lab/FormaLabClient.tsx`)

Implemented workspace supporting engine selection (Colectividad, Genoma, Continuidad, Archivo), generative vs art-direction mode, seed/config controls, candidate browsing, module locking, saved compositions in `localStorage`, SVG/PNG/config export, and cultural geometry parameter controls (e.g. Manises gap/edge). Only controls with real effects should be exposed; several controls are custom-styled rather than Mineral components.

## Determinism contract

Identical canonical inputs must produce identical outputs within the same engine version. Persist/export: seed, engine version, geometry library version (registry `0.1.0`), palette, format, parameters and source identifier. Not all engine versions are yet included in exported metadata; verify before external publication.

## Gaps / follow-up

- `GraphicPaletteId` is exported from `src/brand/tokens/palette.ts` and still backed by `tokens.json`.
- Segmentation/locking is module-based for Colectividad; freeform region locking remains partial.
- Historical/cultural provenance enforcement and compatibility validation are documented conceptually and partially implemented via archive metadata; no automated composition-level rejection of forbidden cultural usage yet.
- No server-side generation API; all generation runs client-side/in React server rendering as deterministic pure functions.

# ADR 0001 — Phase 0 foundation consolidation

Status: Implemented (Phase 0), pending owner review/acceptance. Not Approved.

> Historical note: some Phase 0 tooling decisions recorded below (visual baseline location/environment, automated enforcement, accessibility baseline and CI) were superseded by `docs/decisions/0002-foundation-quality-gate.md`. The original Phase 0 text is preserved for history.

## Context

enne's repository had an established visual identity and working prototype routes, but design tokens, brand colors and geometry paths were duplicated across CSS, TS and React components; documentation was absent; no automated tests, lockfile or visual baseline existed. The task was to consolidate the foundation while preserving the restored baseline appearance and behavior, then stop before Phase 1.

## Problems

1. Brand colors were duplicated in `app/globals.css` (`@theme`, `:root`, `.dark`) and `src/brand/tokens/palette.ts`; many components held hardcoded hex values. Required semantic tokens (focus, disabled, selection, error, warning, success) were absent.
2. Canonical geometry was embedded in several files with duplicate path constants (hero, arch, compute glyphs) and no unified registry with metadata/approval states.
3. No documentation distinguished approved brand decisions from implemented prototypes and proposals.
4. No lockfile, unit tests, or visual regression protection existed.
5. Known defects (consent coercion, symbol render ratio, standalone server startup, silent persistence failure) were undocumented.

## Considered alternatives

- **Rewrite components to consume CSS variables everywhere**: rejected for Phase 0 because it risks visual changes across hardcoded-themed sections and expands scope beyond foundation consolidation.
- **Generate TS tokens from CSS or vice versa**: chose JSON as single canonical source with TS imports and a generated CSS block, ensuring one source and testable sync without adding dependencies.
- **Introduce a state/component library or new framework**: rejected; no new runtime dependencies beyond dev tooling were added.
- **Fix unrelated bugs immediately**: rejected; documented instead to preserve baseline and respect scope.

## Selected approach

- **Tokens**: `src/brand/tokens/tokens.json` is canonical. It preserves all previous CSS values and `palette.ts` exports. `scripts/generate-tokens.mjs` generates marked blocks in `app/globals.css`. New semantic slots are added explicitly and marked pending visual validation where no prior implementation existed. `npm run tokens:generate` and `npm test` keep them in sync.
- **Geometry**: added `src/brand/geometry/registry.ts` that references existing canonical sources and exports exact vector strings, metadata, proportions, transformations, version, status and provenance for 8 categories. Only output-equivalent duplicates were consolidated (hero geometry shared with `HeroArtworkStage`, arch path shared with origin sequences, compute glyph constants exported). No SVG was redrawn/simplified; cultural statuses preserved. Editorial compositions initially reference component source rather than extracted SVG (documented limitation).
- **Tooling**: added `@playwright/test@1.56.1` and `vitest@3.2.4` dev dependencies without upgrading existing dependencies; generated `package-lock.json` with npm (`PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`, using installed system Chrome). Visual baselines captured before refactor and stored under gitignored `tests/visual/artifacts/`.
- **Documentation**: progressive docs under `docs/` using the structure suggested by `AGENTS.md` §3, plus scoped `docs/AGENTS.md`. Root `AGENTS.md` remains contract.
- **Validation**: focused Vitest tests for tokens palette/consistency, symbol/wordmark/icon/hero paths, registry integrity, deterministic Forma engines and compute validation logic.

## Consequences

- Appearance and behavior are intended to be unchanged; visual regression tests confirm baseline equivalence within the ran environment.
- New semantic status colors (especially success neutral) and focus/selection slots require owner approval and accessibility validation.
- Hardcoded colors remain in many components; token migration is future work.
- Unit tests capture current validation behavior, including the consent coercion gap; tests will need updating when the stricter consent fix is approved.
- Standalone serving requires copying static/public assets; `next start` limitation remains documented.
- Lockfile and local dev tooling added; no production dependency changes.

## Evidence

- `npm run lint`, `npm run build` (retry after font fetch failure if needed), `npm test`, and Playwright regression results are recorded in the Phase 0 completion report.
- Baseline snapshots were captured before source refactoring and compared with `maxDiffPixels: 0` and `threshold: 0` under reduced motion.

## Status vocabulary

Implemented ≠ Approved ≠ Verified for all environments. This ADR is Implemented and pending owner review.

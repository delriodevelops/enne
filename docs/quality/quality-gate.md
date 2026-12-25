# Foundation quality gate

Status: Implemented (foundation quality gate), pending owner review. No deployments or Phase 1 work are included.

## Local validation commands

Run from the repository root after `npm ci`:

| Command | Purpose |
|---|---|
| `npm ci` | Install locked dependencies from `package-lock.json`. |
| `npm run lint` | ESLint across the repository. |
| `npm run typecheck` | Strict TypeScript check (`tsc --noEmit`). |
| `npm run tokens:check` | Fail if the generated token block in `app/globals.css` drifts from `src/brand/tokens/tokens.json`. |
| `npm run colors:check` | Fail on unauthorized hardcoded color literals or changes outside the reviewed baseline. |
| `npm run test:geometry` | Canonical geometry registry/source integrity tests. |
| `npm test` | All Vitest unit tests (tokens, geometry, color audit, Forma determinism, compute validation). |
| `npm run build` | Production Next.js build. Requires network access for `next/font/google` font files. |
| `npm run test:visual` | Playwright visual suite; run inside the pinned container environment (see below/CI). |
| `npm run test:a11y` | Playwright + axe-core accessibility baseline and keyboard/focus/motion checks; run inside the pinned container environment. |
| `npm run test:visual:docker` | `npm ci && npm run build` then visual suite in the pinned Playwright image with temp `.data`. |
| `npm run test:a11y:docker` | Same container setup for accessibility checks. |
| `npm run snapshots:update:docker` | **Approval-only** baseline refresh; refuses to run unless `APPROVE_SNAPSHOT_UPDATE=1` is explicitly set. See `docs/quality/visual-regression.md`. |

Regeneration commands (not CI checks):

- `npm run tokens:generate` writes the marked token block in `app/globals.css` from `tokens.json`.
- `npm run colors:write` rewrites the reviewed hardcoded-color inventory fixture and Markdown after deliberate review.

## GitHub Actions workflow

Workflow: `.github/workflows/quality-gate.yml`.

Triggers: `pull_request` and `push` to `main`. Permissions are limited to `contents: read`. There are no deployment, publish, commit or snapshot-update steps.

The single `quality-gate` job runs inside the pinned Playwright image digest shared with `scripts/visual-docker.mjs` (`mcr.microsoft.com/playwright:v1.56.1-noble@sha256:f1e7e01021efd65dd1a2c56064be399f3e4de00fd021ac561325f2bfbb2b837a`) and executes, in order:

1. `npm ci`
2. `npm run lint`
3. `npm run typecheck`
4. `npm run tokens:check`
5. `npm run colors:check`
6. `npm run test:geometry`
7. `npm test`
8. `npm run build`
9. `npm run test:visual`
10. `npm run test:a11y`

On failure, `tests/visual/artifacts/` (actual/expected/diff captures and error contexts) is uploaded as a workflow artifact for review. Baselines are never updated by CI.

## Token integrity

- Canonical source: `src/brand/tokens/tokens.json`.
- TypeScript consumers import the same JSON through `src/brand/tokens/palette.ts` and `src/brand/tokens/index.ts`.
- `scripts/generate-tokens.mjs` emits the marked block in `app/globals.css` (`@theme`, `:root`, `.dark`) and writes an explicit header listing provisional semantic tokens pending owner approval.
- `tokens:check` regenerates in memory and fails on any byte difference; `tests/unit/tokens.test.ts` also verifies TS/CSS consistency and that token definitions are not duplicated outside the generated block.
- Provisional semantic tokens are explicitly listed in `tokens.json` under `provisionalSemanticTokens` (`focus.ring`, `disabled.opacity`, `selection.bg`, `selection.fg`, `status.error`, `status.warning`, `status.success`) and are not approved color decisions. `status.success` remains a neutral placeholder; no green was invented.
- Hardcoded color literals outside the generated block are inventoried by `scripts/audit-colors.mjs` into `tests/unit/fixtures/legacy-color-inventory.json` and `docs/design-system/hardcoded-color-inventory.md`. Any literal not present in `tokens.json` or the two documented legacy alpha exceptions fails immediately; any changed usage requires a deliberate reviewed inventory update. Existing component literals were not migrated during the quality gate to preserve appearance.

## Geometry integrity

- Canonical registry: `src/brand/geometry/registry.ts`.
- `tests/unit/geometry.test.ts` validates canonical symbol/wordmark/icon/hero vectors, registry required fields, coverage counts against primitives/cultural/compute families, and preservation of cultural approval statuses. `npm run test:geometry` runs only this suite for a clear CI gate.

## Accessibility checks

- Spec: `tests/a11y/accessibility.spec.ts`, using pinned `@axe-core/playwright@4.14.1` with WCAG 2.0/2.1/2.2 A/AA tags on nine light routes and four dark routes, plus keyboard, focus visibility, dialog semantics/Escape, theme label, reduced motion, form semantics and accordion checks.
- Pre-existing axe violations are recorded in a reviewed per-route baseline; new rules or increased node counts fail. Fixes should shrink the reviewed baseline.
- Confirmed issues and follow-up are documented in `docs/design-system/accessibility.md`. The gate is a baseline, not a claim of WCAG 2.2 AA conformance.

## Documentation consistency

- Entry point: `docs/README.md`.
- Root `AGENTS.md` §3 references the actual documentation tree, canonical token source, geometry registry and validation commands; brand decisions in `AGENTS.md` remain unchanged.
- Status vocabulary is defined in `docs/README.md`; implemented checks are not owner approval.

## Remaining environment limitations

- Running the containerized visual/a11y suites locally requires Docker Desktop with the pinned image pulled. Native host runs on Windows are not the canonical visual environment.
- `next/font/google` fetches fonts at build time; builds require network access and could be affected by Google Fonts changes. Committing local font binaries remains a future decision requiring approval.
- Known pre-existing application defects remain documented in `docs/architecture/overview.md` (consent coercion, symbol render ratio, standalone `next start` failure, silent persistence fallback) and were not fixed in the quality gate.
- Docker image pull and CI execution depend on network access to the container registry and npm registry.

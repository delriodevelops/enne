# ADR 0002 — Foundation quality gate

Status: Implemented (quality gate), pending owner review/acceptance. Not Approved.

## Context

Phase 0 provisionally consolidated tokens, geometry and documentation and added initial unit and Playwright checks, but the visual baselines lived in a gitignored artifacts folder, used locally installed Windows Chrome, covered only desktop/mobile light routes, and were not enforced by CI. Token drift, unauthorized hardcoded colors, accessibility regressions and generated-asset integrity had no automated gate. The request was to complete a narrow foundation quality gate without redesigning the site, changing public layouts/compositions/animations/functionality, or starting Phase 1.

## Problems

1. Approved snapshots were not versioned and were captured in a non-reproducible environment; Linux CI renders text differently, so old Windows captures failed en masse without source changes.
2. Playwright's default missing-snapshot behavior could write new snapshots during a failing run, risking silent baseline changes.
3. Visual coverage missed dark theme interactive states, tablet, open navigation, participation states, Forma Lab controls and static animation boundaries.
4. Accessibility had no automated baseline and confirmed issues were documented only by inspection.
5. Token generation had no byte-level check mode, provisional semantic slots were not explicitly flagged in the generated CSS, and new unauthorized hardcoded colors were not detected automatically.
6. There was no PR/main CI workflow; `AGENTS.md` referenced intended documentation files and potential tooling rather than actual paths/commands.

## Considered alternatives

- **Keep Windows system Chrome baselines and run visuals on a Windows runner**: rejected; Windows runner fonts/Chrome/system libraries are not pinned by a reproducible image, and the app must be checked in a Linux CI-compatible environment.
- **Relax pixel thresholds to hide platform text differences**: rejected; it would weaken the regression gate and still fail on layout height/wrapping changes. Re-normalizing the baseline once in a pinned container was chosen instead, with explicit owner review.
- **Auto-update snapshots on failure or in CI**: rejected; violates baseline protection. `updateSnapshots` defaults to `'none'` and updates require `APPROVE_SNAPSHOT_UPDATE=1` plus review.
- **Migrate all hardcoded colors to tokens in this task**: rejected; broad visual risk. Instead inventory the existing baseline, flag two legacy alpha exceptions, and fail on new unauthorized literals.
- **Fix accessibility/application defects in this task**: rejected for scope; record confirmed issues and baseline automated checks so future fixes are verified.
- **Add a new CI service/database**: not needed; tests use deterministic local state and an explicit mocked POST only for the success-state visual.

## Selected approach

- **Pinned environment**: use `mcr.microsoft.com/playwright:v1.56.1-noble@sha256:f1e7e01021efd65dd1a2c56064be399f3e4de00fd021ac561325f2bfbb2b837a` in `scripts/visual-docker.mjs` and the GitHub Actions job. Run visual/a11y tests there with reduced motion, fixed locale/timezone/DPR, animations disabled and fonts awaited.
- **Versioned baselines**: move approved snapshots to `tests/visual/snapshots/<project>/`; keep diffs/results/legacy Windows reference copies under gitignored `tests/visual/artifacts/`. Normalize the baseline once in the pinned Linux Chromium environment and document the Windows-vs-Linux text-metric difference rather than redesigning the layout. Require explicit approval and review for any future update.
- **Coverage**: all 9 routes, 6 home sections and open navigation on desktop light, desktop dark, tablet and mobile (64 snapshots), plus form states, Forma Lab workspaces and static animation boundary states on desktop light/dark (22 snapshots) — 86 versioned baselines.
- **Token/color enforcement**: add `tokens:check` byte comparison, generated provisional token header + `provisionalSemanticTokens` list, and `scripts/audit-colors.mjs` with reviewed JSON/Markdown inventory and `colors:check`. Existing components are not migrated.
- **Accessibility**: add `@axe-core/playwright@4.14.1` checks with a reviewed per-route violation baseline plus keyboard/focus/dialog/theme/reduced-motion/form/accordion checks. Document confirmed gaps; do not redesign or fix app code in this gate.
- **CI**: add `.github/workflows/quality-gate.yml` for `pull_request` and `push` to `main` running install, lint, typecheck, token check, color audit, geometry integrity, unit tests, production build, visual tests and accessibility tests in the pinned image. No deploy or snapshot-update steps.
- **Documentation**: add `docs/quality/quality-gate.md` and `docs/quality/visual-regression.md`, reconcile docs and root `AGENTS.md` with actual canonical paths/commands/statuses, and preserve approved brand decisions.

## Consequences

- Baselines are reproducible in CI and local Docker; native host visual runs may differ and are not canonical.
- Re-normalized Linux baselines require owner review before commit; original Windows captures remain only as local ignored reference. Cross-platform font metric differences (including hero heading wrapping) are documented, not fixed.
- New unauthorized colors, token drift, geometry changes and new accessibility violations fail the gate.
- Two legacy `rgba(...)` literals are explicitly grandfathered until token migration; existing hardcoded literals remain inventoried but unmigrated.
- Provisional semantic tokens (including neutral success placeholder) still require owner approval/accessibility validation.
- CI build still depends on network access for `next/font/google`; Docker Desktop is required for local containerized visual/a11y runs.
- No deployment automation was introduced; no Phase 1 work started.

## Evidence

- Unit tests, token/color checks, geometry suite, lint, TypeScript and production build results are recorded in the quality-gate report.
- Visual and accessibility suites run in the pinned container; CI workflow mirrors the same commands.
- Confirmed accessibility issues and remaining limitations are documented in `docs/design-system/accessibility.md` and `docs/quality/*.md`.

## Status vocabulary

Implemented ≠ Approved ≠ Verified for all environments. This ADR is Implemented and pending owner review.

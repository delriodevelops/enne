# Current product state

Status: Verified repository state as of Phase 0 and the foundation quality gate; no roadmap, model metrics, or compute targets are asserted.

## Established context (`AGENTS.md` §2)

enne is an early-stage, community-driven initiative exploring artificial intelligence in Spanish with an established visual identity and a Discord community forming. Participants voluntarily share hardware information. Feasibility of heterogeneous distributed computing is being explored.

Not established: model architecture, size/parameters, training methodology, tokenizer, dataset/corpus, distributed training infrastructure, active compute network, checkpoints, benchmarks, governance, licensing, roadmap, release dates, compute requirements. Do not present proposals as facts.

## Working routes (Implemented)

`/` landing; `/proyecto`; `/compute`; `/comunidad`; `/exploracion`; `/participar`; `/cuenta` → `/cuenta/recursos`; `/forma` (Forma Lab); `/identidad` (brand book). API endpoints under `/api/v1/compute/*` and `/api/v1/me/systems*`.

## Existing capabilities

- Public landing with curated monumental composition, animated geometric origin sequence, dark compute section that switches from conceptual illustration to anonymized inventory geometry, open-question exploration accordion, community mural and closing wordmark. Copy matches approved direction; copy is not used to claim real metrics.
- Participation flow: join without hardware (Discord link if `NEXT_PUBLIC_DISCORD_URL` is set; verify config) or register one or multiple self-declared systems with progressive disclosure. Multiple system registration, editing path and resource management page exist at API/UI level. Editing UI should be verified manually before claiming full edit UX completeness: `/cuenta/recursos` lists and deletes; API supports PATCH.
- Compute inventory summary/distribution in development adapter with explicit notices. Live telemetry absent (0 connected nodes/workloads, empty capacity requests).
- Forma Lab with Colectividad/Genoma/Continuidad/Archivo workspaces, deterministic seeded rendering, candidates, locking, local saves, SVG/PNG/config export.
- Identity page with brand assets, color system, geometry archive, motion replay and SVG downloads.
- Theme switching light/dark.

## Partial / missing product capabilities

- Participation without hardware: the UI offers a community path; actual Discord URL depends on environment variable. No account/discord OAuth system exists.
- Multiple hardware records: creation of multiple systems is supported by API/session cookie model; resources page is local-cookie scoped; editing UI presence should be checked in `MyResourcesClient.tsx` (API supports PATCH; current client exposes delete and list; edit path not confirmed complete).
- Hardware detection: absent; optional and user-initiated only if ever implemented.
- Canonical hardware catalog/combobox search: absent.
- Compute campaigns: absent; endpoint honestly empty.
- Telemetry and task orchestration: absent, not simulated.
- Legal/privacy pages, privacy policy/consent text beyond registration acknowledgement: not established.
- Production persistence/auth: absent.
- Component library completeness: partial (see design-system docs). Automated accessibility baseline now exists, but confirmed issues remain (see `docs/design-system/accessibility.md`).

## Copy and communication rules

Spanish public copy is concise, natural, community-oriented, without exaggerated claims. Keep honest empty states (no simulated live metrics). Approved phrases: "Inteligencia en común.", "Inteligencia artificial en español.", "Aporta tu equipo.", "Toda capacidad cuenta.", "Todo por construir.", "Nada se construye solo.", "La inteligencia se construye en común." Do not expose internal design terminology as public marketing copy.

## Verification baseline (Phase 0 + foundation quality gate)

- Versioned Playwright visual baselines: 86 snapshots under `tests/visual/snapshots/` in the pinned Linux Chromium container environment.
  - All 9 routes (`/`, `/participar`, `/forma`, `/identidad`, `/compute`, `/proyecto`, `/comunidad`, `/exploracion`, `/cuenta/recursos`), 6 home sections and open navigation menu captured at desktop light 1440×900, desktop dark 1440×900, tablet 768×1024 and mobile 390×844 (64 snapshots).
  - Participation form states, Forma Lab workspaces and static animation initial/final states captured at desktop light and dark (22 snapshots).
- Unit tests (Vitest) cover tokens and generated CSS sync, hardcoded-color audit, canonical geometry registry integrity, Forma determinism and compute validation.
- Automated accessibility baseline (`@axe-core/playwright`) covers 9 light routes, 4 dark routes and keyboard/focus/dialog/form/reduced-motion checks; confirmed pre-existing violations are baselined and documented in `docs/design-system/accessibility.md`.
- GitHub Actions quality gate `.github/workflows/quality-gate.yml` runs install, lint, typecheck, token/color checks, geometry integrity, unit tests, production build, visual and accessibility tests on pull requests and `main`; no deployment automation.
- Visual environment, snapshot approval workflow and current limitations: `docs/quality/visual-regression.md` and `docs/quality/quality-gate.md`.

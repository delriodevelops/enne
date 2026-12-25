# Architecture overview and repository audit

Status: Implemented verification of current repository (Phase 0). This audit distinguishes existing functionality, partial implementations, confirmed bugs, missing functionality and proposal-level ideas. It does not change them except where explicitly noted.

## Stack and repository facts

- Next.js `15.5.31` installed (package range `^15.4.9`), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.1.11`, Motion `12.43.0`, lucide-react `0.553.0`.
- `package.json` name remains `ai-studio-applet` (pre-existing naming).
- No lockfile existed at Phase 0 start; `package-lock.json` is now present (npm). Root-level lockfile inference warning from a parent directory was observed and does not affect app resolution.
- `next.config.ts`: `output: 'standalone'`, `reactStrictMode`, `transpilePackages: ['motion']`, image remote pattern `picsum.photos`, HMR disable flag, ESLint ignored during builds, TS errors not ignored.
- Fonts: `next/font/google` Manrope (400–700) and IBM Plex Mono (400/500); build requires network access to fetch fonts (occasionally flaky in this environment).
- Runtime: `npm run dev` (intermittent JSON/parse errors observed during verification), `npm run build`, `npm run start` (known issue with `output: 'standalone'`; see Limitations), and `tests/visual/start-standalone.mjs` used to serve the standalone bundle for visual tests.
- No `tests/` or `docs/` content existed before Phase 0; `scripts/` and `tools/` were empty directories.

## Routes

| Route | File | State |
|---|---|---|
| `/` | `app/page.tsx` | Implemented monumental landing with dynamic compute summary/distribution, open-question accordion (`ExplorationIndex`) and curated Continuidad artwork |
| `/proyecto` | `app/proyecto/page.tsx` | Implemented |
| `/compute` | `app/compute/page.tsx` | Implemented dashboard using local store summary/distribution/env status |
| `/comunidad` | `app/comunidad/page.tsx` | Implemented |
| `/exploracion` | `app/exploracion/page.tsx` | Implemented static open-question list with symbolic icons (no accordion on this route) |
| `/participar` | `app/participar/page.tsx` | Implemented client form: join community without hardware or register hardware |
| `/cuenta` | `app/cuenta/page.tsx` | Redirects to `/cuenta/recursos` |
| `/cuenta/recursos` | `app/cuenta/recursos/page.tsx` | Implemented client view of participant's declared systems |
| `/forma` | `app/forma/page.tsx` | Implemented Forma Lab client workspace |
| `/identidad` | `app/identidad/page.tsx` | Implemented brand book/downloads |

API routes (all `force-dynamic`, `Cache-Control: no-store`):

- `GET /api/v1/compute/summary` — public aggregate summary.
- `GET /api/v1/compute/distribution` — anonymized inventory distribution items.
- `GET /api/v1/compute/capacity-requests` — currently returns an honest empty list.
- `GET/POST /api/v1/me/systems` — list/create systems for development cookie participant.
- `GET/PATCH/DELETE /api/v1/me/systems/[id]` — read/update/delete with ownership check.

## Existing functionality (verified)

- Landing page sections and approved hero/origin/compute/community/footer compositions.
- Canonical symbol, wordmark, app icon and variants.
- Six symbolic icons, 12 geometric primitives, nine cultural archive geometries, Forma engines (Colectividad, Genoma, Continuidad), exporters, and Forma Lab UI.
- Compute inventory concept: participant creates/edits/deletes self-declared systems, summary aggregates counts and separate memory pools (dedicated VRAM, unified memory, system RAM), distribution endpoint exposes anonymized items, `liveConnectedNodes` and `activeWorkloadsCount` are always 0, capacity requests empty.
- Server-side validation in `src/features/compute/validation.ts` (families, ranges, consent required on create).
- Theme provider toggling `.dark` class and persisting preference.
- Brand book identity page with downloads, swatches, geometry gallery and motion replay.
- Visual regression baseline (Playwright) and unit tests (Vitest) added in Phase 0; foundation quality gate added versioned snapshots in a pinned container, token/color enforcement, automated accessibility baseline and CI workflow (see `docs/quality/`).

## Partial implementations

- Authentication/persistence: local JSON file `.data/compute-inventory.json` plus module-level global cache; file writes fail silently to memory fallback. Session is an unsigned httpOnly cookie `enne_dev_participant` UUID. No Discord OAuth, PostgreSQL, CSRF protection, rate limiting or production secret handling. Both API and UI clearly label it `development-adapter` / local development session.
- Hardware catalog: none. Systems use free-text model/accelerator names despite `AGENTS.md` §16.2 requiring canonical catalog + searchable comboboxes. `tools/probe`, `scripts/catalog` are empty.
- Telemetry: schema includes `liveStatus`, `lastHeartbeatAt`, `verificationStatus`, but no telemetry source exists; all registered records are `autodeclarado`/`registrado`, `lastHeartbeatAt: null`; UI must not imply live connectivity. `liveConnectedNodes` is hardcoded 0.
- Hardware detection: not implemented (correctly not faked).
- Forma Lab: implements seed/config control, candidates, generative/art-direction mode, module locking, save/export SVG/PNG/config for Colectividad and other engines; controls are local and not built on Mineral primitives; some controls may be engine-specific rather than fully integrated.
- Theme/dark mode: CSS tokens and toggle exist; many components use hardcoded colors that do not respond to theme changes.
- Mineral design system: only buttons, inputs/select/textarea, empty state and kicker exist; many required components missing.
- Motion: landing/BrandBook animations implemented; not all durations consume canonical tokens; offscreen/document-hidden pausing not comprehensively implemented.

## Confirmed bugs / defects (documented, intentionally not fixed in Phase 0 unless noted)

1. **Consent coercion** (`src/features/compute/validation.ts`): `const consentAcknowledged = Boolean(body.consentAcknowledged);`. Any truthy value (e.g. string `"false"`, non-empty object) becomes `true`. This violates `AGENTS.md` §17.5 ("Never coerce arbitrary strings into consent booleans"). The unit test only verifies `false`/`true` booleans. Needs a strict `body.consentAcknowledged === true` check in a later approved fix.
2. **Symbol rendered ratio** (`src/brand/assets/symbol.tsx`): `EnneSymbol` sets `height={size}` with a `120 x 125` viewBox while the SVG-string exporter computes `height = round(size * 125 / 120)`. Preserved in Phase 0 to avoid visual change.
3. **`next start` with standalone output**: starting with `next start` fails at runtime (`TypeError: a[d] is not a function` / missing vendor chunk). Build output works when served through standalone `server.js` after copying `.next/static` and `public`. `tests/visual/start-standalone.mjs` works around this for verification; underlying config/script issue is unresolved.
4. **Silent persistence failure** (`src/features/compute/store.ts`): read/write errors are swallowed with fallback to memory; API may report success while data is not durable, contrary to `AGENTS.md` §19.
5. **Read-only global state concurrency**: global in-memory store and synchronous file rewrites have no locking/idempotency for duplicate submissions; concurrent requests may race.
6. **Public metadata description** mentions "sistema gráfico Forma, archivo geométrico e inventario" which is accurate as early-stage, but no invented stats were found.

## Missing functionality (relative to AGENTS.md)

- Secure production auth/session, database and migrations, CSRF/rate limits, ownership enforcement beyond cookie match.
- Canonical hardware catalog with normalization, aliases, verification status and custom-entry tracking; accessible searchable comboboxes; OS/CPU/GPU datasets.
- Explicit separate consent records/execution authorization (beyond registration acknowledgement).
- Telemetry ingestion/heartbeats and real availability state transitions.
- Compute campaigns with verified requirements.
- Complete Mineral component library and accessibility validation (focus management, status colors, component catalog).
- Forma "Continuidad" and "Genoma" controls' broader art-direction modes, region locking/regeneration UX fully aligned to §15 (partial).
- `docs/product/requirements.md` (not created; do not invent requirements to fill the gap) and broader manual accessibility/design-system documentation.
- Full migration of hardcoded component colors to semantic tokens (inventory and unauthorized-color enforcement now exist; components remain unmigrated) and complete Mineral component library/accessibility fixes.
- Local tooling for hardware probe (dirs empty; not approved to implement).

## Proposed functionality (not established, must not be presented as fact)

Model architecture/parameters/tokenizer/dataset/training methodology/distributed training network/checkpoints/benchmarks/governance/licensing/roadmap/release dates/compute targets. See root `AGENTS.md` §2.

## Phase 0 changes made (source impact)

- Canonical token source `src/brand/tokens/tokens.json` + generator for `app/globals.css`; `palette.ts` now consumes JSON; added TS index.
- Consolidated output-equivalent geometry constants: hero geometry shared by `HeroArtworkStage`; symbol arch path shared by origin sequences; compute family glyph constants exported for registry/tests.
- Added geometry registry (`src/brand/geometry/registry.ts`) and unit tests.
- Added Playwright visual regression config/spec/standalone runner and Vitest config/tests.
- No routes, visual compositions, or business behavior were intentionally changed.

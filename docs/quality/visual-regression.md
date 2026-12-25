# Visual regression baseline

Status: Implemented (foundation quality gate), pending owner review. The approved snapshots are versioned under `tests/visual/snapshots/`.

## Reproducible environment

Visual and accessibility browser tests run in a pinned container shared by local Docker runs and GitHub Actions:

```text
mcr.microsoft.com/playwright:v1.56.1-noble@sha256:f1e7e01021efd65dd1a2c56064be399f3e4de00fd021ac561325f2bfbb2b837a
```

The digest is declared in `scripts/visual-docker.mjs` and `.github/workflows/quality-gate.yml`. Keep both in sync when intentionally upgrading the environment. The image provides Node 22.20.0, npm 10.9.3 and the Playwright 1.56.1 bundled Chromium build.

Additional deterministic settings in `playwright.config.ts` and `tests/helpers/stable.ts`:

- `locale: 'es-ES'`, `timezoneId: 'Europe/Madrid'`, `deviceScaleFactor: 1`.
- `colorScheme: 'light'` except the `desktop-dark` project, which seeds `localStorage['enne-theme'] = 'dark'` and waits for `.dark` on `<html>`.
- `reducedMotion: 'reduce'` for every project.
- Screenshots use `maxDiffPixels: 0`, `threshold: 0`, `animations: 'disabled'` and `caret: 'hide'`.
- A test-only style tag disables CSS animations/transitions, hides the Next.js dev portal, sets the sticky header to static flow so isolated section captures are not overlaid by it, waits for `document.fonts.ready` and scrolls to the top. The header still renders at the top of full-page captures and has its own snapshot. Playwright waits for fonts before capturing.
- Tests never mutate application functionality for capture convenience. The only mocked endpoint is `POST /api/v1/me/systems` in the participation success-state test, fulfilled with a synthetic 201 response to render the existing success state without writing local inventory data.

Fonts are self-hosted into the build output by `next/font/google` (Manrope 400–700 and IBM Plex Mono 400/500). The build fetches those font files from Google Fonts; this remains a network dependency documented in `docs/quality/quality-gate.md`.

## Projects and coverage

Projects in `playwright.config.ts`:

| Project | Viewport / mode | Test files |
|---|---|---|
| `desktop` | 1440×900, light | `tests/visual/*.spec.ts` |
| `desktop-dark` | 1440×900, dark theme | `tests/visual/*.spec.ts` |
| `tablet` | 768×1024, light | `tests/visual/*.spec.ts` |
| `mobile` | 390×844, light, `isMobile`, `hasTouch` | `tests/visual/*.spec.ts` |
| `a11y` | 1440×900, light (plus explicit dark audits) | `tests/a11y/*.spec.ts` |

Coverage captured by `tests/visual/visual.spec.ts` on all four visual projects (16 snapshots per project, 64 total):

- Full-page routes: `/`, `/participar`, `/forma`, `/identidad`, `/compute`, `/proyecto`, `/comunidad`, `/exploracion`, `/cuenta/recursos`.
- Home sections: header, hero, origin, compute, community, footer.
- Open navigation menu overlay (`state-menu-open.png`).

Coverage captured by `tests/visual/states.spec.ts` on `desktop` and `desktop-dark` (11 snapshots per project, 22 total):

- Participation form: initial default state, unified-memory hardware family selection, server validation error state, success state.
- Forma Lab: Colectividad initial, Colectividad art-direction mode, Genoma, Continuidad, Archivo cultural.
- Static animation boundary states: reduced-motion final state and initial replay state of the brand signature (`OriginSequence`).

Total: 86 versioned PNG baselines under `tests/visual/snapshots/<project>/`.

Navigation open state is captured for light desktop, dark desktop, tablet and mobile. Interactive form/Forma Lab/motion states are captured at desktop in light and dark themes; tablet and mobile cover all routes, home sections and the open navigation menu. This is an intentional coverage matrix, not a claim that every interactive state is captured at every viewport.

## Baseline storage and ignored artifacts

- Versioned baselines: `tests/visual/snapshots/<project>/<name>.png`.
- Temporary results, actual/expected/diff images and error contexts: `tests/visual/artifacts/` (gitignored).
- Playwright reports and test results: `playwright-report/`, `test-results/` (gitignored).
- Local inventory data: `.data/` (gitignored and mounted as an empty tmpfs in Docker visual runs).

## Baseline normalization during the quality gate

The initial 30 Phase 0 snapshots were captured with the locally installed Windows Chrome (`channel: 'chrome'`) and stored in a gitignored artifacts directory. Those captures could not be reproduced in Linux CI: browser text rasterization/glyph advance rounding differs between Windows and Linux, which changed text wrapping (for example, the landing hero heading fits on one line in the Windows capture and wraps to two lines in the pinned Linux Chromium) and produced different page heights even with unchanged source code. The original Windows captures were not removed as product evidence; a local copy is kept under `tests/visual/artifacts/legacy-windows-snapshots/` and is not versioned.

The versioned baseline set was therefore intentionally re-captured once in the pinned container as part of this quality gate, together with the new dark/tablet/state coverage. This is a baseline-environment normalization requiring owner review before commit; it is not an automatic update triggered by a failing test. No source or composition changes were made to force the new captures to match the old ones. The Linux rendering difference (including the hero heading wrap) is documented as a known cross-platform limitation rather than silently redesigned.

## Approval workflow for baseline changes

1. Run the suite in the pinned environment:
   - Local Docker: `npm run test:visual:docker` or `npm run test:a11y:docker` (Docker Desktop required).
   - CI: the `quality-gate` workflow runs `npm run test:visual` and `npm run test:a11y` inside the same pinned container image.
2. Inspect failures and diff artifacts under `tests/visual/artifacts/results/` (`*-expected.png`, `*-actual.png`, `*-diff.png`, `error-context.md`). Do not refresh snapshots to make a failure disappear.
3. Decide whether the difference is an approved visual change, an unintended regression, or an environment/tooling change. Environment changes require updating the pinned image digest in both `scripts/visual-docker.mjs` and `.github/workflows/quality-gate.yml` and re-normalizing baselines with explicit owner approval.
4. `playwright.config.ts` sets `updateSnapshots: 'none'` unless `APPROVE_SNAPSHOT_UPDATE=1` is set. To update baselines after approval:
   - Bash: `APPROVE_SNAPSHOT_UPDATE=1 npm run snapshots:update:docker`
   - PowerShell: `$env:APPROVE_SNAPSHOT_UPDATE='1'; npm run snapshots:update:docker`
5. Review every changed PNG and include the approval rationale in the pull request. Commit code and snapshots together. CI never sets `APPROVE_SNAPSHOT_UPDATE`, never updates baselines and never deploys.

## Known limitations

- Native `npm run test:visual` must run inside the pinned Linux container environment to match snapshots; running on Windows or with system Chrome is expected to produce text-rendering differences and is not the canonical baseline.
- The Playwright container image pins Chromium/OS/font libraries, but `next/font/google` still fetches font binaries during `npm run build`; a Google Fonts outage blocks the build and a future font file change could require a reviewed baseline update.
- Visual snapshots protect appearance, not semantic or accessibility conformance. See `docs/design-system/accessibility.md`.
- Cross-platform font metric differences mean the live site can wrap some display headings differently on Windows versus Linux. This was observed during the quality gate and intentionally not redesigned in scope.

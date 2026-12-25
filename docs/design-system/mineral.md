# Mineral design system

Status: Approved principles in `AGENTS.md` §8–9; tokens Implemented in Phase 0; token enforcement and hardcoded-color inventory Implemented in the foundation quality gate (pending owner review); partial component coverage.

## Token architecture

Single source: `src/brand/tokens/tokens.json`.

Consumers:

- `src/brand/tokens/palette.ts` and `src/brand/tokens/index.ts` expose tokens to TypeScript.
- `scripts/generate-tokens.mjs` generates the marked block in `app/globals.css` (`/* @tokens:start */` … `/* @tokens:end */`) containing `@theme`, `:root` and `.dark`.
- Regenerate with `npm run tokens:generate` after editing `tokens.json`; verify byte-level sync with `npm run tokens:check` (also enforced in CI).
- `tests/unit/tokens.test.ts` verifies TS exports and generated CSS stay in sync, that the generator check passes, and that definitions are not duplicated outside the generated block.
- `tokens.json` declares `provisionalSemanticTokens`; the generator writes that list as a header comment in `app/globals.css` so provisional slots are visible in generated CSS.

Do not hand-edit the generated CSS block; edit `tokens.json` and regenerate.

## Primitive tokens

Brand colors (approved in `AGENTS.md` §8.1):

| Token | Value |
|---|---|
| Caliza | `#F5F1E8` |
| Carbón | `#181818` |
| Bermellón | `#BF282D` |
| Ocre | `#D4A43A` |
| Hierro | `#85847E` |

Mineral scale (proposed supporting scale in `AGENTS.md` §8.2, implemented in existing CSS):

| Token | Value |
|---|---|
| Luz | `#FCFAF6` |
| Caliza | `#F5F1E8` |
| Arena | `#EBE6DA` |
| Piedra | `#DCD5C7` |
| Sombra | `#C5BDAE` |

Derived implementation colors preserved from the previous theme block: `carbonElev #21211F`, `carbonLine #33322E`, `bermellonText #A52024`, `ocreText #7A5A12`, `hierroText #595852`.

Other primitive groups in `tokens.json`: typography (Manrope + IBM Plex Mono, weights, size expressions), spacing (4px base scale per `AGENTS.md` §8.6), border widths, radii (`graphic 0`, `editorial 0`, `control 2px`), layout (breakpoints, grid per §8.8, container measures, header height), motion durations/easing, icon sizes/weights, justified component tokens (button radius/transition/heights, input radius/min-height, header height). Graphic palettes for Forma (`completa`, `bermellon`, `ocre`, `carbon`) live in `tokens.json` under `graphicPalettes`.

## Semantic tokens

Semantic custom properties exist for light (`:root`) and dark (`.dark`):

- Surface: `--surface-bg`, `--surface-elevated`, `--surface-muted`, `--surface-strong`, `--surface-border`, `--surface-border-subtle`.
- Ink: `--ink-primary`, `--ink-secondary`, `--ink-muted`.
- Accent: `--accent-primary`, `--accent-primary-fg`, `--accent-vermilion`, `--accent-vermilion-text`, `--accent-ochre`, `--accent-ochre-text`.
- Inverse: `--inverse-bg`, `--inverse-elevated`, `--inverse-border`, `--inverse-ink`, `--inverse-muted`.
- New in Phase 0: `--focus-ring`, `--disabled-opacity`, `--selection-bg`, `--selection-fg`, `--status-error`, `--status-warning`, `--status-success`.

### Decisions and pending visual validation

The Phase 0 work preserved every pre-existing token value verbatim so rendered appearance remained identical. The following slots were absent from CSS and were added to satisfy the required semantic set using existing palette/derived values:

| Slot | Light | Dark | Status |
|---|---|---|---|
| `focus-ring` | `#BF282D` (matches existing global focus outline) | `#BF282D` | Pending approval for dark-mode contrast validation |
| `disabled-opacity` | `0.5` | `0.5` | Pending approval; matches existing disabled control opacity |
| `selection-bg` / `selection-fg` | `#D4A43A` / `#181818` | same | Pending approval; no `::selection` rule consumes it yet |
| `status-error` | `#A52024` | `#EC6F73` | Pending approval; existing error text uses these values inline |
| `status-warning` | `#7A5A12` | `#E6BE63` | Pending approval; derived from existing text tokens, no functional usage yet |
| `status-success` | `#595852` | `#A9A69E` | Pending approval; no established green exists in the brand palette. Current neutral value is a placeholder decision requiring owner approval, not a validated success color. |

All seven slots above are listed in `tokens.json` under `provisionalSemanticTokens`, emitted in the generated CSS header as pending owner approval, and verified by `tests/unit/tokens.test.ts`.

`AGENTS.md` §8.3 requires functional status colors to be documented and accessibility-validated. Apart from axe checks that do not yet show these slots as standalone failures, no owner approval or full contrast validation exists; treat all new status/focus/selection tokens as pending approval (see `docs/design-system/accessibility.md`).

## Hardcoded color baseline

Existing components still contain pre-existing color literals. They were inventoried rather than migrated to preserve appearance:

- Inventory: `tests/unit/fixtures/legacy-color-inventory.json` and `docs/design-system/hardcoded-color-inventory.md` (generated by `npm run colors:write`).
- Audit check: `npm run colors:check`, also run by `npm test` via `tests/unit/color-usage.test.ts` and in CI.
- Current baseline: 22 files, 225 occurrences, 16 unique literals; all match values declared in `tokens.json` except two grandfathered alpha exceptions:
  - `rgba(24,24,24,0.12)` (artwork border/line alpha)
  - `rgba(245,241,232,0.15)` (inverse border alpha in compute artwork)
- Any new unknown color literal or changed usage fails until migrated to canonical tokens or deliberately updating the reviewed inventory.

## Known implementation gaps

- Many components and pages (landing, footer, header, `BrandPrimitives.tsx`, Compute views, Forma Lab) still use hardcoded hex values or arbitrary Tailwind bracket values that match the current palette. They were not migrated during Phase 0 or the quality gate in order to preserve appearance; migrating them to semantic tokens and CSS variables is follow-up work.
- Spacing, radius, breakpoint, motion and icon token groups exist in `tokens.json` and TS, but most components still use Tailwind utility values directly. They are not yet emitted as CSS custom properties.
- `palette.ts` contrast ratio labels are pre-existing display strings and were not independently re-verified in Phase 0 or the quality gate.

## Layout utilities

Defined in `app/globals.css`: `.mineral-grid` (max 1440px, fluid padding up to 64px), `.editorial-frame` (max 1920px, fluid padding up to 48px), `.reading-measure` (64ch), `.editorial-balance` (`text-wrap: balance`).

# Brand identity

Status: Approved by `AGENTS.md` §§5–7; implementation verified in this repository.

## Name

The canonical brand name is **enne**, always lowercase in brand applications. It references the historical transformation of double n into ñ. The brand is culturally rooted without being nationalist or patriotic.

## Creative direction

Approved principles from `AGENTS.md`:

- Spanish graphic modernism, Basque sculptural abstraction, Mediterranean mineral light, Spanish computational/optical art.
- Modular geometry, negative space, collective composition.
- Monumental to create impact; Colectividad to communicate; Mineral to interact.

Avoid generic AI aesthetics, neon, glowing gradients, glassmorphism, decorative particles, stock photography, literal flags, unnecessary 3D, artificial material simulation, excessive rounded cards and random decorative geometry.

## Canonical symbol

Canonical file: `src/brand/assets/symbol.tsx`.

- ViewBox: `0 0 120 125`.
- Arch path: `M20 104 V66 A40 40 0 0 1 100 66 V104 H80 V66 A20 20 0 0 0 40 66 V104Z`.
- Tilde rect: `x=25 y=7 width=70 height=10`.
- Approved proportions: base unit 10, outer radius 40, inner radius 20, structural thickness 20, arch width 80, tilde width 70, tilde height 10, vertical separation 9.

Variants implemented: `mono` (`currentColor`), `carbon`, `caliza`, `vermilion-tilde`.

Recorded discrepancy: `EnneSymbol` renders `height={size}` while its viewBox is `120 x 125`; `getEnneSymbolSvgString` computes `height = round(size * 125 / 120)`. This pre-existing ratio mismatch is preserved in Phase 0 and must not be changed without visual approval.

## Canonical wordmark

Canonical file: `src/brand/assets/wordmark.tsx`.

- ViewBox: `0 0 360 110`.
- E path and N path match `AGENTS.md` §7 exactly (exported as `ENNE_WORDMARK_E_PATH` and `ENNE_WORDMARK_N_PATH`).
- Four glyph placements: `translate(7 15)`, `translate(95 15)`, `translate(183 15)`, `translate(271 15)`.
- Both n glyphs use the architectural arch and remain separate.

Implemented variants: `mono`, `carbon`, `caliza`, `dual` (second n in bermellón), `dual-inverted`.

## App icon

`app/icon.svg` uses the approved symbol path and palette fills (Caliza background, Carbón arch, Bermellón tilde). It is protected by `tests/unit/geometry.test.ts`.

## Typography

- Primary typeface: Manrope, loaded through `next/font/google` with weights 400–700 in `app/layout.tsx`.
- Technical monospace: IBM Plex Mono, weights 400/500.
- The custom wordmark is independent geometry and must not be replaced by typeset text.

## Pending approval

- Any optical refinement to symbol or wordmark geometry.
- Changes to primary typography or font hosting strategy.

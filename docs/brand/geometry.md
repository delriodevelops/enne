# Canonical geometry

Status: Implemented (registry introduced in Phase 0, integrity check enforced in the foundation quality gate; pending owner review). Canonical vector definitions remain in their existing source modules; no geometry was regenerated, simplified or approximated.

## Registry

Source: `src/brand/geometry/registry.ts` (`GEOMETRY_REGISTRY`, `GEOMETRY_REGISTRY_MAP`, `GEOMETRY_REGISTRY_VERSION = '0.1.0'`).

Every entry exposes:

- stable `id`
- `displayName`
- `category`
- `canonicalVector` (exact SVG string, component reference or upstream package reference)
- `viewBox`
- `structuralProportions`
- `allowedTransformations`
- `version`
- `approvalStatus`
- `provenance`

## Categories and coverage

| Category | Count | Canonical source |
|---|---:|---|
| `brand-identity` | 3 | `src/brand/assets/symbol.tsx`, `wordmark.tsx`, `app/icon.svg` |
| `symbolic-icon` | 6 | `src/brand/icons/symbolic.tsx` |
| `functional-icon` | 13 | `lucide-react@0.553.0` upstream references |
| `geometric-primitive` | 12 | `src/brand/geometry/primitives.ts` |
| `cultural-master` | 9 | `src/brand/cultural-archive/archive.ts` |
| `hero-master` | 1 | `src/brand/assets/hero-composition.tsx` |
| `editorial-composition` | 2 | `CommunityMural.tsx`, `ComputeLandingArtwork.tsx` (component references) |
| `compute-family` | 4 | `COMPUTE_FAMILY_GLYPHS` in `ComputeVisualization.tsx` |

## Consolidations performed

Only output-equivalent duplication was consolidated:

- `HeroArtworkStage.tsx` now consumes `HERO_MASTER_GEOMETRY` from `hero-composition.tsx` instead of duplicating hero path strings.
- `PublicOriginSequence.tsx` and `OriginSequence.tsx` now import `ENNE_SYMBOL_ARCH_PATH` from `symbol.tsx`.
- `ComputeVisualization.tsx` consumes exported `COMPUTE_FAMILY_GLYPHS` constants, which the registry also references.

## Deliberately not consolidated

- `ComputeLandingArtwork.tsx` uses a different conceptual inset/path variant (`M12 12...` vs `M10 10...`). It is not output-equivalent to `HardwareGlyph`, so it was left untouched and is documented as a variant.
- `SiteHeader.tsx` contains an editorial menu plate composition that is not part of the approved hero master; it was not merged.
- Cultural geometries marked `refinamiento-optico` remain in their existing status; no new cultural geometry was added.

## Editorial composition limitation

Editorial entries currently store canonical component references instead of extracted SVG strings because their SVG markup lives inline in React components. This is an explicit Phase 0 limitation; extracting them into vector modules requires visual review and is deferred.

## Transformation rules

- Brand symbol and wordmark: uniform scale, approved monochrome/dual variants; no stretching, rotation, redraw, shadows or gradients.
- Hero: uniform scale and the existing mobile recomposition.
- Primitives: uniform scale, palette recolor, 90° rotations where composition allows.
- Cultural geometries: uniform scale, palette recolor and documented parametrized variants only.
- Compute families: uniform scale, verified-state color/outline states; no decorative variation implying performance.

## Protection

`tests/unit/geometry.test.ts` validates canonical paths, viewBoxes, required registry fields, monotonic coverage against primitives/cultural/compute families, and preservation of cultural approval statuses. Run `npm run test:geometry` locally; the same step runs in `.github/workflows/quality-gate.yml`.

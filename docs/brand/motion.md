# Motion

Status: Approved narrative/tokens in `AGENTS.md` §12; implemented partially in Motion components.

## Reference timing tokens

Stored in `src/brand/tokens/tokens.json` under `motion.durations`:

| Token | Value |
|---|---:|
| `microinteraction` | 180 ms |
| `navigation` | 250 ms |
| `geometricTransform` | 800 ms |
| `editorialComposition` | 1200 ms |
| `brandSignature` | 2400 ms |

Easing reference: `structural = [0.16, 1, 0.3, 1]`. Additional `implementedDurations` record observed values (`controlTransition 150ms`, `menu 280ms`, `heroAssembly 900ms`) so future refactors can reconcile them without changing appearance silently.

## Brand signature narrative (approved)

- 0.0s Individuality
- 0.6s Encounter
- 1.4s Transformation
- 2.4s Expansion

Two independent arches approach; one becomes the tilde through controlled geometric transformation; the resulting symbol may expand into a collective composition. Do not replace the transformation with a simple opacity crossfade.

## Current implementation

| Component | Behavior | Notes |
|---|---|---|
| `HeroArtworkStage.tsx` | Mount assembly of hero modules (`0.75–0.9s` durations, staggered delays) | Uses `HERO_MASTER_GEOMETRY`; static when `useReducedMotion()` is true |
| `PublicOriginSequence.tsx` | In-view approach and tilde emergence (`1.35–1.4s`, tilde `0.9s` delay `0.85s`) | Static final state when reduced motion is requested |
| `OriginSequence.tsx` | Brand-book interactive replay with phase labels and timeouts | Used by `BrandBookClient`; timer-based phases at 600/1400/2400ms |
| `SiteHeader.tsx` | AnimatePresence full-screen menu, `280ms` `[0.16, 1, 0.3, 1]` | Escape closes; no focus trap found |
| `ExplorationIndex.tsx` | AnimatePresence accordion content | Animated open/close |

## Reduced motion and performance

- `app/globals.css` disables smooth scrolling and sets animation/transition durations to `0.01ms` under `prefers-reduced-motion: reduce`.
- Components with Motion check `useReducedMotion()` for major entrance animations.
- Visual tests run with `reducedMotion: 'reduce'` and inject CSS that disables animations/transitions for deterministic captures.
- Pausing expensive offscreen animations/document-hidden behavior is not comprehensively implemented; treat as follow-up rather than claiming verification.

## Known inconsistencies

- SiteHeader menu (280ms) and control transitions (150ms) are not yet consuming canonical timing tokens in code; only the token values are recorded.
- `OriginSequence` uses hardcoded hex colors rather than semantic CSS variables/tokens.

# Art direction

Status: Approved principles in `AGENTS.md` §10–11 and §12; current landing implementation verified by inspection and restored baselines.

## Principles

- Geometry is the primary communication medium, not decoration after layout.
- Every composition establishes hierarchy, rhythm, balance, negative space, scale relationships, intentional color and geometric continuity.
- Use exact circles, arcs, straight edges and controlled curves; avoid stretched circles or accidental gaps.
- Optical depth comes from scale, repetition, superposition, frequency, negative space, line weight and figure-ground relationships — not 3D extrusion, lighting or perspective.

## Approved landing compositions

- Hero: Monumental direction, large perforated Carbón square, Bermellón circle, smaller diagonal Bermellón/Ocre module, smaller perforated square, Caliza negative space. Artwork dominates the first viewport; navigation and CTAs remain subordinate.
- Origin: communicates `nn → ñ → enne` using the canonical arch; transformation is geometric, not an opacity crossfade.
- Compute: conceptual hardware geometry must not be presented as registered or connected devices.
- Exploration: open technical questions, not a fabricated roadmap.
- Community: Colectividad expressive language; "Nada se construye solo."
- Closing: monumental wordmark or symbol; "La inteligencia se construye en común."

## Color composition

- Caliza is the primary light surface; Carbón the primary dark surface.
- Bermellón provides emphasis/participation; Ocre is an integral identity color; Hierro is secondary neutral.
- Avoid compositions resembling the Spanish flag, especially contiguous horizontal black/red/ochre bands of similar weight.
- Do not impose global color percentages.

## Current implementation notes

- `app/page.tsx` still contains many inline hex values (`#181818`, `#F5F1E8`, `#BF282D`, etc.) and inline CTA button classes rather than Mineral primitives. Because they match the canonical palette they were preserved in Phase 0; migrating them is follow-up work.
- `ComputeLandingArtwork` conceptual plate uses the dark inverse palette and visibly labels the composition as conceptual and without connected network.
- `HeroArtworkStage` uses the shared hero geometry constants and motion assembly; the reduced-motion path renders the final static state.

## Prohibited in future work

- Replacing curated compositions with random generation.
- Adding unrelated geometric families to the hero.
- Decorative particles, neon, glassmorphism, stock photography, or generic AI imagery.

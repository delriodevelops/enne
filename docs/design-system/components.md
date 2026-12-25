# Mineral component inventory

Status: Implemented audit (Phase 0), no component redesign or visual replacement was performed.

## Existing Mineral primitives

Source: `src/components/mineral/BrandPrimitives.tsx`.

| Component | Variants / sizes | States present | Missing / inconsistent |
|---|---|---|---|
| `MineralButton` | `primary`, `secondary`, `contribute`, `ghost`, `inverse`; `sm` 36px / `md` 40px / `lg` 44px | hover, disabled (`opacity-50`), transition 150ms; focus via global `:focus-visible` | No loading or error/success states; icon-only usage lacks built-in accessible label enforcement; `contribute` and `inverse` use hardcoded hex instead of tokens; no `aria-busy` support |
| `MineralLinkButton` | same variants/sizes | hover/focus | No disabled state; same hardcoded colors; no loading state |
| `MineralInput` | single | placeholder, hover border, focus border | No explicit error/success/invalid styling, no loading state; relies on callers for labels and error text |
| `MineralSelect` | single | same as input | No error/success state; no combobox/searchable behavior; native select only |
| `MineralTextarea` | single | same as input | No error/success state |
| `EmptyState` | single | static | No built-in illustration/geometry; callers pass action |
| `EditorialKicker` | single | static | — |

Global `:focus-visible` in `app/globals.css` provides a 2px Bermellón outline with 2px offset.

## Missing from the Mineral library (per `AGENTS.md` §9)

No shared implementations exist for: text links, accessible searchable comboboxes, checkboxes, radio groups, tabs, dialogs (generic), tooltips, accordions, tables, search, form steps, status indicators, notifications, loading states.

## Feature-level implementations and duplication

| Area | Implementation | Observations |
|---|---|---|
| Site header | `src/components/navigation/SiteHeader.tsx` | Desktop nav plus full-screen mobile menu (`role="dialog"`, `aria-modal`, `aria-expanded`, `aria-controls`, Escape close). Inline CTA buttons and an inline geometric plate use hardcoded colors instead of `MineralButton`/geometry registry. No focus trap or focus restoration was found. |
| Site footer | `src/components/navigation/SiteFooter.tsx` | Footer nav and theme toggle (`Sun`/`Moon` icons, label changes between Carbón/Caliza). Toggle has no `aria-pressed`; hardcoded colors; not using `MineralButton` ghost variant. |
| Participation form | `src/features/compute/ParticiparClient.tsx` | Uses `MineralInput/Select/Textarea/Button`. Manual state machine: loading, error (`role="alert"`), success (`role="status"`), progressive disclosure via `aria-pressed` buttons, consent checkbox. Errors use hardcoded status colors; no field-level `aria-invalid` / error association found. No shared form-step or checkbox primitive. |
| Resource management | `src/features/compute/MyResourcesClient.tsx` | Uses `MineralButton`, `MineralLinkButton`, `EmptyState`. Loading state is plain text; delete confirmation and error display are local; no shared dialog/notification component. |
| Compute dashboard | `src/features/compute/ComputeDashboardClient.tsx` | Uses `MineralButton`, `MineralLinkButton`; summary cards and status indicators are page-local. |
| Exploration accordion | `src/components/editorial/ExplorationIndex.tsx` | Custom `aria-expanded` buttons with Motion height animation. No shared `Accordion` primitive; no `aria-controls`/region association; single-open behavior. |
| Brand book | `src/features/brand-book/BrandBookClient.tsx` | Download buttons, color swatches, motion demo, grid sections; inline layout styles. |
| Forma Lab | `src/features/forma-lab/FormaLabClient.tsx` | Large client workspace with local controls, sliders/selects styled inline, export status text, localStorage persistence. No shared form controls/tabs; controls are native inputs with custom styling rather than Mineral primitives. |
| Tables | — | No data tables exist in the app; the resources view uses stacked cards/rows rather than a table. |

## Integration guidance

- Do not introduce page-specific variants where an existing Mineral primitive can be extended without visual change.
- Any consolidation of the above into shared primitives must preserve appearance and behavior and be covered by the visual regression suite before approval.
- Component states required by `AGENTS.md` §9 remain incomplete; this is a documented gap, not hidden.

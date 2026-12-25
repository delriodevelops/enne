# Accessibility

Status: Target is WCAG 2.2 AA (`AGENTS.md` §21). Automated baseline Implemented and executed in the quality gate (pending owner review); manual screen-reader and full keyboard audits are still pending. No broad redesign or application fix was performed in the quality gate.

## Implemented in the repository (verified by inspection and automated checks)

- `html lang="es"` in `app/layout.tsx`.
- Skip link ("Saltar al contenido principal") targeting `#contenido-principal`; receives visible `2px` focus outline as the first Tab stop on `/`.
- Global `:focus-visible` outline (`2px solid var(--accent-vermilion)`, `2px` offset).
- `prefers-reduced-motion: reduce` CSS disables smooth scrolling and reduces animation/transition durations to `0.01ms`; Motion components check `useReducedMotion()` for major entrance animations. Automated check confirms `scroll-behavior: auto` and reduced transition duration under the test context.
- Decorative inline SVGs generally use `role="img"` with Spanish `aria-label` where informative; many decorative SVGs use `aria-hidden="true"`.
- Navigation menu trigger exposes `aria-expanded` and `aria-controls`; open overlay has `role="dialog"`, `aria-modal="true"`, accessible name `Menú editorial`, and closes on Escape from keyboard.
- Footer theme control changes the visible label between `Carbón` and `Caliza` and toggles `.dark`; accessible name updates with the label.
- Participation form uses real `<label>` elements, fieldsets/legends, `aria-pressed` buttons for contribution areas and hardware family, `role="alert"` for submission errors and `role="status"` for success feedback. Keyboard activation test confirms `aria-pressed` reflects toggles.
- Home exploration accordion buttons (`ExplorationIndex` on `/`) expose `aria-expanded` and respond to keyboard Enter.

## Automated accessibility baseline

Spec: `tests/a11y/accessibility.spec.ts` using `@axe-core/playwright@4.14.1` with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`.

Routes audited:

- Light theme: `/`, `/participar`, `/forma`, `/identidad`, `/compute`, `/proyecto`, `/comunidad`, `/exploracion`, `/cuenta/recursos`.
- Dark theme (seeded `enne-theme=dark`): `/`, `/participar`, `/forma`, `/identidad`.

The suite records a reviewed baseline of pre-existing axe violations keyed by route. New rules or increased violation node counts fail. When an issue is fixed, the baseline entry should be deliberately reduced/removed in the same change. The baseline is a regression guard, not a conformance claim.

Current reviewed pre-existing axe violations:

| Route | Rule | Impact | Nodes | Representative target |
|---|---|---|---:|---|
| `/forma` (light) | `label` | critical | 1 | `.placeholder:text-[var(--ink-muted)]` |
| `/identidad` (light) | `label-content-name-mismatch` | serious | 6 | icon download buttons, e.g. `button[aria-label="Descargar icono modelos"]` |
| `/comunidad` (light) | `color-contrast` | serious | 1 | `.text-[#F5F1E8]/80` |
| `dark:/forma` | `label` | critical | 1 | `.placeholder:text-[var(--ink-muted)]` |
| `dark:/identidad` | `color-contrast` | serious | 11 | geometry gallery text controls (`.text-left.group...`) |
| `dark:/identidad` | `label-content-name-mismatch` | serious | 6 | icon download buttons |

Additional automated checks in the same spec cover skip-link focus visibility, open menu `role="dialog"`/`aria-modal`/accessible name/Escape, theme control accessible name and dark class toggle, reduced motion CSS, participation form labels/`aria-pressed` toggles/error alert, keyboard activation for the home exploration accordion, and navigation dialog keyboard dismissal.

## Confirmed issues and gaps (not resolved in this quality gate)

### Contrast

- Light `/comunidad`: 1 axe contrast violation on `.text-[#F5F1E8]/80` (80% Caliza text on the dark community surface).
- Dark `/identidad`: 11 axe contrast violations in the geometry gallery text controls; light `/identidad` did not trigger the same rule.
- Status/error/success colors are provisional and pending contrast validation in both themes; `--status-success` is a neutral placeholder (see `mineral.md`).
- Hardcoded color combinations (e.g. muted text on dark surfaces) have not been manually re-audited beyond axe coverage.

### Keyboard navigation and dialog focus management

- The header dialog exposes `role="dialog"`, `aria-modal="true"` and Escape closes it, but there is no focus trap, no initial focus placement inside the dialog, no focus return handling and no background `inert`/`aria-hidden` handling. Keyboard users can Tab outside the open dialog into background content (`SiteHeader.tsx`).
- Theme toggle buttons communicate the next surface through changing text but do not expose `aria-pressed` or `aria-label` state explicitly (`SiteFooter.tsx`, `SiteHeader.tsx`).
- No manual screen-reader or complete keyboard walkthrough of Forma Lab, Compute, or the brand book has been performed.

### Accessible names

- `/identidad`: 6 `label-content-name-mismatch` violations on icon download buttons where `aria-label` starts with "Descargar icono ..." while visible text differs; screen-reader speech and visible label do not match.
- `/forma`: 1 critical `label` violation (unlabelled/placeholder issue) in Forma Lab controls; the Forma Lab workspace uses many native inputs with custom styling and deserves a focused labelling pass.

### Form semantics

- Participation form labels and group semantics are present, and errors use `role="alert"`, but server-side validation errors are not associated with specific inputs via `aria-describedby` / `aria-invalid` (`ParticiparClient.tsx`).
- Home exploration accordion buttons expose `aria-expanded` but lack `aria-controls`/`aria-labelledby` relationships to their panels.
- Consent checkbox/acknowledgement and future field-level validation need manual review for error association and announcement.

### Reduced motion and performance

- Reduced-motion CSS and Motion `useReducedMotion()` paths exist and are covered by automated checks plus static visual snapshots for the brand signature final/initial states.
- Pausing expensive animations outside the viewport or when the document is hidden is not comprehensively implemented; visual capture disables CSS animations as a test stabilization measure, not as an application feature.

## Follow-up (requires separate approval; no redesign in this gate)

1. Fix accessible name mismatches in `/identidad` download buttons and the `/forma` label violation.
2. Fix contrast failures in `/comunidad` and dark `/identidad`, then validate provisional focus/selection/status tokens (including success color).
3. Implement header dialog focus management: initial focus, focus trap, focus return, background inert behavior.
4. Add `aria-pressed`/state announcement to theme controls; add `aria-controls`/`aria-labelledby` to exploration accordion; associate new error/success status text with relevant controls.
5. Run manual keyboard and screen-reader smoke tests on desktop and mobile after fixes.

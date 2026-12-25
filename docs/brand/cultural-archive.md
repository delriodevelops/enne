# Cultural archive

Status: selected directions from `AGENTS.md` §14, implemented as vector definitions in `src/brand/cultural-archive/archive.ts`. These are not claimed as historically authentic reproductions and are not all optically finished.

## Registered directions

| Region | Title | Source interpretation | Archive status |
|---|---|---|---|
| País Vasco | Arcos | Lauburu | `direccion-seleccionada` |
| Andalucía | Tesela | Mudéjar geometry | `direccion-seleccionada` |
| Cataluña | Panot 28 | Panot | `direccion-seleccionada` |
| Canarias | Vacío triangular | Pintaderas / inverted triangular negative space | `direccion-seleccionada` |
| Castilla y León | Profundidad | Esgrafiado | `direccion-seleccionada` |
| Aragón | Núcleo | Mudéjar geometry | `direccion-seleccionada` |
| Galicia | Negativo Monumental | Trisquel | `refinamiento-optico` |
| Asturias | Hexapétala | Hexapétala | `direccion-seleccionada` |
| Comunidad Valenciana | Manises Cerámica | Manises ceramics | `refinamiento-optico` |

All use a `120 x 120` viewBox and produce SVG through `renderSvg(color, options)`; `getCulturalSvgString` generates downloadable SVG (240px default). Negative space uses real SVG masks or `fill-rule="evenodd"` compound paths where applicable.

## Approval rules

- New master geometries require cultural research, source documentation, manual exploration, optical refinement, compatibility review and explicit approval.
- Do not convert an approximation into an "approved master" without that process.
- Do not automatically generate and approve new cultural symbols.
- Preserve literal-flag avoidance.

## Registry

Each archive item appears in the canonical geometry registry under `cultural-<id>`, preserving its original `status` as `approvalStatus` and recording proportions, viewBox and provenance.

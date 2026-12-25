# AGENTS.md — enne

## 1. Purpose

This document defines the mandatory working rules for AI agents and contributors operating within the enne repository.

enne is a community-driven initiative exploring artificial intelligence in Spanish.

Every contribution must preserve the project's technical integrity, visual identity, accessibility, usability and factual accuracy.

Do not treat enne as a generic AI startup, SaaS dashboard, design template or commercial AI product.

The keywords MUST, MUST NOT and SHOULD define mandatory requirements and recommendations.

## 2. Current project reality

enne is currently in an early community formation stage.

Known facts:

- A community is forming around the project on Discord.
- Participants are voluntarily sharing information about their available hardware.
- The project aims to explore artificial intelligence in Spanish.
- A visual identity and design direction have been established.
- The feasibility of heterogeneous distributed computing is being explored.
- The repository has a canonical token source (`src/brand/tokens/tokens.json`), a canonical geometry registry (`src/brand/geometry/registry.ts`), progressive documentation under `docs/`, and automated unit, token/color, geometry, build, visual and accessibility checks (`.github/workflows/quality-gate.yml`). These are implementation facts, not approval of the underlying work items still marked pending review.

The following are not established:

- Model architecture.
- Model size or parameter count.
- Training methodology.
- Tokenizer.
- Final dataset or corpus.
- Distributed training infrastructure.
- Active compute network.
- Trained model checkpoints.
- Benchmarks.
- Governance model.
- Final licensing decisions.
- Confirmed roadmap.
- Release dates.
- Compute requirements.

MUST NOT present proposals, experiments or aspirations as established facts.

MUST NOT invent metrics, contributors, hardware registrations, publications, model versions, training progress or community statistics.

Update this section only when supported by verified project decisions.

## 3. Sources of truth

Before implementing any change, inspect:

1. The current repository and relevant implementation.
2. This AGENTS.md file.
3. Applicable directory-level AGENTS.md files.
4. Approved project documentation.
5. Canonical design tokens and geometry assets.
6. Existing components and tests.
7. Recorded architectural and product decisions.

The current canonical documentation structure is:

```text
docs/
  README.md
  AGENTS.md
  brand/
    identity.md
    geometry.md
    cultural-archive.md
    art-direction.md
    motion.md
  design-system/
    mineral.md
    components.md
    accessibility.md
    hardcoded-color-inventory.md
  architecture/
    overview.md
    hardware.md
    compute.md
    forma-engines.md
  product/
    current-state.md
  quality/
    quality-gate.md
    visual-regression.md
  decisions/
    0001-phase-0-foundation.md
    0002-foundation-quality-gate.md
```

Canonical implementation sources and commands:

- Design tokens: `src/brand/tokens/tokens.json`; TypeScript exports in `src/brand/tokens/`; generated CSS block in `app/globals.css` via `scripts/generate-tokens.mjs`; verify with `npm run tokens:check`.
- Hardcoded color audit: `scripts/audit-colors.mjs`, `tests/unit/fixtures/legacy-color-inventory.json`, `docs/design-system/hardcoded-color-inventory.md`; verify with `npm run colors:check`.
- Canonical geometry registry: `src/brand/geometry/registry.ts`; verify with `npm run test:geometry`.
- Validation commands and CI: `docs/quality/quality-gate.md` and `.github/workflows/quality-gate.yml` (`npm run lint`, `npm run typecheck`, `npm run tokens:check`, `npm run colors:check`, `npm run test:geometry`, `npm test`, `npm run build`, visual and accessibility suites).
- Visual baseline environment and snapshot approval workflow: `docs/quality/visual-regression.md` (`tests/visual/snapshots/` versioned; `tests/visual/artifacts/` ignored; explicit approval required to update).
- A `product/requirements.md` document does not exist yet; do not invent requirements to fill that gap. Other future documents may also be absent; inspect before referencing.

MUST NOT assume missing documentation exists.

MUST NOT fabricate decisions to fill documentation gaps.

When sources conflict, identify the conflict explicitly. Do not silently select whichever interpretation is easier to implement.

Existing code is evidence of current implementation, not necessarily evidence of an approved design decision.

## 4. Working methodology

Before modifying code:

- Understand the requested outcome.
- Inspect existing implementations.
- Identify reusable components and utilities.
- Identify relevant constraints and dependencies.
- Distinguish approved requirements from assumptions.
- Define acceptance criteria for substantial changes.

During implementation:

- Prefer focused, coherent changes.
- Preserve unrelated functionality.
- Reuse established abstractions.
- Avoid unnecessary dependencies.
- Avoid duplicated logic.
- Maintain strict TypeScript.
- Keep business logic separate from presentation.
- Handle loading, empty, error and success states.
- Preserve accessibility and responsive behavior.

After implementation:

- Run applicable checks.
- Review affected interfaces.
- Report actual results.
- Document unresolved limitations.

MUST NOT claim that a feature works without verifying it.

MUST NOT claim that tests passed if they were not executed.

MUST NOT hide incomplete functionality behind visually convincing placeholders.

## 5. Brand identity

### 5.1 Name

The canonical brand name is:

**enne**

Always lowercase in brand applications.

The name references the historical transformation of double n into ñ.

Its conceptual foundations are:

- Individuality.
- Encounter.
- Unity.
- Transformation.
- Collective construction.
- Progress.

The brand is culturally rooted without being nationalist or patriotic.

Spanish cultural references must be interpreted through contemporary geometry, abstraction, architecture and computational art.

### 5.2 Creative direction

The visual identity combines:

- Spanish graphic modernism.
- Basque sculptural abstraction.
- Mediterranean mineral light.
- Spanish computational and optical art.
- Modular geometry.
- Negative space.
- Collective composition.

Relevant artistic references include Cruz Novillo, Jorge Oteiza, Eduardo Chillida, Eusebio Sempere, Elena Asins, José María Yturralde and José Luis Alexanco.

These references establish principles, not permission to reproduce existing artworks.

### 5.3 Brand principles

- Monumental to create impact.
- Colectividad to communicate.
- Mineral to interact.

Visual expression should feel deliberate, architectural, contemporary and culturally grounded.

Avoid:

- Generic AI aesthetics.
- Futuristic neon.
- Glowing gradients.
- Glassmorphism.
- Decorative particles.
- Generic neural network illustrations.
- Stock photography.
- Literal national flags.
- Patriotic imagery.
- Unnecessary 3D.
- Artificial material simulation.
- Excessive rounded cards.
- Random decorative geometry.

## 6. Canonical logo

The enne symbol is an architectural lowercase n with a detached horizontal tilde.

The approved master geometry is:

```svg
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 120 125">
  <path
    d="M20 104 V66 A40 40 0 0 1 100 66
       V104 H80 V66 A20 20 0 0 0 40 66
       V104Z"
    fill="currentColor"
  />
  <rect
    x="25"
    y="7"
    width="70"
    height="10"
    fill="currentColor"
  />
</svg>
```

Structural proportions:

- Base unit: 10.
- Outer radius: 4 units.
- Inner radius: 2 units.
- Structural thickness: 2 units.
- Arch width: 8 units.
- Tilde width: 7 units.
- Tilde thickness: 1 unit.
- Vertical separation: 0.9 units.

MUST NOT:

- Redraw the logo using a font.
- Add an ascender or extra stem.
- Change the arch proportions.
- Offset the tilde.
- Stretch the logo.
- Add outlines, shadows or gradients.
- Create alternative logo geometries without approval.

The canonical logo must be maintained as a reusable vector asset and component.

## 7. Wordmark

The enne wordmark is custom geometry, not typeset Manrope.

Both n glyphs must use the same architectural arch as the isotipo, without the tilde.

The two n glyphs must remain visually separate.

They MUST NOT merge into an m-like shape.

The e glyphs must support the n glyphs without competing for attention.

Approved wordmark geometry:

```svg
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 360 110">
  <defs>
    <path
      id="enne-e"
      fill-rule="evenodd"
      d="M80 40 V42 Q80 48 74 48 H18
         C21 64 41 72 58 59 L70 71
         C43 97 0 80 0 40
         A40 40 0 0 1 80 40Z
         M18 32 H62 A23 23 0 0 0 18 32Z"
    />
    <path
      id="enne-n"
      d="M0 80 V40 A40 40 0 0 1 80 40
         V80 H60 V40 A20 20 0 0 0 20 40
         V80Z"
    />
  </defs>

  <g fill="currentColor">
    <use href="#enne-e" x="7" y="15"/>
    <use href="#enne-n" x="95" y="15"/>
    <use href="#enne-n" x="183" y="15"/>
    <use href="#enne-e" x="271" y="15"/>
  </g>
</svg>
```

Approved applications:

- Monochrome Carbón.
- Monochrome Caliza.
- Dual version with the second n in Bermellón.
- Contextual applications using approved palette colors.

All applications must preserve identical geometry.

Optical refinements require explicit approval.

## 8. Design tokens

Design tokens must become the single implementation source for the visual system.

Do not scatter independent visual constants throughout components.

### 8.1 Primitive colors

```text
Caliza      #F5F1E8
Carbón      #181818
Bermellón   #BF282D
Ocre        #D4A43A
Hierro      #85847E
```

Caliza is the primary light surface.

Carbón is the primary dark surface.

Bermellón provides emphasis, participation and expressive contrast.

Ocre is an integral identity color, not a forbidden accent.

Hierro provides secondary neutral information and geometric variation.

Do not introduce arbitrary brand colors.

### 8.2 Mineral surface scale

The proposed supporting mineral scale is:

```text
Luz         #FCFAF6
Caliza      #F5F1E8
Arena       #EBE6DA
Piedra      #DCD5C7
Sombra      #C5BDAE
```

Supporting colors must be validated for their intended semantic roles and accessibility before becoming canonical.

### 8.3 Semantic tokens

Components must consume semantic tokens for:

- Background.
- Elevated surface.
- Secondary surface.
- Primary text.
- Secondary text.
- Muted text.
- Border.
- Interactive border.
- Primary action.
- Secondary action.
- Focus.
- Disabled state.
- Error.
- Warning.
- Success.
- Selection.

Functional status colors must not be confused with expressive brand colors.

Any additional functional colors require documentation and accessibility validation.

### 8.4 Color composition

All approved brand colors may coexist in a composition.

Do not impose arbitrary global color percentages.

Avoid compositions that resemble national flags, particularly contiguous black, red and ochre bands of similar visual weight.

Color must support geometric hierarchy and composition.

### 8.5 Typography

Primary typeface: Manrope.

Use a verified, freely licensed font distribution.

Prefer locally hosted variable font files.

Use a single canonical typography configuration.

The custom wordmark must remain independent from the typeface.

A secondary monospace family may be used for technical information. Verify its license and document its selection.

Preferred hierarchy:

- Monumental display.
- Editorial heading.
- Section heading.
- Introductory text.
- Body.
- Interface label.
- Technical metadata.

Do not use excessively small text to achieve visual minimalism.

Use responsive typography rather than fixed desktop-only sizes.

### 8.6 Spacing

Use a 4px base spacing system.

Preferred spacing values:

```text
4, 8, 12, 16, 20, 24, 32, 40,
48, 64, 80, 96, 128, 160
```

These are implementation guidelines. Additional values must have a documented layout or optical justification.

### 8.7 Radius

- Graphic compositions: 0px.
- Editorial blocks: 0px.
- Standard controls: 2–4px.
- Circular geometry: mathematically defined.

Avoid generic rounded-card layouts and unnecessary pill-shaped controls.

### 8.8 Layout

Canonical editorial grid direction:

```text
Desktop:
  12 columns
  64px outer margin
  24px gutter

Tablet:
  8 columns
  32px outer margin
  16px gutter

Mobile:
  4 columns
  20px outer margin
  12px gutter
```

Adapt fluidly to available space.

Do not force all pages into the same narrow centered container.

Editorial, monumental and functional layouts have different spatial requirements.

## 9. Mineral design system

Mineral is the functional interface language of enne.

It must feel:

- Precise.
- Quiet.
- Architectural.
- Accessible.
- Editorial.
- Contemporary.
- Consistent.

Create reusable components for:

- Buttons.
- Text links.
- Inputs.
- Comboboxes.
- Selects.
- Checkboxes.
- Radio groups.
- Tabs.
- Dialogs.
- Tooltips.
- Accordions.
- Tables.
- Navigation.
- Search.
- Form steps.
- Status indicators.
- Empty states.
- Notifications.
- Loading states.

Every component must define applicable interaction states:

- Default.
- Hover.
- Focus-visible.
- Active.
- Selected.
- Disabled.
- Loading.
- Error.
- Success.

MUST NOT implement new component variants through arbitrary page-specific styling when an existing Mineral component can be extended.

Prefer accessible native semantics or established accessible primitives.

Avoid visually inconsistent third-party component defaults.

### 9.1 Iconography

Distinguish between two icon systems:

**Symbolic icons**

Monumental solid geometric marks representing project categories.

Approved categories:

- Modelos.
- Forma.
- Comunidad.
- Datos.
- Código.
- Investigación.

Reuse their approved master assets.

**Functional icons**

Precise, lighter icons used for navigation and actions.

Preferred stroke weights on a 24-unit grid:

- Compact: 1.5.
- Standard: 2.
- Monumental: 3.5, where appropriate.

Functional icons must remain legible at their actual rendered size.

Do not use monumental category symbols for every interface action.

## 10. Art direction

Geometry is a primary communication medium, not decoration added after layout.

Every composition must establish:

- Hierarchy.
- Rhythm.
- Balance.
- Negative space.
- Scale relationships.
- Intentional color relationships.
- Geometric continuity.

Use exact circles, arcs, straight edges and controlled curves.

Avoid stretched circles, flattened shapes, malformed paths and accidental gaps.

Optical depth must be created through:

- Scale.
- Repetition.
- Superposition.
- Frequency.
- Negative space.
- Line weight.
- Figure-ground relationships.

MUST NOT use 3D extrusion, simulated lighting or perspective rendering as a substitute for these principles.

## 11. Landing page

The landing page is the entrance to the enne identity and community.

It is not a technical specification, brand manual or product dashboard.

### 11.1 Hero

The approved direction is Monumental.

The hero is primarily a graphic composition, with minimal text.

Preserve the established composition:

- Large perforated Carbón square.
- Bermellón circle.
- Smaller diagonal Bermellón/Ocre module.
- Smaller perforated square.
- Caliza negative space.

Do not add more geometric families simply to increase visual complexity.

Do not replace the curated composition with uncontrolled random generation.

The artwork must dominate the first viewport.

Primary copy:

**Inteligencia en común.**

Supporting copy:

**Inteligencia artificial en español.**

The project may be described as a collective initiative in construction.

Navigation and calls to action must remain visually subordinate to the artwork.

### 11.2 Origin

Communicate the transformation:

```text
nn → ñ → enne
```

Use the canonical arch geometry.

The animation must explain union and transformation rather than merely reveal the logo.

Avoid ghost arches, misaligned tildes and unrelated decorative shapes.

### 11.3 Compute

Communicate that the community is gathering heterogeneous computing resources.

Use distinct geometric families to represent hardware categories.

Do not present conceptual hardware graphics as registered or connected devices.

### 11.4 Exploration

Present open technical questions, not a fabricated roadmap.

Potential exploration areas:

- Architecture.
- Data and language.
- Distributed computing.
- Training feasibility.
- Evaluation.
- Licensing and governance.

These are areas of inquiry, not confirmed workstreams or milestones.

### 11.5 Community

Use Colectividad as the primary expressive visual language.

Approved copy direction:

**Nada se construye solo.**

Provide a clear path to joining the community.

Participation must not require hardware ownership.

### 11.6 Closing

Use the canonical wordmark or isotipo at monumental scale.

Approved closing statement:

**La inteligencia se construye en común.**

Do not expose internal design terminology as public marketing copy.

## 12. Motion system

Motion is part of the identity.

It must feel like geometry being constructed, connected or transformed.

Preferred timing tokens:

```text
Microinteraction       180ms
Navigation             250ms
Geometric transform    800ms
Editorial composition 1200ms
Brand signature       2400ms
```

These are reference durations, not mandatory timings for every animation.

### 12.1 Brand signature

The canonical narrative:

```text
0.0s — Individuality
0.6s — Encounter
1.4s — Transformation
2.4s — Expansion
```

Two independent arches approach each other.

One becomes the tilde through a controlled geometric transformation.

The resulting symbol may expand into a collective composition.

The transformation must not be replaced with a simple opacity crossfade.

### 12.2 Environmental motion

The website should feel alive without becoming distracting.

Use subtle motion through:

- Geometric continuity.
- Controlled rotation.
- Progressive assembly.
- Changes in line frequency.
- Carefully coordinated transitions.
- Restrained scroll-driven transformations.

Do not animate every element independently.

Avoid:

- Bounce.
- Elastic movement.
- Random floating objects.
- Particles.
- Glowing effects.
- Constant layout shifts.
- Excessive parallax.
- Scroll hijacking.

Respect `prefers-reduced-motion`.

Provide equivalent static states.

Pause expensive animations when outside the viewport or when the document is hidden.

Ensure animations do not block navigation or interaction.

## 13. Forma

Forma is the computational graphic system of enne.

It is not a random pattern generator.

Its purpose is to produce coherent, reproducible visual identities using a controlled geometric grammar.

Forma contains three conceptual engines:

```text
Forma / Colectividad
Forma / Genoma
Forma / Continuidad
```

Do not claim an engine is complete merely because a visual prototype exists.

### 13.1 Shared geometry library

All engines must reuse canonical geometry definitions.

Each geometry should define:

- Stable identifier.
- Family.
- Vector representation.
- Mathematical proportions.
- Allowed transformations.
- Symmetry properties.
- Negative-space behavior.
- Compatible neighboring geometries.
- Approved parameter ranges.
- Cultural provenance, where applicable.
- Approval status.
- Geometry version.

Use actual negative-space subtraction where appropriate.

Do not simulate transparent cutouts with hardcoded background-colored shapes.

### 13.2 Colectividad

Colectividad produces modular compositions for:

- Community.
- Publications.
- Campaigns.
- Contributions.
- Editorial artwork.
- Compute visualization.

Support:

- Deterministic seeds.
- Multiple densities.
- Multiple formats.
- Approved palette modes.
- Rigid and organic geometry.
- Multiscale composition.
- Controlled geometric variety.
- Art-directed constraints.

Randomness must be subordinate to composition.

The diversity parameter must enforce actual family-count constraints rather than merely influence probability.

Evaluate:

- Geometric continuity.
- Tangency.
- Repetition.
- Rhythm.
- Color distribution.
- Visual balance.
- Scale hierarchy.
- Negative space.
- Excessive repetition.
- Flag-like arrangements.

Reject invalid candidates.

Do not select random modules independently without evaluating the resulting composition.

### 13.3 Genoma

Genoma generates original geometric identities for future model families and versions.

Its principles are:

```text
Cultural geometry → Structural vocabulary
Model characteristics → Geometric personality
Verified version identifier → Controlled variation
```

A model family must retain recognizable structural inheritance.

Version changes may modify approved parameters without destroying family identity.

Do not decorate an existing symbol with arbitrary rings, corner marks or ornamental details.

Generate geometry through controlled structural transformations.

Use verified checkpoint hashes when they become available.

Until then, clearly distinguish demonstration seeds from real model identifiers.

Do not invent model capabilities to justify visual variations.

### 13.4 Continuidad

Continuidad explores optical depth through:

- Concentric arcs.
- Parallel curves.
- Variable line frequency.
- Continuous geometric paths.
- Transitions between lines and solid planes.
- Figure-ground relationships.

Avoid arbitrary waveforms and disconnected decorative curves.

### 13.5 Determinism

Identical canonical inputs must produce identical outputs within the same engine version.

Persist or export:

- Seed.
- Engine version.
- Geometry library version.
- Palette.
- Format.
- Composition parameters.
- Relevant source identifier.

Do not use uncontrolled `Math.random()` for reproducible artwork.

Random candidate exploration may use a seed that is generated once and retained.

## 14. Cultural archive

The cultural archive provides structural references for Forma.

Initial approved directions:

| Region | Reference | Selected interpretation |
|---|---|---|
| País Vasco | Lauburu | Arcos |
| Andalucía | Mudéjar geometry | Tesela |
| Cataluña | Panot | Panot 28 |
| Castilla y León | Esgrafiado | Profundidad |
| Aragón | Mudéjar geometry | Núcleo |
| Canarias | Pintaderas | Inverted triangular negative space |
| Galicia | Trisquel | Negativo Monumental |
| Asturias | Hexapétala | Tesela |
| Comunidad Valenciana | Manises ceramics | Cerámica C |

These directions have been selected conceptually. Their production vector assets may still require optical and mathematical refinement.

Do not treat an approximation as an approved master asset.

Do not automatically generate new cultural symbols and mark them as approved.

New master geometries require:

- Cultural reference research.
- Source documentation.
- Manual geometric exploration.
- Optical refinement.
- Compatibility review.
- Explicit approval.

Avoid literal reproduction of flags, shields or institutional symbols.

Do not claim historical authenticity without evidence.

The archive may eventually expand to all Spanish autonomous communities and autonomous cities.

Expansion is not a current completion requirement.

## 15. Forma Lab

Forma Lab is an interactive workspace for exploring and directing generative artwork.

It should support two complementary modes:

**Generative mode**

Automatic generation within validated constraints.

**Art direction mode**

Manual selection, refinement and control of generated compositions.

Potential capabilities:

- Seed management.
- Palette selection.
- Density.
- Organicity.
- Family diversity.
- Composition format.
- Candidate comparison.
- Geometry library selection.
- Locking selected regions.
- Regenerating unlocked regions.
- SVG export.
- PNG export.
- Reproducible configuration export.

Only expose controls that have a meaningful effect.

Do not display non-functional controls.

Separate engine logic, rendering, configuration, state management and interface components.

Avoid monolithic components containing the entire workspace.

## 16. Compute domain

enne / compute represents community-declared heterogeneous computing resources.

It is currently an inventory concept, not an operational distributed compute network.

### 16.1 Domain model

Maintain explicit separation between:

```text
Participant
  └── Physical systems
        ├── Processors
        ├── Accelerators
        ├── Memory pools
        ├── Storage
        ├── Connectivity
        └── Availability
```

A participant may own multiple physical systems.

A physical system may contain multiple heterogeneous accelerators.

Do not assume all accelerators within a system are identical.

Do not confuse:

- Participant count.
- Physical system count.
- Accelerator count.
- Registered resources.
- Available resources.
- Connected resources.
- Active resources.

Participation interests belong to the participant, not individual hardware records.

### 16.2 Hardware catalog

Hardware identity must use canonical identifiers rather than uncontrolled free-text names.

A catalog entry should support:

- Stable identifier.
- Manufacturer.
- Product family.
- Canonical model name.
- Aliases.
- Device category.
- Relevant hardware specifications.
- Specification source.
- Verification status.
- Catalog version.

Distinguish desktop and laptop GPU variants.

Distinguish products with similar names but different memory configurations.

Use reputable, documented and legally reusable data sources.

Do not invent hardware specifications.

Do not scrape or redistribute proprietary catalogs without checking applicable permissions.

Normalize searches across:

- Case.
- Whitespace.
- Punctuation.
- Common aliases.
- Manufacturer naming variations.
- Unicode normalization.

Store canonical identifiers, not the user's search query.

Allow unlisted hardware through a controlled custom-entry process.

Do not silently convert custom entries into verified catalog records.

### 16.3 Memory semantics

Keep separate:

- Dedicated accelerator VRAM.
- Unified memory.
- System RAM.
- Other explicitly documented memory pools.

Do not count the same physical memory twice.

Do not present aggregate memory as a contiguous usable memory pool.

Do not equate aggregate VRAM with training feasibility.

Do not aggregate theoretical performance figures across incompatible hardware without an explicit, documented methodology.

### 16.4 Hardware visualization

Different hardware families should have distinct geometric representations.

Initial mapping:

```text
Dedicated GPU       Perforated square
Integrated AI system Nested diamond
Apple Silicon       Circular geometry
CPU / other systems Architectural arch
```

This mapping is extensible.

Hardware type determines geometric family.

Verified resource state determines visual state.

Do not use decorative visual differences that falsely imply performance or availability.

Provide accessible textual equivalents for every visualization.

### 16.5 Telemetry

Separate declared inventory from measured telemetry.

Future telemetry may include:

- Last heartbeat.
- Connection state.
- Resource utilization.
- Memory utilization.
- Task status.
- Availability.
- Measured workload throughput.

These values require an actual telemetry source.

Do not simulate live metrics in production.

Do not display disconnected telemetry as zero measured activity.

Use an explicit unavailable or not-connected state.

Do not mark a system online without a valid recent heartbeat.

### 16.6 Compute campaigns

Future campaigns may request specific resources for documented workloads.

A campaign must have verified requirements before displaying:

- Required compute.
- Required memory.
- Supported hardware.
- Expected duration.
- Remaining capacity.
- Progress.

Do not invent compute targets to create engagement.

## 17. Participation and onboarding

Joining enne must be simple.

A participant must be able to contribute without owning hardware.

Possible participation areas include:

- Software engineering.
- Machine learning research.
- Data and linguistics.
- Evaluation.
- Infrastructure.
- Computing resources.
- Design.
- Community organization.

Do not require unrelated hardware information.

### 17.1 Onboarding experience

Prefer progressive disclosure over a long generic form.

Provide clear paths for:

1. Joining the community.
2. Registering the current device.
3. Registering another device.
4. Adding multiple devices.
5. Managing previously registered resources.
6. Participating without hardware.

Keep user-entered information when moving between steps.

Show a review step before submission.

Provide actionable validation errors.

Do not discard entered data after recoverable failures.

### 17.2 Autocomplete

Use accessible searchable comboboxes for fields backed by structured catalogs.

This includes, where applicable:

- Manufacturer.
- GPU.
- CPU.
- SoC.
- Computer model.
- Operating system.
- Accelerator.
- Hardware family.

Support keyboard navigation, selection and screen readers.

Display enough information to distinguish similar products.

Populate verified specifications automatically when possible.

Allow user confirmation and correction.

Do not require users to repeatedly type information already available from a selected catalog entry.

### 17.3 Device detection

Device detection must be optional and user-initiated.

Browser APIs may provide limited information about:

- Operating system.
- Browser platform.
- Logical processor count.
- Approximate device memory.
- Available graphics renderer information.

These signals may be unavailable, reduced, ambiguous or inaccurate.

MUST NOT claim that browser APIs can reliably identify:

- Exact GPU model.
- Exact VRAM.
- Exact CPU model.
- Exact physical RAM.
- Complete hardware configuration.

Treat detected values as suggestions requiring confirmation.

Do not use invasive fingerprinting.

Do not persist raw detection signals unnecessarily.

A future local hardware detection utility may provide more complete information, but must be separately reviewed and explicitly authorized.

### 17.4 Multiple systems

Users must be able to:

- Add another system.
- Edit an existing system.
- Remove a system.
- Add multiple accelerators.
- Represent mixed accelerator configurations.
- Review all declared resources.

Prevent accidental duplicate submissions.

Do not prevent legitimate ownership of multiple identical systems.

### 17.5 Consent

Registering hardware is informational.

It does not:

- Connect a device to a network.
- Authorize remote execution.
- Begin training.
- Consume computing resources.
- Grant access to personal files.

Future resource execution requires separate, explicit consent.

Consent must be validated server-side.

Never coerce arbitrary strings into consent booleans.

## 18. Authentication, persistence and security

Production participant identity must use a secure authentication mechanism.

Discord OAuth is a proposed integration, not an established implementation unless verified in the repository.

Do not treat unsigned identifiers as authenticated sessions.

Production persistence must use durable storage with appropriate migrations and constraints.

PostgreSQL is a proposed direction, not a mandatory existing dependency.

Local JSON storage and in-memory adapters may be used for explicitly identified development environments.

Do not silently fall back to development persistence in production.

MUST:

- Validate all external input server-side.
- Enforce resource ownership.
- Protect authenticated operations.
- Handle persistence failures explicitly.
- Prevent accidental duplicate writes.
- Use appropriate rate limits.
- Protect against relevant CSRF and injection risks.
- Keep secrets server-side.
- Avoid logging sensitive information.
- Document environment variables.
- Use secure session handling.

Do not expose personal hardware records without an appropriate privacy policy and consent.

Public inventory endpoints should expose only necessary, authorized information.

Do not collect public IP addresses, hostnames, serial numbers or other unnecessary device identifiers.

Never implement arbitrary remote command execution as part of hardware registration.

## 19. API design

Maintain clear separation between:

- Public aggregate information.
- Public approved inventory information.
- Authenticated participant resources.
- Administrative catalog management.
- Future agent telemetry.
- Future workload orchestration.

Use consistent API contracts.

Validate request and response schemas.

Use appropriate HTTP status codes.

Return structured, actionable errors.

Use idempotency mechanisms where repeated requests could create duplicate records.

Do not return success when persistence failed.

Do not expose internal stack traces or secrets.

Document breaking API changes.

Do not implement speculative workload execution infrastructure without an approved architecture.

## 20. Language and content

The primary public interface language is Spanish.

Code identifiers and technical documentation may use English.

Public copy should be:

- Concise.
- Natural.
- Precise.
- Accessible.
- Community-oriented.
- Free from exaggerated claims.

Avoid bureaucratic language when a simpler expression is available.

Prefer:

```text
Aporta tu equipo.
Toda capacidad cuenta.
Todo por construir.
Nada se construye solo.
Inteligencia en común.
```

Avoid:

```text
Revolutionary AI.
The future is here.
Unprecedented performance.
Next-generation intelligence.
The world's most powerful model.
```

Do not expose implementation terminology unnecessarily.

Users should not need to understand database adapters, OAuth internals or development architecture to participate.

## 21. Accessibility

Target WCAG 2.2 AA.

Ensure:

- Sufficient contrast.
- Visible keyboard focus.
- Semantic HTML.
- Accessible labels.
- Keyboard-operable navigation.
- Accessible comboboxes.
- Appropriate dialog focus management.
- Reduced-motion support.
- Meaningful error messages.
- Responsive text.
- Appropriate touch target sizes.
- Non-color-dependent status communication.

Decorative SVG artwork should not create unnecessary screen reader noise.

Informative visualizations must provide equivalent textual information.

Do not sacrifice accessibility for visual minimalism.

## 22. Responsive design

Design desktop, tablet and mobile intentionally.

Do not simply shrink desktop compositions.

Preserve geometric proportions.

Recompose artwork when necessary rather than stretching it.

Ensure:

- No unintended horizontal overflow.
- No clipped controls.
- No overlapping text.
- No inaccessible navigation.
- No excessively narrow content columns.
- No unusable dense tables.
- No obstructive sticky headers.

Verify actual rendered interfaces at multiple viewport sizes.

## 23. Performance

Prefer SVG and Canvas 2D for computational artwork.

Do not introduce Three.js or WebGL for decorative 3D.

Use browser graphics APIs for hardware detection only when justified and privacy-conscious.

Avoid unnecessary client-side JavaScript.

Use server rendering where appropriate.

Keep static artwork static unless motion has a clear purpose.

Lazy-load expensive interactive tools.

Avoid excessive SVG DOM complexity.

Use memoization and workers where profiling demonstrates a benefit.

Do not regenerate deterministic artwork unnecessarily on every render.

## 24. Testing and quality gates

Maintain tests appropriate to the repository architecture.

Recommended coverage:

### Unit tests

- Hardware normalization.
- Catalog matching.
- Memory calculations.
- Input validation.
- Consent validation.
- Ownership rules.
- Seeded generation.
- Geometry transformations.
- Composition constraints.

### Integration tests

- Authentication.
- Resource registration.
- Resource editing.
- Resource deletion.
- Persistence.
- API validation.
- Duplicate submission prevention.
- Public aggregate calculations.

### End-to-end tests

- Community participation.
- Hardware search.
- Multiple systems.
- Mixed accelerator configurations.
- Form validation.
- Resource management.
- Keyboard navigation.
- Mobile layouts.

### Visual regression

- Canonical logo.
- Wordmark.
- Mineral components.
- Hero composition.
- Cultural master geometries.
- Seeded artwork.
- Responsive layouts.
- Motion states.

### Accessibility tests

Use automated checks alongside manual keyboard and usability reviews.

Implemented tooling (verify current versions and commands in `docs/quality/quality-gate.md`):

- Vitest 3.2.4 unit tests (`npm test`, `npm run test:geometry`).
- Playwright 1.56.1 visual regression (`npm run test:visual`, Docker wrapper `npm run test:visual:docker`) with versioned baselines under `tests/visual/snapshots/` and a pinned container image shared with CI.
- `@axe-core/playwright` 4.14.1 accessibility baseline (`npm run test:a11y`, `npm run test:a11y:docker`) with reviewed pre-existing violations documented in `docs/design-system/accessibility.md`.
- GitHub Actions workflow `.github/workflows/quality-gate.yml` for pull requests and `main`; no automatic deployments.

Inspect existing tooling before introducing replacements. Storybook or an equivalent component catalog is not installed; do not assume it exists.

### Baseline protection

- Do not automatically regenerate approved visual snapshots to make failures pass.
- Playwright runs with `updateSnapshots: 'none'` unless `APPROVE_SNAPSHOT_UPDATE=1` is explicitly set; CI never updates baselines.
- Follow the approval workflow in `docs/quality/visual-regression.md` and commit reviewed snapshots with the corresponding change.
- Keep temporary diffs, failure captures and reports under ignored paths; approved baselines are versioned.

Not all recommended coverage categories above are fully implemented yet; do not claim coverage that the suites and `docs/product/current-state.md` do not support.

## 25. Design system enforcement

Design tokens and canonical assets must be enforced through automated checks as capabilities exist.

Implemented enforcement (see `docs/quality/quality-gate.md`):

- Prevent unauthorized hardcoded brand colors/new literals (`npm run colors:check`).
- Prevent generated CSS token drift and duplicated token definitions (`npm run tokens:check`, `tests/unit/tokens.test.ts`).
- Protect canonical SVG/geometry paths and registry integrity (`npm run test:geometry`).
- Validate deterministic Forma generation and coverage constraints covered by current unit tests.
- Detect visual regressions in the pinned environment (`npm run test:visual:docker`, CI).
- Detect accessibility regressions against the reviewed axe baseline and keyboard/focus checks (`npm run test:a11y:docker`, CI).

Still pending or partial: full geometry bounds/unintended-change coverage beyond canonical asset/registry tests, broad deterministic/diversity constraint coverage, Storybook or equivalent component catalog, complete migration of hardcoded component literals to semantic tokens, and full WCAG manual verification.

A component catalog is not a substitute for reviewing real application pages.

Do not maintain disconnected visual specifications that diverge from production components.

## 26. Documentation and architectural decisions

Document substantial technical and product decisions.

Use architectural decision records where appropriate.

Each decision should identify:

- Context.
- Problem.
- Considered alternatives.
- Selected approach.
- Rationale.
- Consequences.
- Status.
- Supporting evidence.

Suggested statuses:

```text
Proposed
Accepted
Implemented
Verified
Superseded
Rejected
```

Do not mark a proposal as accepted without authorization.

Do not mark an implementation as verified without evidence.

When a decision changes, preserve its history.

Update documentation when implementation changes invalidate existing information.

## 27. Repository hygiene

Before introducing dependencies, verify their purpose and compatibility.

Maintain a package manager lockfile.

Remove unused dependencies when their removal is verified to be safe.

Avoid unrelated framework migrations.

Keep development-only tooling separate from production behavior.

Do not commit:

- Secrets.
- Personal data.
- Local inventory records.
- Temporary exports.
- Debug logs.
- Generated caches.
- Unnecessary build artifacts.

Preserve existing contributor work.

Do not perform destructive Git operations without explicit authorization.

Do not push, deploy or publish changes unless requested.

## 28. Decision boundaries

Agents may independently decide:

- Internal implementation details consistent with accepted architecture.
- Reuse of existing utilities.
- Bug fixes.
- Accessibility corrections.
- Performance improvements.
- Test coverage improvements.
- Documentation corrections supported by evidence.

Agents must request approval before changing:

- Brand identity.
- Logo geometry.
- Wordmark geometry.
- Primary typography.
- Canonical palette.
- Cultural master geometries.
- Fundamental product direction.
- Model architecture.
- Training strategy.
- Licensing.
- Governance.
- Public commitments.
- Privacy-sensitive data collection.
- Remote execution architecture.

When a requirement is ambiguous, prefer a reversible implementation that preserves existing approved decisions.

If the ambiguity materially affects architecture, identity, security or user privacy, ask before proceeding.

## 29. Definition of done

A task is complete only when applicable requirements are satisfied.

Before declaring completion, verify:

- The requested functionality exists.
- It is integrated into the actual application.
- It does not rely on undisclosed mocks.
- It handles relevant edge cases.
- It preserves the brand.
- It reuses canonical tokens and components.
- It is accessible.
- It works across relevant viewport sizes.
- It handles failures correctly.
- Applicable tests have been executed.
- Relevant documentation has been updated.

If any requirement remains incomplete, report it explicitly.

## 30. Final response format

After completing a task, provide a concise report containing:

1. What changed.
2. Relevant files.
3. Decisions or assumptions made.
4. Verification performed.
5. Remaining limitations.
6. Required follow-up, if any.

Do not provide generic claims such as:

- Everything is production-ready.
- All issues are resolved.
- Fully optimized.
- Completely secure.

Use specific, verifiable statements.

## 31. Fundamental rule

enne must evolve through deliberate construction, not uncontrolled accumulation.

Every new feature, component, geometry and architectural decision must contribute to a coherent whole.

When uncertain, preserve the established identity, communicate uncertainty and avoid inventing information.

**La inteligencia se construye en común.**

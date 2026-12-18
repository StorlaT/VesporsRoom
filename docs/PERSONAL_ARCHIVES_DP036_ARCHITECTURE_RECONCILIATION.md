# Personal Archives DP-03.6.0 Shared Section Architecture and Design Reconciliation

**Status:** Architecture and design reconciliation complete; product-owner architecture review pending.  
**Repository:** `StorlaT/VesporsRoom`  
**Baseline checkpoint:** `b6be7391cc25856131cccc419a2c9d0c92b322e5`  
**Certified source fingerprint:** `5463a1fe65312552eb8204326b489ebed7cade84fb0272dabc1029aaaa644cc5`

## 1. Executive summary

DP-03.6.0 establishes the implementation boundaries for the seven optional Personal File sections without implementing or styling them.

The existing architecture already provides the retrieval, validation, navigation, shell, reconstruction and data-status foundations needed for future section renderers. It does not provide individual optional-section renderers or reusable record collection components. The only completed optional-content presentation is the provisional DP-03.4 section preview and the dedicated Personal Dossier renderer from DP-03.5.

The recommended first implementation increment is DP-03.6.1 Personal History. It has the clearest existing schema/runtime support and can establish the small shared patterns for narratives, partial dates, chronological events and optional image references. No Personal History implementation is authorized or performed by this reconciliation.

## 2. Verified repository baseline

- Local `HEAD`, `origin/main` and GitHub `main` align at `b6be7391cc25856131cccc419a2c9d0c92b322e5`.
- No changes are staged.
- The post-deployment DP-03.5 updates in `PERSONAL_ARCHIVES_DP035_CERTIFICATION_PREPARATION.md`, `ROADMAP.md` and `PERSONAL_ARCHIVES_IMPLEMENTATION_STATUS.md` remain local and uncommitted.
- Protected working-tree changes remain unchanged: the Vespor portrait modification, Aura artwork, diagnostics, historical candidates and generated evidence.
- Production `data/characters.json` remains `{ "schemaVersion": 1, "characters": [] }`.
- No campaign character record or synthetic record is published.
- DP-03.6.1 and optional-section runtime implementation have not begun.

The latest certified DP-03.5 baseline remains 136 unit passes, 400 Playwright passes, 224 configured skips and zero failures across six browser projects. Hosted CI and GitHub Pages verification succeeded for the baseline checkpoint.

## 3. Existing architecture and component inventory

| Area | Existing implementation | Ownership and boundary |
|---|---|---|
| Physical Datapad | Approved housing, shared shell and hardware controls in `js/datapad.js` and `css/datapad.css` | Preserve housing geometry and hardware lifecycle. |
| Application shell | `DatapadApp` in `js/datapad-app.js` | Owns destination rendering, shared header/footer, reconstruction integration and shell lifecycle. |
| Personal Archives controller | `PersonalArchivesController` in `js/personal-archives.js` | Owns directory/file location, character and section state, directory context and request invalidation. |
| Character Directory renderer | `createCharacterDirectory()`/directory methods in `js/datapad-app.js` | Index-only published-row rendering and identity fallback. |
| Personal File controller | Same controller and `DatapadApp.createPersonalFile()` | Retrieves one referenced record, coordinates navigation and renders the selected section host. |
| Character Data Repository | Fetch methods on `PersonalArchivesController`; no separate repository class | Loading and stale-request boundaries are currently controller-owned. |
| Character schema | `schemas/personal-archives-file.schema.json` and `schemas/personal-archives-directory.schema.json` | Machine-readable directory and file structure. |
| Runtime validator | `js/personal-archives-validator.js` | Structural, status, record and cross-reference validation. |
| Personal Dossier renderer | `createPersonalDossier()` in `js/personal-dossier-renderer.js` | Character-independent read-only DOM presentation; does not retrieve or own state. |
| Section availability/navigation | `PERSONAL_ARCHIVES_SECTIONS`, controller `selectSection()` and `DatapadApp.createPersonalFile()` | Fixed order plus data-driven enabled flags. |
| Reconstruction | `DigitalReconstructionEngine` in `js/digital-reconstruction.js` | Shared presentation readiness and reduced-motion behavior. |
| Shared timing | `js/presentation-timing.js` | Journey/Journey Lite timing profiles. |
| Shared scrollbar | Datapad CSS tokens and native pseudo-element rules in `css/datapad.css` | Reuse for directory, navigation and content scroll regions. |
| Structured lists | `.datapad-structured-list` in `css/datapad.css` | Reusable 4 px square marker, 12 px hanging indentation and cyan marker token. |
| Data status | `Dossier` status formatters and `SECTION_STATUS_LABELS` in `js/datapad-app.js` | Field/status and provisional section status presentation; not yet a centralized shared presenter. |
| Image fallback | Dossier portrait, identity header, directory mark and nameplate implementations in `js/datapad-app.js`/`personal-dossier-renderer.js` | Local image-failure replacement or removal; no shared artwork resolver. |
| Accessibility/focus | Semantic controls, `aria-current`, labelled section content, scroll-region focus and return-focus logic | Existing shell and Personal File behaviors can be reused. |

### Existing reuse recommendations

- **Reuse unchanged:** Datapad shell, hardware controls, controller state, fixed section order, reconstruction lifecycle, shared scrollbar, dossier status vocabulary and dossier structured-list class.
- **Extend existing component:** `DatapadApp.createPersonalFile()` may delegate section content to small section renderer modules after first demonstrating the integration need.
- **Extract demonstrated shared functionality:** status notices, section heading/content shells, fallback artwork helpers and date/field formatting should be extracted only when at least two future sections require them.
- **Introduce when first required:** record collections, narrative blocks, technical specification groups and media grids should first be implemented for their first justified section.
- **Keep section-specific:** domain-specific field labels and record shapes remain in each section renderer.
- **Defer:** a universal configurable section renderer, relationship graph, inventory UI, note editor and full photograph viewer integration until separately authorized.

## 4. Character schema and validator compatibility

### Verified support

The Personal File schema and runtime validator support:

- Schema version `1`.
- Mandatory `personal-dossier` and optional section enablement.
- Status envelopes for field-level values.
- Status collections for optional-section content.
- Personal History narrative and event objects.
- Basic structured records for competencies, augmentations and equipment.
- Connections and cross-record references.
- Personal Notes.
- Photographs.
- `withheld`, `none`, `not-applicable`, `unknown`, `missing`, incomplete and available states.
- Asset paths, partial dates, height, identity and cross-directory record integrity.

### Genuine compatibility gaps

1. **Personal History contract finalization.** The former machine-schema/legacy mismatch is resolved. `sectionContent.personal-history` now uses only the `narrative`/`events` object; top-level legacy status collections are rejected.
2. **Incomplete machine detail for record sections.** The JSON Schema models competencies, augmentations, equipment, connections, notes and photographs only as generic status collections with arrays. Detailed documented fields are not schema properties and are primarily only partially validated by runtime code.
3. **Competency specializations, proficiency/rating and system ratings are undocumented by runtime validation.** Runtime checks require ID, name, category and description, but does not validate `specializations`, `proficiency`, `rating`, or icon behavior consistently beyond the optional icon path.
4. **Augmentation/equipment detail gaps.** Runtime validation does not cover all documented fields, including augmentation body location, manufacturers/models, capabilities, condition and technical specifications, or equipment manufacturers/models/descriptions/technical specifications comprehensively.
5. **Personal History event validation is partial.** Runtime validates event IDs, titles, string-array descriptions, partial dates and photograph paths, but does not validate a narrative-plus-events status contradiction or collection-level `available/incomplete` semantics coherently.
6. **Personal Notes details are partial.** Runtime validates ID and narrative; title, date, author and category are present in the documented model but are not all centrally required/validated.
7. **Photograph details are partial.** Runtime validates ID, photograph/thumbnail and alt; caption, date, location, description and `scrapbookReference` lack equivalent structural validation.
8. **Connections detail is partial.** Runtime validates ID, name, relationship and description plus published references; organization, Identity Mark and portrait are not fully validated. Standalone connections remain supported.
9. **Confirmed absence must remain explicit.** The runtime correctly rejects status collections with forbidden values, but an enabled section without content is interpreted by the preview/status helper as missing rather than confirmed absence. That distinction should remain explicit and must not infer `none` from an empty array.
10. **Cross-character reference navigation is not implemented.** Runtime validates references only. `DatapadApp` has no connection click/navigation action, and the controller has no standalone connection destination behavior.

No schema or validator change is made by DP-03.6.0. Each genuine gap is a separate implementation/decision candidate, not a runtime defect to be remediated automatically.

## 5. Optional-section design reconciliation

### 5.1 Personal History

**Experience:** readable narrative plus a chronological event list.

- Reuse a narrative block for the `narrative` status envelope.
- Reuse record collections for chronological events.
- Display event title, partial/full date and description; optional event photographs use existing image fallback patterns.
- Coexistence rule: narrative establishes context; events provide notable milestones. A timeline/chronology is permissible as text and ordered structure, but not as a mandatory graphical timeline.
- Desktop: two-column narrative and event references may be used only when it improves reading order; mobile: one column.
- Schema decision required: reconcile the machine JSON Schema Personal History shape with the runtime object and document status semantics.
- Earliest implementation: DP-03.6.1.

### 5.2 Competencies

- Use one categorized record collection: name, category, description and optional specializations.
- Optional proficiency/rating and icon remain data fields, not mechanics or visual progress.
- Preserve narrative capability descriptions separately from tabletop/system metadata.
- System-specific ratings belong to typed `systemExtensions` or an approved optional rating object, not generic competency styling.
- No progress bars, advancement ladders or invented proficiency levels.
- Earliest implementation: DP-03.6.2, after schema/runtime field contracts are approved.

### 5.3 Augmentations

- Use categorized record cards or structured records, not a body diagram.
- Fields: name, category, body location, description, capabilities, manufacturer, model, condition, photograph and technical specifications.
- Confirmed absence is `{ status: "none" }`; missing/unknown/withheld remain distinct.
- Preserve optional photographs and technical specifications without inventing values or anatomy.
- Earliest implementation: DP-03.6.3.

### 5.4 Equipment

- Use a reference-information collection rather than a live inventory.
- Fields: name, category, manufacturer, model, description, quantity, condition, photograph and technical specifications.
- Quantity is count metadata only; do not add editing, encumbrance, ammunition, combat or transaction behavior.
- Earliest implementation: DP-03.6.4.

### 5.5 Connections

- Use a record collection for name, relationship, organization, description and optional mark/portrait.
- Standalone connections do not require a Personal File.
- A `personalFileReference` may link to a published character and must update character/section state through the existing controller.
- Preserve no relationship graph or social-network treatment.
- Navigate to the referenced dossier only after an approved navigation contract is specified; no published/unpublished target ambiguity is allowed.
- Earliest implementation: DP-03.6.5.

### 5.6 Personal Notes

- Use a chronological/subjective narrative collection with optional title, date, author and category.
- Subjective text must be visually/semantically distinguishable from authoritative Personal File identity and history.
- No editing, accounts, synchronization or browser-local note creation.
- Earliest implementation: DP-03.6.6.

### 5.7 Photographs

- Use a responsive image collection with thumbnails, meaningful alternatives, caption, date, location and description.
- A full-size image may reuse an existing photograph-dialog lifecycle only if it is explicitly subordinate to the Datapad/ObjectViewer ownership model.
- `scrapbookReference` is navigation metadata, not proof that the Scrapbook viewer is reusable automatically.
- Do not modify Scrapbook behavior or duplicate original assets.
- Earliest implementation: DP-03.6.7.

## 6. Proposed shared presentation architecture

| Candidate | Responsibility | Existing implementation | Required sections | Proposed input | Recommendation | Earliest phase |
|---|---|---|---|---|---|---|
| Section heading shell | Section title, active content region and reading order | `h4` and `.personal-archives__section-content` | All optional sections | Localized title, section ID, content node | Reuse unchanged/extend wrapper | DP-03.6.1 |
| Narrative block | Safe paragraph rendering and incomplete/missing status | Dossier summary/renderer helpers | History, notes, competencies, augmentations, equipment | Validated status envelope and text paragraphs | Extract after first two uses | DP-03.6.1 |
| Structured field group | Label/value pairs and status text | Dossier `dl/dt/dd` pattern | Dossier, augmentations, equipment, connections | Validated field entries | Extract demonstrated shared functionality | DP-03.6.3 or 3.6.4 |
| Record collection | Bounded list of independent records | Provisional preview only; no existing renderer | History events, competencies, augmentations, equipment, connections, notes, photographs | Status collection plus validated record array | Introduce when first required | DP-03.6.1 |
| Categorized collection | Collection grouped by category | No existing production component | Competencies, augmentations, equipment | Group label and ordered records | Introduce only if a fixture demonstrates it | DP-03.6.2 |
| Structured list | Semantic list with hanging markers | `.datapad-structured-list` | Any approved list data | List items and optional status | Reuse unchanged; not for prose | DP-03.6.2 |
| Date presentation | Full/partial date text | Dossier partial-date formatter | History, notes, photographs | Approved partial-date object | Extract shared formatter | DP-03.6.1 |
| Optional media | Contained image, thumbnail and fallback | Dossier portrait and Identity Mark fallback | History, augmentations, equipment, connections, photographs | Asset path, alt text, loading policy | Extract a small image/fallback helper | DP-03.6.7 |
| Data status notice | Explicit generated status text | Dossier/status helpers | All sections and collections | Status and context | Extract shared presenter | DP-03.6.1 |
| Empty state | Collection-level or section-level absence | Directory NO RECORDS FOUND | Collections | Validated collection status | Reuse status contract, context-specific wording | DP-03.6.1 |
| Technical specifications | Labelled key/value technical metadata | No existing renderer | Augmentations, equipment | Approved typed object | Keep section-specific initially | DP-03.6.3 or 3.6.4 |
| Accessible record link | Navigate an owned reference | No existing connection renderer | Connections | Target ID, label and availability | Introduce under controller contract | DP-03.6.5 |

No universal configuration renderer is recommended. A shared component should be a small, composable DOM helper with explicit input and output contracts.

## 7. Renderer integration contract

### Proposed ownership

- **Navigation state:** `PersonalArchivesController`.
- **Character retrieval:** `PersonalArchivesController` selects and validates only the referenced record.
- **Schema validation:** `validatePersonalFile()` and selected-record integrity remain authoritative.
- **Presentation readiness:** `DatapadApp` and `DigitalReconstructionEngine`.
- **Section renderer:** A dedicated module is responsible only for validated section content and DOM creation.
- **Shell/navigation:** `DatapadApp` owns the shell, identity header, section controls and Back/Home lifecycle.

### Proposed input

Each section renderer should receive, at minimum:

```text
recordId
sectionContent
sectionStatus/availability
validated artwork references
display context (desktop/portrait/landscape compatibility)
```

The renderer must not receive directory fetching functions or hardware controls.

### Proposed output

A section renderer should return a DOM `HTMLElement` or a fragment and should not mutate controller state.

### Lifecycle

1. The controller validates and retrieves the record.
2. The app selects the enabled section.
3. The app resolves presentation readiness.
4. The app calls the dedicated renderer with validated section content.
5. The renderer creates text/semantic DOM only.
6. Media failure handling remains local and accessible.
7. Section changes replace the selected content only; they do not refetch or restart reconstruction.

### Explicit integration gaps

- No section renderer registry exists; a small approved dispatch function may be justified only after multiple renderer implementations demonstrate the need.
- No separate Character Data Repository class exists.
- No dedicated machine-readable section data contracts exist beyond generic status collections.
- Personal History machine-schema reconciliation is unresolved.
- Connection reference navigation has no implemented action contract.
- Photograph media ownership remains unresolved and should not be coupled to Scrapbook.

## 8. Data-status consistency

| Status | Presentation |
|---|---|
| `available` | Render actual data; collections require a usable array. |
| `incomplete` | Render partial data and `DATA INCOMPLETE`/context-equivalent notice. |
| `missing` | Render `INFORMATION MISSING`, `NO RECORD FOUND` or `NO RECORDS FOUND` according to field/record/collection context. |
| `unknown` | Render `UNKNOWN`. |
| `withheld` | Render `WITHHELD`/`UNDISCLOSED` without value or hidden property. |
| `none` | Render `NONE` only for explicit confirmed absence. |
| `not-applicable` | Render `NOT APPLICABLE`. |

Technical retrieval/validation failure remains separate and must not be presented as missing character information.

- Field-level status uses status envelopes.
- Record-level status applies to each authored subsection record.
- Collection-level status uses an explicit status collection.
- Section-level availability is controlled separately by `sections[sectionId].enabled`.
- An empty array does not imply confirmed absence.
- Disabled sections must not contain content.
- `missing`, `unknown`, `withheld`, `none` and `not-applicable` collection values must not contain `value`.

## 9. Responsive and accessibility architecture

All optional sections must preserve:

- Desktop: primary optimized wide layout, restrained hierarchy and independent content scrolling.
- Mobile portrait: primary optimized mobile layout, one-column information flow and native section selector.
- Mobile landscape: functional access, scrolling and navigation without desktop-equivalent density.
- Long narratives and unbroken values: wrapping, no unintended horizontal overflow.
- Images: contained sizing with meaningful fallback; no fixed dossier portrait dimensions assumed.
- 200% text scaling and enlarged-text layout.
- Character/section/orientation state preservation.
- Semantic headings, lists and field structures.
- Keyboard navigation and visible focus.
- Accessible scroll regions and controls.
- Meaningful image alternatives.
- Forced-colour compatibility.
- `prefers-reduced-motion`.
- No rotate prompt, orientation restriction or software Home control.

No existing hardware geometry or Personal Dossier styling is changed by this reconciliation.

## 10. Synthetic review data strategy

The existing Mara Kestrel fixture should remain development-only and is not campaign canon. It can be extended per future increment only through separately authorized implementation.

Each section increment should cover, as applicable:

- Populated records.
- Minimal valid records.
- Long narrative and unbroken text.
- Multiple records.
- Full and partial dates.
- Missing and broken media.
- Confirmed absence.
- Missing, unknown, withheld and not-applicable states.
- Standalone connections without published Personal File references.
- Connections to published synthetic records.
- Technical specifications.
- No new character artwork.

Synthetic fixtures and review tooling remain outside production data and the Pages allowlist.

## 11. Verification strategy

Use the smallest test scope that proves the changed behavior:

- **Unit:** status/date/field-format helpers and validator compatibility.
- **Schema:** machine JSON Schema and runtime validator agreement.
- **Functional:** section selection, navigation state and stale-operation preservation.
- **Responsive:** desktop, portrait and mobile-landscape containment.
- **Accessibility:** semantic structure, focus, scroll regions and Axe coverage.
- **Media:** missing/broken images and image alternatives.
- **Visual capture:** explicit candidate generation only, not standard regression.
- **Complete regression:** required for integration changes, shared CSS/DOM helpers or changes to the controller shell. Targeted suites are sufficient for an isolated section renderer with unchanged shared behavior.

Standard `npm test` must continue to exclude `tests/visual/candidates.spec.js`. CI and browser projects must remain unchanged.

## 12. Incremental implementation sequence

1. DP-03.6.0 — complete shared architecture reconciliation.
2. DP-03.6.1 — Personal History.
3. DP-03.6.2 — Competencies.
4. DP-03.6.3 — Augmentations.
5. DP-03.6.4 — Equipment.
6. DP-03.6.5 — Connections.
7. DP-03.6.6 — Personal Notes.
8. DP-03.6.7 — Photographs.
9. DP-03.6.8 — consolidated certification.

Each renderer requires a separate authorization. This reconciliation authorizes none of DP-03.6.1 through DP-03.6.8.

## 13. Architecture decisions requiring product-owner approval

1. Approve the reconciled Personal History machine-schema shape and whether narrative/events share collection status semantics.
2. Approve the detailed field contracts for competencies, augmentations, equipment, connections, notes and photographs.
3. Approve whether proficiency/rating is text and typed metadata only, with no mechanics.
4. Approve connection navigation behavior for published records and the standalone-connection fallback.
5. Approve whether photograph enlargement uses a dedicated Personal Archives dialog subordinate to ObjectViewer, rather than reusing Scrapbook internals.
6. Approve extraction timing for shared narrative, date, field, status and image helpers.
7. Approve the exact Personal History presentation pattern for text narrative versus chronological events.
8. Approve no graphical timeline, relationship graph or equipment-inventory behavior.

## 14. Identified risks and dependencies

- Machine-schema/runtime divergence can allow invalid optional content if a record bypasses runtime validation.
- Runtime validation is section-specific and partial; it is not machine-JSON-Schema complete for all documented fields.
- Cross-character connections can validate but cannot currently navigate.
- Photograph reference handling could duplicate or improperly couple Scrapbook ownership.
- Shared abstractions can become speculative if extracted before at least two demonstrated section requirements justify them.
- New artwork or campaign lore would require separate campaign-owner authorization.

## 15. Production isolation and protected changes

- Production character data remains empty.
- Mara Kestrel, Ember Test and all review fixtures remain development-only.
- Synthetic fixtures, candidate captures, review servers and diagnostics remain outside Pages.
- The production allowlist remains `index.html assets css data js`.
- No portrait/artwork, housing, Scrapbook, schema, validator, Datapad CSS or CI/CD change is made here.
- Historical evidence and existing working-tree changes are preserved.
- DP-03.5 outstanding product-owner criteria remain pending.
- The populated-Dossier physical-device deferral to DP-03.7 and consolidated acceptance in DP-03.9 remain unchanged.
- `CWN-KI-001` remains open — accepted non-blocking risk.

## 16. Recommended DP-03.6.1 scope

DP-03.6.1 should, after separate authorization, implement only Personal History:

- A character-independent narrative renderer.
- A chronological event collection.
- Shared partial-date presentation.
- Optional event photograph references with fallbacks.
- Narrative plus event coexistence without a graphical timeline.
- Existing status semantics for narrative and events.
- Unit, functional, responsive, accessibility and explicit visual-capture coverage.
- Reconciliation of the Personal History machine JSON Schema with runtime data shape.

This scope does not authorize the remaining optional sections or speculative shared-runtime components.

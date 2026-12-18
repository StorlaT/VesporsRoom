# Personal Archives Architecture

## Repository finding
The existing datapad is owned by `DatapadShell` and `DatapadApp`. `ObjectViewer` owns shared viewer selection and lifecycle. Personal Archives must integrate as a datapad destination and must not create a second physical shell or viewer owner.

## Authoritative data layout
Use individual character files with a centralized index:

```text
data/
├── characters.json
└── characters/
    ├── vespor.json
    └── aura.json
```

The existing `data/characters.json` currently contains an empty `characters` array and is therefore compatible with migration into the centralized directory index, but it must not be repurposed silently. DP-03.1 must establish the exact compatibility behavior.

## Directory index contract
Each index entry contains:
- `id`
- `displayName`
- `identityMark`
- `personalFile`
- `published`
- `displayOrder`

Optional directory-only artwork may reference an already-approved neutral or character mark. The complete record is not loaded for directory rendering.

## Individual Personal File contract
Each record contains:
- `schemaVersion`
- `id`
- `displayName`
- `artwork`
- `identity`
- `profileSummary`
- `sections`
- `sectionContent`

The directory display name and record display name are both authoritative fields but must validate equal. The Personal File path and published record reference must be consistent.

## Schema versioning
Use a semantic integer or explicitly documented string schema version. The first Personal Archives schema should be `1`. Unsupported versions are technical errors, not missing character information.

Validation will cover:
- required metadata and Personal Dossier
- unique character IDs
- unique/ordered directory entries
- supported subsection IDs
- exact relative subsection order
- status/value combinations
- section enablement/absence contradictions
- personal-file and directory identity consistency
- broken local and cross-character references
- artwork path safety and supported formats

## Component responsibilities
- **Physical datapad:** approved housing, screen and hardware target.
- **DatapadShell:** physical shell and hardware control lifecycle.
- **DatapadApp:** one datapad application destination and state owner.
- **Personal Archives Controller:** directory/file navigation and loading coordination.
- **Character Directory Renderer:** index-only directory rendering.
- **Personal File Controller:** character and subsection navigation.
- **Identity Header:** persistent character identity presentation.
- **Subsection Navigation:** desktop/landscape sidebar or portrait dropdown.
- **Section Renderers:** generic renderers for the eight approved subsections.
- **Character Data Repository:** index/file loading and validation boundaries.
- **Artwork resolver:** fallback selection and accessible image metadata.
- **Status presenter:** generated status labels and restrained visual treatment.

These responsibilities must remain small modules or clearly separated functions, not broad abstraction frameworks.

## Application state
The authoritative datapad state includes:
- `destination: "personal-archives"` or the established destination model
- `selectedCharacterId`
- `selectedSectionId`
- `navigationHistory`
- loading/error state

Desktop, landscape and portrait use the same state. Responsive CSS only changes navigation and layout, not state ownership.

Deterministic navigation behavior:
- Hardware activation activates or returns home under the existing approved lifecycle.
- Opening Personal Archives shows the Character Directory.
- Selecting a character opens Personal Dossier.
- Subsection selection does not reset character identity.
- Return to directory clears the selected Personal File context but does not reset the datapad.
- Following a published connection opens the referenced character and Personal Dossier or preserves an explicitly selected destination only if approved by implementation requirements.
- Closing resets datapad to standby. Reopening begins standby.

## Loading lifecycle
- Load the directory index once per application lifecycle or cache it in the repository.
- Load an individual Personal File on demand.
- Cancel or guard obsolete requests when character or directory context changes.
- Reuse `ObjectViewer.openRequestId`/active-owner concepts where appropriate; do not introduce a second viewer owner.
- Resize and orientation changes never start a character or file fetch solely as presentation behavior.
- Genuine fetch, schema and reference errors remain visible only for the active context.

## Information status representation
Statuses are field-level or collection-level. A value should exist only when status permits a value.

Examples:
- available: `{ "status": "available", "value": 27 }`
- incomplete: `{ "status": "incomplete", "value": "partial text" }`
- missing: `{ "status": "missing" }`
- unknown: `{ "status": "unknown" }`
- withheld: `{ "status": "withheld" }`
- none: `{ "status": "none" }`
- not-applicable: `{ "status": "not-applicable" }`

Validating rules:
- Available requires a valid value.
- Incomplete may contain a partial value.
- Missing, unknown, withheld, none and not-applicable do not require character text values and withheld must not include the undisclosed value.
- Confirmed absence must be explicit and cannot be inferred from an empty collection.

## Artwork repository
- Identity Marks: `assets/datapad/characters/<id>/emblem.webp`
- Portraits: `assets/datapad/characters/<id>/portrait.webp`
- Nameplates: `assets/datapad/characters/<id>/nameplate.webp`

These paths are recommended implementation conventions, not existing schema contracts. Vespor currently has all three assets. No Aura Personal Archives artwork is currently established.

## DP-03.3 Character Directory
- `PersonalArchivesController` owns directory loading, validation, published filtering, display ordering, stale-request protection and character selection intent.
- `getPublishedCharacters` is the only DP-03.3 publication/order transformation. It preserves displayOrder and resolves any equivalent-order tie by identifier deterministically.
- `DatapadApp` renders the directory through the existing Personal Archives destination, shared header/footer, persistent System Activity and Digital Reconstruction lifecycle.
- Directory rows are semantic complete-row buttons. They do not retrieve a Personal File or navigate away from the directory in DP-03.3.
- Selecting a row records selection intent without re-rendering the unchanged directory, preserving keyboard focus and the content scroll position.
- Identity Mark image failures are replaced locally with a neutral archive mark; missing and broken marks retain the same 48px/36px layout footprint.
- Directory content remains independently scrollable. CSS changes only layout and interaction presentation.

The scrapbook photograph viewer is a reusable implementation pattern but not necessarily the same DOM implementation. Reuse requires integration through the existing datapad ownership and modal lifecycle. A dedicated Personal Archives photograph view should not create a competing global viewer unless its lifecycle is explicitly subordinate to `ObjectViewer`.

## Privacy
No Personal Archives record or hidden property may contain intentionally withheld values. Public data is not private by implementation. Publication controls directory visibility only.

## DP-03.4 Personal File navigation
- `PersonalArchivesController` remains the single navigation-state owner. It validates the published index entry before fetching the referenced individual file, sets `personal-dossier` as the default section, validates the record, and retains directory scroll/focus context for Back.
- Directory loading remains index-only. Selecting a published character retrieves only that character's record and reuses `validatePersonalFile()` plus selected-record integrity validation; the application does not substitute index metadata for invalid record identity.
- `DatapadApp` renders the Personal File inside the existing Datapad shell. The shared header, persistent System Activity element, footer Back control, hardware Home lifecycle and Digital Reconstruction Engine remain shared.
- The identity header uses validated record data and the existing Identity Mark fallback. A broken image is replaced locally; optional nameplate artwork remains optional.
- One selected-section content host is populated by the section preview contract. DP-03.4 renders only status and a clearly marked temporary navigation preview; the full Personal Dossier and optional section renderers belong to DP-03.5/DP-03.6.
- Desktop and landscape render enabled sections in an independently scrollable sidebar. Portrait exposes the same ordered enabled sections through a labelled native selector. Both controls update the same controller-owned section state.
- On responsive representation changes, the last focused section and control type are retained so focus can move to the corresponding visible control without refetching the record. Portrait System Activity geometry is measured against the shared header and re-synchronized when its dimensions change, including enlarged text.
- Portrait Personal File content can scroll vertically when text enlargement makes the identity and section host exceed the available screen safe area; section content remains independently scrollable.
- Missing, unknown, withheld, confirmed-none, not-applicable and incomplete states remain distinct. A withheld status may be named but its undisclosed value is never rendered.
- `visual-candidates/dp034-personal-file/` and `ci-artifacts/serve-dp034-review.cjs` are development-only. The review server serves a bounded runtime/gallery allowlist and synthetic Personal Archives responses; it does not change production data or the Pages allowlist.

## DP-03.5 Personal Dossier renderer
- `js/personal-dossier-renderer.js` is a dedicated read-only presentation module. It consumes a validated Personal File and produces dossier DOM without fetching records or owning navigation.
- Dossier fields use the existing `identity` status envelopes. Supported fields are name, aliases, age, partial date of birth, pronouns, structured height, heritage, occupation, specializations, affiliations, residence and profile summary.
- `DatapadApp` remains responsible for Personal File identity framing, section selection and shell lifecycle. It delegates only Personal Dossier content rendering to the dedicated module.
- Portrait and status presentation remain deterministic. A portrait uses a stable square region and `object-fit: contain`; missing or broken portraits use the neutral in-app fallback.
- Long text, Unicode and profile paragraphs use text nodes and wrap-anywhere presentation. Arbitrary character data is never rendered as HTML.
- Desktop and wide layouts place portrait and structured fields beside one another. Portrait layouts stack the portrait above structured fields and retain the native section selector.
- Optional sections remain provisional until DP-03.6. No reconstruction, scan, blur or ambient interference is added in DP-03.5.
- `npm run visual:capture` generates isolated runtime evidence. `npm run review:dp035` provides a development-only synthetic review server on port 4176.

## DP-03.5-R1 shared scrollbar and visual refinement
- Datapad scrollable regions inherit shared native scrollbar tokens: track `#02070d`, thumb `#4f91a1`, hover `#69bfd0`, active `#00e5ff`, and 0.5rem compact width.
- Firefox uses `scrollbar-width` and `scrollbar-color`; Chromium, Edge and WebKit use native pseudo-elements.
- Forced-colour mode uses `CanvasText` and `Canvas`.
- Character Directory, Personal File navigation, dossier content and existing Datapad panels inherit the treatment without JavaScript widgets or global browser styling.
- DP-03.5-R1 adds a realistic fictional review fixture only. It does not reuse or relabel Vespor/Aura or scrapbook artwork as a character portrait.
- Existing portrait dimensions and dossier typography remain unchanged pending product-owner review.

## DP-03.5-R2 information readability
- Desktop dossier portrait presentation uses a preferred responsive 12rem square target, with narrow/200% text reflow and no fixed mobile enlargement.
- Dossier field and summary presentation uses dedicated reusable CSS tokens for 0.75rem labels, 0.875rem values, 0.75rem summary titles and 0.875rem summary body text.
- Unitless 1.35, 1.45, 1.35 and 1.55 line heights remain unchanged.
- Specializations and affiliations are ordered semantic lists styled by the reusable `.datapad-structured-list` class. Its solid square marker uses the shared Datapad marker token, a 4px square, 12px text indentation and hanging wrapping; list item spacing and dossier typography remain unchanged. Aliases remain compact comma-separated text.
- New dossier collections use text nodes and natural wrapping only; no withheld values or HTML injection are introduced.

## Project-wide portrait-first responsive policy

The approved portrait-first mobile experience policy is documented in [PROJECT_RESPONSIVE_EXPERIENCE_POLICY.md](./PROJECT_RESPONSIVE_EXPERIENCE_POLICY.md).

- Desktop and tablet landscape are the primary/optimized wide presentations.
- Mobile portrait is the primary optimized mobile presentation.
- Mobile landscape remains functionally compatible through native scrolling and the existing shared Datapad shell; it does not require desktop-equivalent density or a dedicated landscape interface.
- Character and section state, navigation state and reconstruction behavior remain preserved across orientation changes.
- Existing hardware geometry and application shell remain unchanged.
- Adaptive fullscreen presentation is deferred and has not been authorized for implementation.

## DP-03.6.1 approved Personal History and Media Viewer presentation

The product owner approved the final Personal History and Datapad Media Viewer visual presentation on 2026-12-18. These approved standards apply to Personal History and this viewer integration; they are not default dimensions or presentation requirements for unrelated future section media.

- Present the biographical narrative before structured Historical Records.
- Preserve authored event-array order; do not sort or infer chronology.
- Use the approved complete and partial date formats without inventing omitted components.
- Preserve existing typography and subtle record separation.
- Bound desktop historical thumbnails by 160 × 120 CSS pixels and mobile portrait thumbnails by 120 × 100 CSS pixels.
- Preserve source-image aspect ratios and show a visible, accessible enlargement indicator.
- Use the reusable Datapad Media Viewer within the full usable Datapad screen, over a near-black background, with centred contain-style image scaling and an upper-right close control.
- Preserve Datapad housing and conceal the underlying application interface while the viewer is open.
- Restore the underlying Personal History scroll position and initiating keyboard focus when the viewer closes.

Future integrations may choose presentation appropriate to their section requirements. Reuse of the viewer does not impose these historical thumbnail bounds or typography on unrelated media.

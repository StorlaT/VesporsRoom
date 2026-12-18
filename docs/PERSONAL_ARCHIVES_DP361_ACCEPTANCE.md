# Personal Archives DP-03.6.1 Acceptance Register

## Status

- Engineering acceptance: 50/50 criteria passed.
- Product-owner visual acceptance: 3/3 visual criteria accepted on 2026-12-18.
- Product-owner mobile-landscape functional and physical-device acceptance: pending.
- No optional section other than Personal History is implemented.

## Architecture and data

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-001 | Personal History uses the existing Personal Archives shell. | PASS | `DatapadApp.createPersonalFile()` hosts the renderer. |
| DP361-AC-002 | The renderer is character-independent. | PASS | No Mara/Kestrel or character-ID-specific DOM logic exists. |
| DP361-AC-003 | The renderer consumes only validated section data. | PASS | It receives the validated record and reads `sectionContent.personal-history`. |
| DP361-AC-004 | The renderer performs no retrieval or navigation. | PASS | No fetch or controller mutation exists in the renderer. |
| DP361-AC-005 | Legacy Personal History compatibility is not reintroduced. | PASS | No top-level status-collection support exists. |
| DP361-AC-006 | Schema version remains 1. | PASS | No schema-version change or migration was made. |

## Presentation

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-007 | Biography appears before Historical Records. | PASS | Renderer appends biography first. |
| DP361-AC-008 | Historical records remain in authored array order. | PASS | The renderer iterates `events.value` without sorting or mutation. |
| DP361-AC-009 | Narrative paragraph breaks are preserved. | PASS | Each narrative string becomes a separate `<p>`. |
| DP361-AC-010 | Narrative is rendered as continuous readable text. | PASS | Semantic paragraphs use the approved 0.875rem/1.55 style. |
| DP361-AC-011 | Historical records use distinguishable semantic list items. | PASS | `<ol role="list">` and `li.personal-history__event` are used. |
| DP361-AC-012 | Subtle record separators are present. | PASS | Datapad border separators use existing panel tones. |
| DP361-AC-013 | No graphical timeline is introduced. | PASS | No timeline connectors or graphical chronology exist. |
| DP361-AC-014 | No expansion controls or hidden record content are introduced. | PASS | Records render expanded by default. |

## Date and chronology

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-015 | Complete YMD dates format correctly. | PASS | `17 March 2048` formatter test. |
| DP361-AC-016 | Year/month dates format correctly. | PASS | `March 2048` formatter test. |
| DP361-AC-017 | Year-only dates format correctly. | PASS | `2048` formatter test. |
| DP361-AC-018 | Month/day dates format correctly. | PASS | `17 March` formatter test. |
| DP361-AC-019 | Month-only dates format correctly. | PASS | `March` formatter test. |
| DP361-AC-020 | Unknown dates use `UNKNOWN` rather than invented components. | PASS | Renderer fallback and validator status semantics. |
| DP361-AC-021 | Source event arrays are not mutated or reordered. | PASS | Renderer iterates without sorting or assignment. |

## Media

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-022 | Event photographs are inline in associated records. | PASS | `<figure>` follows event text. |
| DP361-AC-023 | Source image aspect ratio is preserved. | PASS | CSS uses `height: auto` and `object-fit: contain`. |
| DP361-AC-024 | Images remain contained within available width. | PASS | `max-width: 100%`. |
| DP361-AC-025 | Alternative text is meaningful. | PASS | Event title provides the image alternative text. |
| DP361-AC-026 | Broken media has an explicit accessible fallback. | PASS | Image is hidden and `PHOTOGRAPH UNAVAILABLE` is shown. |
| DP361-AC-027 | Photograph enlargement control is provided only through R1. | PASS | DP-03.6.1-R1 adds semantic thumbnail controls and the Datapad Media Viewer. |

## Status and safety

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-028 | Available narrative renders as paragraphs. | PASS | Safe text rendering. |
| DP361-AC-029 | Incomplete status is explicit. | PASS | `DATA INCOMPLETE` notice is added. |
| DP361-AC-030 | Missing status is explicit. | PASS | `NO RECORDS FOUND` is rendered. |
| DP361-AC-031 | Withheld/unknown/none/not-applicable statuses remain explicit. | PASS | Shared status label mapping. |
| DP361-AC-032 | Arbitrary HTML is not interpreted. | PASS | All supplied text uses `textContent`. |
| DP361-AC-033 | Withheld values are not exposed. | PASS | Status envelope values are excluded. |

## Responsive and lifecycle

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-034 | Desktop presentation remains contained. | PASS | Desktop Chromium functional coverage. |
| DP361-AC-035 | Mobile portrait presentation remains contained. | PASS | Mobile Chromium containment test. |
| DP361-AC-036 | Mobile landscape remains functionally compatible. | PASS | Mobile Chromium landscape containment test. |
| DP361-AC-037 | 200% text scaling remains contained. | PASS | Chromium functional/visual coverage. |
| DP361-AC-038 | Character and section state are preserved. | PASS | Existing controller and responsive navigation tests remain applicable. |
| DP361-AC-039 | No reconstruction restart or record re-fetch is introduced. | PASS | Renderer dispatch only changes selected-section content. |
| DP361-AC-040 | Dossier and existing navigation remain preserved. | PASS | DP-03.4/DP-03.5 Chromium functional tests pass. |

## Accessibility and verification

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-041 | Semantic heading hierarchy is used. | PASS | Section and biography/record headings are semantic. |
| DP361-AC-042 | Paragraph and record reading order is logical. | PASS | DOM order is biography, records, authored events. |
| DP361-AC-043 | Accessible date text is present. | PASS | `<time>` elements include display text and optional `datetime`. |
| DP361-AC-044 | Axe detects no violations in representative Chromium views. | PASS | Desktop and mobile DP0361-A11Y checks pass. |
| DP361-AC-045 | Complete regression passes. | PASS | 152 unit, 411 Playwright, 255 skips, zero failures after R1. |

## Production and scope

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP361-AC-046 | Mara remains development-only. | PASS | Synthetic fixture and review server only. |
| DP361-AC-047 | Production character data remains empty. | PASS | `data/characters.json` unchanged. |
| DP361-AC-048 | No unrelated optional renderer is implemented. | PASS | Only Personal History is added. |
| DP361-AC-049 | Protected Dossier, housing and Scrapbook behavior remains unchanged. | PASS | No related runtime or artwork change was made. |
| DP361-AC-050 | Visual evidence is isolated and historically preserved. | PASS | Ten DP0361 captures and existing candidates remain separate. |

## Product-owner experience acceptance

| ID | Criterion | Status |
|---|---|---|
| DP361-PO-001 | Desktop Personal History visual presentation approved. | PASS — Product-owner visual approval, 2026-12-18 |
| DP361-PO-002 | Mobile portrait Personal History presentation approved. | PASS — Product-owner visual approval, 2026-12-18 |
| DP361-PO-003 | Mobile landscape functional compatibility approved. | PENDING — Visual approval does not establish functional acceptance |
| DP361-PO-004 | Historical records, dates and inline media approved. | PASS — Product-owner visual approval, 2026-12-18 |
| DP361-PO-005 | Physical-device Personal History experience approved. | PENDING — Physical-device validation remains outstanding |

## DP-03.6.1-R1 engineering reconciliation

| ID | Criterion | Status |
|---|---|---|
| DP361-R1-AC-001 | Desktop thumbnail bounds are 160 × 120 maximum. | PASS |
| DP361-R1-AC-002 | Mobile portrait thumbnail bounds are 120 × 100 maximum. | PASS |
| DP361-R1-AC-003 | Thumbnail aspect ratios are preserved. | PASS |
| DP361-R1-AC-004 | Enlargement indicator is visible and accessible. | PASS |
| DP361-R1-AC-005 | Reusable Datapad Media Viewer exists. | PASS |
| DP361-R1-AC-006 | Viewer uses the usable Datapad screen and preserves housing. | PASS |
| DP361-R1-AC-007 | Close restores exact scroll and initiating focus. | PASS |
| DP361-R1-AC-008 | Escape closes only the viewer. | PASS |
| DP361-R1-AC-009 | Hardware Home closes viewer and navigates Home. | PASS |
| DP361-R1-AC-010 | Datapad dismissal clears viewer state. | PASS |
| DP361-R1-AC-011 | Orientation preserves viewer state. | PASS |
| DP361-R1-AC-012 | Broken media remains accessible. | PASS |
| DP361-R1-AC-013 | Viewer remains independent of Scrapbook. | PASS |
| DP361-R1-AC-014 | Other section integrations remain deferred. | PASS |

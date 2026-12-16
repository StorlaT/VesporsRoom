# Personal Archives DP-03.5 Acceptance Register

## Status

- Engineering acceptance: 55/60.
- Product-owner visual and physical-device acceptance: 0/5, pending explicit owner confirmation.
- The implementation is complete for engineering review. Synthetic review data is development-only.

## Architecture and data

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP035-AC-001 | Existing character schema remains authoritative. | PASS | Personal dossier consumes `identity` status envelopes and the existing Personal File schema. |
| DP035-AC-002 | Dossier renderer consumes validated character data. | PASS | [Personal dossier renderer](./js/personal-dossier-renderer.js) receives validated `PersonalFile` records from the existing Datapad app. |
| DP035-AC-003 | Renderer is reusable across characters. | PASS | No character-ID-specific dossier fields or logic. |
| DP035-AC-004 | No character-specific rendering logic exists. | PASS | All dossier values derive from record fields. |
| DP035-AC-005 | Existing repository responsibilities are preserved. | PASS | Repository, controller and reconstruction ownership remain unchanged. |
| DP035-AC-006 | Existing navigation ownership is preserved. | PASS | Personal Archives controller owns character and section state. |
| DP035-AC-007 | All approved dossier fields are supported. | PASS | Name, aliases, age, date, pronouns, height, heritage, occupation, specializations, affiliations, residence, profile summary and portrait. |
| DP035-AC-008 | Multiple-value fields render correctly. | PASS | Aliases, specializations and affiliations use comma-separated text rendering. |
| DP035-AC-009 | Partial dates render without invented components. | PASS | Partial-date formatter preserves supplied year/month/day components. |
| DP035-AC-010 | Structured measurements render correctly. | PASS | Centimeters render as a stable measurement string. |

## Content and presentation

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP035-AC-011 | Character identity header remains unchanged. | PASS | Existing mark, name, occupation and nameplate header remains intact. |
| DP035-AC-012 | Portrait presentation preserves proportions. | PASS | Square stable region uses `object-fit: contain`. |
| DP035-AC-013 | Missing portrait fallback works. | PASS | Development records without portrait use neutral fallback. |
| DP035-AC-014 | Broken portrait fallback works. | PASS | Image error replaces the portrait with neutral fallback. |
| DP035-AC-015 | Available data displays correctly. | PASS | Status formatter renders supplied values. |
| DP035-AC-016 | Incomplete data displays correctly. | PASS | `DATA INCOMPLETE` accompanies partial values. |
| DP035-AC-017 | Missing data displays correctly. | PASS | Missing fields render `INFORMATION MISSING`. |
| DP035-AC-018 | Unknown data displays correctly. | PASS | Unknown fields render `UNKNOWN`. |
| DP035-AC-019 | Withheld data is not exposed. | PASS | Withheld envelopes contain no value and render `WITHHELD`. |
| DP035-AC-020 | Confirmed absence displays correctly. | PASS | `none` renders `NONE`. |
| DP035-AC-021 | Not-applicable information displays correctly. | PASS | `not-applicable` renders `NOT APPLICABLE`. |
| DP035-AC-022 | Profile summary preserves supplied content. | PASS | Supplied paragraphs are rendered with textContent. |
| DP035-AC-023 | Character content is rendered safely. | PASS | No HTML injection; all supplied text uses text nodes. |
| DP035-AC-024 | Long and Unicode values render correctly. | PASS | Wrap-anywhere styles and Unicode fixture coverage. |

## Responsive behaviour and navigation

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP035-AC-025 | Desktop dossier layout remains contained. | PASS | Focused desktop Playwright coverage passed. |
| DP035-AC-026 | Mobile portrait layout remains contained. | PASS | Portrait field stacking and overflow assertions passed. |
| DP035-AC-027 | Mobile landscape layout remains contained. | PASS | Existing landscape/section coverage passed. |
| DP035-AC-028 | Independent content scrolling works. | PASS | Existing independent-scroll coverage and dossier scroll region remain. |
| DP035-AC-029 | Dossier supports 200% text scaling. | PASS | Capture and existing 200% tests execute; no horizontal overflow assertion failures. |
| DP035-AC-030 | No unintended horizontal overflow occurs. | PASS | Functional viewport assertions passed. |
| DP035-AC-031 | Personal Dossier remains default section. | PASS | Existing controller behavior unchanged. |
| DP035-AC-032 | Returning to Personal Dossier preserves character identity. | PASS | Existing section/character state coverage passed. |
| DP035-AC-033 | Selecting another character replaces dossier content. | PASS | Existing character-switch coverage passed. |
| DP035-AC-034 | Back navigation remains correct. | PASS | Existing Back coverage passed. |
| DP035-AC-035 | Hardware Home remains correct. | PASS | Existing Home/lifecycle coverage passed. |
| DP035-AC-036 | Datapad close behaviour remains correct. | PASS | Existing close coverage passed. |
| DP035-AC-037 | Orientation preserves character selection. | PASS | Existing responsive state coverage passed. |
| DP035-AC-038 | Orientation preserves section selection. | PASS | Existing responsive state coverage passed. |
| DP035-AC-039 | Stale data cannot overwrite active character. | PASS | Existing stale-request coverage passed. |
| DP035-AC-040 | Existing optional-section navigation remains intact. | PASS | Temporary optional-section preview remains for every enabled section. |

## Accessibility, regression and preservation

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP035-AC-041 | Structured information is semantically accessible. | PASS | Dossier uses `dl/dt/dd`, profile section and portrait figure. |
| DP035-AC-042 | Portrait alternative text is appropriate. | PASS | Character portrait alt and fallback role/label. |
| DP035-AC-043 | Data status does not rely on colour alone. | PASS | Every status has explicit text. |
| DP035-AC-044 | Keyboard navigation and focus remain correct. | PASS | Section content is keyboard-focusable and Axe suite passed. |
| DP035-AC-045 | Existing reduced-motion behavior remains intact. | PASS | No reconstruction or transition changes. |
| DP035-AC-046 | Existing reconstruction timing remains unchanged. | PASS | No reconstruction timing changes. |
| DP035-AC-047 | Production Character Directory remains empty. | PASS | `data/characters.json` unchanged and empty. |
| DP035-AC-048 | Synthetic fixtures remain development-only. | PASS | Fixtures and review server remain outside the production allowlist. |
| DP035-AC-049 | Historical visual evidence remains unchanged. | PASS | Standard suite and capture left tracked candidates unchanged. |
| DP035-AC-050 | Standard regression remains non-destructive. | PASS | Candidate spec excluded from `npm test`. |
| DP035-AC-051 | Existing regression coverage is preserved. | PASS | Final suite 397 passes, 209 skips, zero failures. |
| DP035-AC-052 | New dossier regression coverage passes. | PASS | Unit, focused functional and accessibility coverage passed. |
| DP035-AC-053 | Runtime visual review gallery is available. | PASS | `visual:capture` plus `review:dp035` development tooling. |
| DP035-AC-054 | Source manifest and fingerprint are verified. | PASS | [DP-03.5 source manifest](./DP035_LOCAL_SOURCE_MANIFEST.txt): 36 entries, fingerprint `5f64f8fcf5f33620ed188d6ac2c71743cb13290b7af14edd92ee6c3eb7f0fbfc`. |
| DP035-AC-055 | Architecture and requirements documentation are updated. | PASS | Architecture, requirements, roadmap, status and test strategy updated. |

## Product-owner acceptance

| ID | Criterion | Status |
|---|---|---|
| DP035-AC-056 | Desktop dossier visual presentation approved. | PENDING |
| DP035-AC-057 | Mobile portrait visual presentation approved. | PENDING |
| DP035-AC-058 | Mobile landscape visual presentation approved. | PENDING |
| DP035-AC-059 | Portrait and data-status presentation approved. | PENDING |
| DP035-AC-060 | Physical-device interaction and responsive behaviour approved. | PENDING |

### Mobile landscape interpretation

The product-owner approved portrait-first policy clarifies that DP035-AC-058 means functional mobile-landscape compatibility, not desktop-equivalent visual density or composition. The approval does not retroactively mark DP035-AC-058 or the physical-device criterion passed. Existing functional and accessibility assertions remain applicable and the criteria remain pending until explicit confirmation.

### Accepted populated-Dossier physical-device validation deferral — 2026-12-15

The product owner accepts deferring physical-device validation of a populated Personal Dossier until DP-03.7 Vespor integration, with consolidated experience validation during DP-03.9. The deployed Datapad shell and intentionally empty Character Directory may be physically reviewed after deployment. This scheduling decision does not pass `DP035-AC-060`; that criterion remains pending until the applicable physical-device acceptance is explicitly confirmed. No synthetic character record is to be published for device testing.

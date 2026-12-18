# Personal Archives DP-03.6.0.1 Character Data Contract Reconciliation

**Status:** Reconciliation complete; ready for Personal History implementation review.  
**Repository:** `StorlaT/VesporsRoom`  
**Branch:** `main`  
**Baseline checkpoint:** `b6be7391cc25856131cccc419a2c9d0c92b322e5`  
**Certified DP-03.5 fingerprint:** `5463a1fe65312552eb8204326b489ebed7cade84fb0272dabc1029aaaa644cc5`

## 1. Executive summary

DP-03.6.0.1 reconciles the Personal Archives data contract without implementing any optional-section renderer.

The original Personal History discrepancy was confirmed: the machine-readable JSON Schema expected a generic status collection with an array, while runtime validation and the authoritative schema documentation supported a narrative/events object. The R1 finalization removes the legacy Personal History representation. The sole authoritative representation is the narrative/events object.

The reconciliation also adds machine-schema detail for all optional sections, extends runtime validation for their documented fields, adds Ajv as a development-only JSON Schema 2020-12 test tool and adds machine-schema/runtime parity tests. Schema version remains `1`.

No character record, artwork, Dossier presentation, Datapad shell, Scrapbook behavior or CI/CD infrastructure changed.

## 2. Repository baseline

- Local `HEAD`, `origin/main` and GitHub `main` align at `b6be7391cc25856131cccc419a2c9d0c92b322e5`.
- No staged changes exist.
- Protected working-tree changes remain preserved.
- Production `data/characters.json` remains empty.
- Mara Kestrel remains synthetic and non-canonical.
- DP-03.6.1 has not begun.

## 3. Original contract discrepancies

### Personal History

| Representation | Before reconciliation |
|---|---|
| Machine JSON Schema | `sectionContent.personal-history` referenced `statusCollection`, whose array value shape was authoritative. |
| Runtime validator | Accepted a legacy top-level status collection and the narrative/events object before R1. |
| Documentation | Described `narrative` and `events` objects with partial-date event records. |
| Existing fixtures | Authoritative fixtures use narrative/events objects; the only demonstrated legacy dependency was a mutation test. |

Resolution:

- Schema version remains `1`.
- New and documented Personal History records use `{ narrative, events }`.
- Legacy top-level status collections are rejected.
- Runtime validation validates only narrative/events status envelopes and event collections.
- Partial dates support only complete, year/month, year-only, month/day and month-only combinations.

This is a breaking correction for the obsolete legacy Personal History representation, but schema version remains `1` because no published record or authoritative fixture depended on that representation.

### Optional sections

Before reconciliation, the machine schema generically represented competencies, augmentations, equipment, connections, personal notes and photographs only as status collections with arrays. Detailed record properties were documented and partially runtime-validated but were not fully machine-schema validated.

The reconciliation adds machine-schema record definitions for the documented fields and runtime validation for the fields that were previously incomplete.

## 4. Complete section compatibility matrix

| Section | Field path | Approved requirement | Runtime | Machine schema | Resolution |
|---|---|---|---|---|---|
| Personal Dossier | `identity.*`, `artwork.*`, `profileSummary` | Existing certified fields/status envelopes | Existing validation preserved | Existing detail preserved | No change |
| Personal History | `sectionContent.personal-history.narrative` | Narrative paragraph status envelope | Status, narrative array and value rules | New narrative envelope | Reconciled |
| Personal History | `sectionContent.personal-history.events` | Chronological event status collection | IDs, titles, descriptions, dates and photographs | New event collection | Reconciled |
| Personal History | Event `date` | Full or partial date | Optional year/month/day, valid ranges and day/month combination | Shared partial-date object | Corrected |
| Competencies | `name/category/description` | Required record identity text | Required text validation | Required properties | Reconciled |
| Competencies | `specializations` | Optional specialization list | String-array validation | Optional string array | Reconciled |
| Competencies | `proficiency/rating/icon` | Optional text/rating/icon metadata | Text, object and asset validation | Optional text/object/artwork properties | Reconciled |
| Augmentations | Name/category/body location/description | Reference fields | Required/optional text validation | Required/optional properties | Reconciled |
| Augmentations | capabilities/manufacturer/model/condition/photograph/specifications | Optional technical details | String arrays, text, artwork and object validation | Matching optional properties | Reconciled |
| Augmentations | status `none` | Confirmed absence | Collection status with no value | Collection status forbids value | Preserved |
| Equipment | Name/category/description | Required reference fields | Required text validation | Required properties | Reconciled |
| Equipment | manufacturer/model/photograph/quantity/condition/specifications | Optional reference metadata | Text, asset, quantity and object validation | Matching optional properties | Reconciled |
| Equipment | status | Available/incomplete/missing/unknown/withheld/none/not-applicable | Status collection rules | Status collection rules | Preserved |
| Connections | name/relationship/description | Required standalone or linked record fields | Required text validation | Required properties | Reconciled |
| Connections | organization/identityMark/portrait | Optional organizational and image metadata | Optional text/artwork validation | Matching optional properties | Reconciled |
| Connections | personalFileReference | Optional published-character identifier | Identifier plus cross-record published-target validation | Identifier shape | Navigation remains unimplemented |
| Personal Notes | id/narrative | Required note identity and narrative | Required validation | Required properties | Reconciled |
| Personal Notes | title/date/author/category | Optional note metadata | Text and partial-date validation | Matching optional properties | Reconciled |
| Photographs | id/photograph/alt | Required image identity and accessibility | Required identifier/asset/text | Required properties | Reconciled |
| Photographs | thumbnail/caption/date/location/description/scrapbookReference | Optional image metadata | Asset, text and date validation | Matching optional properties | Reconciled |

Structural differences remain explicit: JSON Schema enforces data shape and status/required-value structure; runtime validation enforces stable diagnostics, domain ranges and cross-record references. Cross-character publication integrity remains runtime-only.

## 5. Data-status contract

All seven statuses remain unchanged:

- `available`
- `incomplete`
- `missing`
- `unknown`
- `withheld`
- `none`
- `not-applicable`

Rules preserved:

- `available` collection requires an array value.
- `incomplete` collection requires an array value and may contain partial records.
- Missing, unknown, withheld, none and not-applicable collections prohibit values.
- Empty arrays do not infer confirmed absence.
- Confirmed absence requires explicit `{ "status": "none" }`.
- Withheld values are prohibited.
- Technical retrieval and validation failures remain separate from missing character information.

## 6. Shared data structures

The reconciliation adds and reuses:

- Shared partial-date representation.
- Shared status envelope and collection semantics.
- Shared artwork-reference path rules.
- Narrative string arrays.
- Technical-specification JSON objects.
- Published-character identifier references.

No universal record or universal renderer was introduced.

## 7. Schema version and compatibility

- Existing schema version remains `1`.
- Machine-schema changes add detail but do not change valid existing record identities.
- Narrative/events data remains valid in the runtime and machine schema.
- Legacy Personal History top-level status collections are rejected.
- Only the five approved partial-date combinations are accepted.
- No record migration or record publication was performed.

## 8. Development tooling

Ajv `8.20.0` was added as a development-only dependency to execute draft 2020-12 Personal File JSON Schema validation in unit tests.

It is not imported by production JavaScript and does not change the production dependency footprint.

## 9. Fixtures and tests

No fixture data was published or rewritten. Existing fixtures remain valid and now receive machine-schema/runtime parity coverage.

Added unit coverage verifies:

- Fully populated machine-schema/runtime compatibility.
- Minimal and partially populated compatibility.
- Personal History authoritative rejection/acceptance coverage.
- Invalid narrative/events data.
- All five approved partial-date combinations and unsupported combinations.
- Known-year and unknown-year leap/calendar validation.
- Omitted date-component preservation.
- Detailed competency, augmentation, equipment, connection, note and photograph structures.
- Invalid optional-field types and image paths.
- Forbidden collection values under withheld/missing statuses.

## 10. Complete regression

The complete certified command `npm test` passed:

- Unit: 150 passes.
- Playwright: 400 passes.
- Configured skips: 224.
- Failures: zero.
- Six browser projects preserved.

The unit count increased from 136 to 150: eight DP-03.6.0.1 parity tests and six DP-03.6.0.1-R1 contract tests were added. The Playwright total and configured skips remain unchanged. Standard regression still excludes the visual candidate generator.

## 11. Architecture preservation

Verified unchanged:

- Physical Datapad geometry.
- Shared application shell.
- Personal Archives navigation.
- Personal Dossier presentation.
- Reconstruction and timing.
- Scrollbar and structured-list styles.
- Portrait-first mobile policy.
- Scrapbook functionality.
- CI/CD configuration.
- Optional-section renderers remain unimplemented.

## 12. Production isolation

- Production `data/characters.json` is unchanged and empty.
- Synthetic fixtures remain development-only.
- Ajv is development-only.
- No character record or synthetic record is published.
- No new artwork was created.
- Pages allowlist remains unchanged.

## 13. Source manifest

The reconciliation manifest is `PERSONAL_ARCHIVES_DP03601_SOURCE_MANIFEST.txt`.

The manifest hashes reconciled implementation and documentation source files. The report and acceptance register are separate deliverables and are excluded from the self-referencing manifest.

The previous reconciliation manifest fingerprint `1d439d8dbea7de3c7a9b79d0731331722d935145e810f493a5282193027164be` remains preserved as historical evidence.

The DP-03.6.0.1-R1 source manifest is `PERSONAL_ARCHIVES_DP03601_R1_SOURCE_MANIFEST.txt`.

The R1 manifest fingerprint is `d1b485a0a07250bd54050e26f28ca0a75e4c569caefbe16c9f2e2eaeef380758`.

## 14. Remaining product decisions

No unresolved data-contract blocker prevents reconciliation completion.

Future implementation decisions remain:

- Personal History presentation pattern.
- Optional-section detailed field presentation.
- Proficiency/rating visual semantics.
- Connection navigation behavior.
- Photograph viewer/`scrapbookReference` integration.

These are implementation decisions, not unresolved character data contract blockers.

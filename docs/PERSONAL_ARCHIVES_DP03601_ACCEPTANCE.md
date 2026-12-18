# Personal Archives DP-03.6.0.1 Acceptance Register

## Status

- DP-03.6.0.1: 41 accepted criteria; 0 pending.
- DP-03.6.0.1-R1 finalization: 10 accepted criteria; 0 pending.
- Combined data-contract reconciliation: 51 accepted criteria; 0 pending.

No optional-section renderer, character record or renderer implementation is authorized by this register.

## Baseline and scope

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-001 | Local and remote `main` align with the latest certified checkpoint. | PASS | `b6be7391cc25856131cccc419a2c9d0c92b322e5`. |
| DP03601-AC-002 | Existing protected working-tree changes are preserved. | PASS | Portrait, Aura artwork, diagnostics, candidates and evidence are unchanged. |
| DP03601-AC-003 | No character record or synthetic record is published. | PASS | Production character directory remains empty. |
| DP03601-AC-004 | No commit, push or deployment is performed. | PASS | Repository remains on the DP-03.5 checkpoint. |

## Contract discrepancies

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-005 | The Personal History machine/runtime discrepancy is identified. | PASS | Machine schema previously expected a status collection; runtime/documentation supported narrative/events. |
| DP03601-AC-006 | Personal History narrative/events remain supported. | PASS | Runtime and machine-schema tests pass for object form. |
| DP03601-AC-007 | Legacy Personal History status collection support is removed. | PASS | Machine schema and runtime reject top-level `{ status }` Personal History data. |
| DP03601-AC-008 | No existing record is silently migrated or invalidated. | PASS | Schema version remains `1`; authoritative fixtures remain valid and no published record depends on legacy data. |

## Section contracts

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-009 | Personal Dossier contract remains unchanged. | PASS | Existing identity/status/schema behavior is preserved and regression passed. |
| DP03601-AC-010 | Personal History event titles, descriptions and dates are defined. | PASS | Machine schema and runtime validation cover event records and partial dates. |
| DP03601-AC-011 | Competency names, categories and descriptions are defined. | PASS | Detailed machine/runtime record validation passes. |
| DP03601-AC-012 | Competency optional proficiency/rating/icon fields are reconciled. | PASS | Optional text, object, specialization and artwork fields are defined. |
| DP03601-AC-013 | Augmentation fields and confirmed absence are reconciled. | PASS | Detailed augmentation fields and explicit `none` status are supported. |
| DP03601-AC-014 | Equipment fields remain reference-only metadata. | PASS | Quantity and technical fields are validated; no inventory behavior was added. |
| DP03601-AC-015 | Connection standalone and published-reference cases remain valid. | PASS | Optional standalone and identifier-reference fields are validated. |
| DP03601-AC-016 | Personal Note optional title/date/author/category fields are reconciled. | PASS | Machine/runtime optional fields are defined. |
| DP03601-AC-017 | Photograph image, metadata and alternative-text fields are reconciled. | PASS | Required image/alt and optional metadata fields are defined. |

## Status and shared structures

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-018 | All seven approved statuses remain supported. | PASS | No status was added or removed. |
| DP03601-AC-019 | Empty collections do not imply confirmed absence. | PASS | `none` remains explicit; tests preserve available empty collection behavior. |
| DP03601-AC-020 | Withheld values cannot remain in collections or envelopes. | PASS | Runtime and machine-schema forbidden-value rules pass. |
| DP03601-AC-021 | Partial dates support omitted components. | PASS | Machine/runtime tests validate month/day without invented year. |
| DP03601-AC-022 | Shared artwork, narrative and technical-object definitions are reusable. | PASS | Machine schema references shared artwork and object definitions. |
| DP03601-AC-023 | Technical specifications remain typed extension objects. | PASS | Augmentation/equipment specifications require JSON objects. |

## Machine/runtime parity

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-024 | Machine-readable schema execution is demonstrated. | PASS | Ajv 2020 executes the schema in unit tests. |
| DP03601-AC-025 | Runtime validation and machine schema agree for representative valid records. | PASS | Fully populated, minimal and partial fixtures pass both. |
| DP03601-AC-026 | Invalid optional-section types are rejected by runtime. | PASS | String-array, object and asset-path tests pass. |
| DP03601-AC-027 | Invalid collection values are rejected by machine schema. | PASS | Withheld/missing value test rejects machine representation. |
| DP03601-AC-028 | Stable runtime validation error conventions remain intact. | PASS | Existing `PA_*` diagnostic codes and field paths remain in use. |
| DP03601-AC-029 | Runtime data immutability remains preserved. | PASS | Existing non-mutating validation test passes. |

## Fixtures and verification

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-030 | Development-only fixtures remain non-canonical. | PASS | Mara and existing synthetic fixtures remain outside production. |
| DP03601-AC-031 | Minimal, partial, populated and invalid cases are covered. | PASS | Existing fixtures plus eight DP-03.6.0.1 unit tests. |
| DP03601-AC-032 | Targeted unit verification passes. | PASS | 144 unit passes, zero failures. |
| DP03601-AC-033 | Complete regression passes. | PASS | 144 unit; 400 Playwright passes; 224 skips; zero failures. |
| DP03601-AC-034 | All six browser projects remain configured. | PASS | Complete suite uses the unchanged six-project configuration. |
| DP03601-AC-035 | Visual candidate generation remains separate. | PASS | `npm test` excludes `tests/visual/candidates.spec.js`. |

## Architecture and production preservation

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-036 | Dossier presentation remains unchanged. | PASS | No Dossier renderer or CSS change. |
| DP03601-AC-037 | Datapad shell, housing and navigation remain unchanged. | PASS | No shell, geometry or navigation implementation change. |
| DP03601-AC-038 | Reconstruction, scrollbar and structured-list behavior remain unchanged. | PASS | No related runtime/CSS/CI files changed. |
| DP03601-AC-039 | Production directory remains empty and Pages allowlist unchanged. | PASS | Character index remains empty and only allowlisted production paths are deployed. |
| DP03601-AC-040 | No optional-section renderer or cross-character navigation was implemented. | PASS | Only data-contract implementation and tests changed. |

## Product-owner data-contract acceptance

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-AC-041 | Product owner accepts the reconciled contract and readiness for Personal History implementation review. | PASS | Accepted by the DP-03.6.1 authorization. |

## DP-03.6.0.1-R1 finalization

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP03601-R1-AC-001 | Authoritative narrative/events Personal History representation remains valid. | PASS | Machine-schema and runtime targeted tests pass. |
| DP03601-R1-AC-002 | Legacy top-level Personal History status collection is explicitly rejected. | PASS | `PA_LEGACY_PERSONAL_HISTORY` runtime diagnostic and machine-schema rejection. |
| DP03601-R1-AC-003 | Personal History section status uses only narrative/events statuses. | PASS | `getSectionContentStatus()` no longer branches on legacy `content.status`. |
| DP03601-R1-AC-004 | Complete, year/month, year-only, month/day and month-only dates are accepted. | PASS | R1 targeted date-combination test passes. |
| DP03601-R1-AC-005 | Day-only, year/day and empty dates are rejected. | PASS | R1 unsupported-combination test passes. |
| DP03601-R1-AC-006 | Known-year leap-year validation remains calendar-aware. | PASS | February 29 in leap year is accepted; February 29 in a common year is rejected. |
| DP03601-R1-AC-007 | February 29 remains valid when the year is unknown. | PASS | Month/day synthetic-leap-year validation accepts February 29. |
| DP03601-R1-AC-008 | Impossible month/day combinations are rejected. | PASS | February 30 and April 31 are rejected in runtime validation. |
| DP03601-R1-AC-009 | Omitted date components are preserved and not fabricated. | PASS | `validateDate()` does not add properties; preservation test passes. |
| DP03601-R1-AC-010 | R1 final acceptance is confirmed by product owner. | PASS | Accepted by the DP-03.6.1 authorization. |

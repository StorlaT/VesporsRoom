# DP-03.4 Personal File Navigation Implementation Report

## Status and scope

Engineering implementation and local regression are complete. Engineering criteria DP034-AC-001 through DP034-AC-045 pass. On December 13, 2026, the product owner confirmed completion of DP034-AC-046 through DP034-AC-050 using synthetic placeholder records. All 50 DP-03.4 acceptance criteria are satisfied; synthetic records are expected for this phase and do not limit acceptance.

The change implements Personal File navigation and a provisional section/status preview only. Complete Personal Dossier and optional-section renderers remain deferred to DP-03.5 and DP-03.6. Production character records remain unpublished.

## Implementation

- The Personal Archives controller owns the selected character, validated record, selected section, loading/error state, and directory focus/scroll context. Opening a published character retrieves only its referenced record; stale and cancelled responses cannot replace current state.
- The existing Datapad shell and System Activity/Digital Reconstruction lifecycle are retained. The Personal Dossier is selected by default, section order and availability are data-driven, and section content is explicitly marked as a provisional preview.
- Back restores the directory row focus and scroll. Home and Viewer dismissal cancel pending record requests. Switching characters does not retain previous record content.
- Desktop and landscape use the section sidebar; portrait uses the native selector. Character, section, and fetched-record state survive orientation changes without refetching. Focus follows the visible control type.
- The portrait 200% text layout measures status spacing, avoids horizontal overflow, and keeps the section selector and selected content reachable through vertical scrolling.
- Synthetic fixtures cover published/unpublished entries, multiple records, partial sections, withheld values, long Unicode names, broken Identity Marks, malformed records, and unavailable records. No campaign lore or production data was added.

## Regression coverage reconciliation

The previous certified migration baseline is from the standard run documented in the [VR-01 migration record](./VR_01_PROJECT_IDENTITY_MIGRATION.md). Its visual totals include the candidate-capture spec. The DP-03.4 result uses the preservation-safe command below and excludes that spec.

The preserved pre-migration DP-03.3 [local transcript](../ci-artifacts/dp033-regression-final.txt) reports 321 passed/261 skipped under the former package identity. It is historical diagnostic output, not the later certified VR-01 baseline requested here; the latter's suite breakdown sums to 375/261 and is the comparison source.

| Suite | Previous baseline: passed / skipped | DP-03.4 safe run: passed / skipped | Reconciliation |
|---|---:|---:|---|
| Unit | 115 / 0 | 132 / 0 | +17 unit cases |
| Functional | 319 / 167 | 348 / 186 | +29 passed, +19 skipped from new applicability |
| Integration | 12 / 0 | 12 / 0 | Unchanged |
| Accessibility | 24 / 6 | 30 / 6 | One new six-project Axe scenario |
| Visual smoke (`visual.spec.js`) | 2 / 10 | 2 / 10 | Unchanged and executed |
| Candidate capture (`candidates.spec.js`) | 18 / 78 | Excluded / excluded | Historical results are not carried forward; no DP-03.4 pass is claimed |
| **Playwright total** | **375 / 261** | **392 / 202** | **Raw delta: +17 passed, -59 skipped** |

The previous baseline normalized to exclude candidate capture is 357 passed and 183 skipped. Against that comparable baseline, DP-03.4 adds 35 passed and 19 skipped: eight new functional scenarios contribute 29 passed/19 skipped, and the new `DP-034-A11Y` scenario contributes six passes across the six configured projects. The old `DP-033-103` keyboard-selection scenario was replaced by `DP-034-102`; it retains the same desktop-only project applicability (four desktop executions and two mobile skips), so the replacement adds no net test instances. The 17-unit increase is exactly nine top-level tests and eight nested cases in `personal-file-navigation.test.js`; existing controller tests were updated without adding test cases.

The eight new functional scenarios use these applicability conditions: six are desktop-only (four desktop-browser executions each), one responsive scenario runs in Desktop Chromium and both mobile projects, and one touch scenario runs only in the two mobile projects. Existing applicability conditions, test execution settings, assertions outside the authorized DP-03.3-to-DP-03.4 transition, retry/timeout settings and browser configuration were not weakened or changed.

The preservation-safe complete regression command was:

```powershell
npm run test:unit
npx playwright test tests/functional tests/integration tests/accessibility tests/visual/visual.spec.js
```

It executed all required functional, genuine `/VesporsRoom/` integration, accessibility and visual-smoke coverage: 132 unit passes; 392 Playwright passes, 202 configured skips and zero failures. The 16 logical candidate-capture scenarios (96 possible project instances) were excluded as a whole; their selector conditions imply 18 capture-applicable instances and 78 inapplicable instances, but **none are counted as DP-03.4 passes or skips**. The standard `npm test` expands to `npm run test:unit && playwright test`, so it includes `candidates.spec.js`; the preservation-safe command selects the other four suites explicitly.

An initial standard `npm test` attempt was interrupted after its candidate writer was found to overwrite existing files. Its partial run is not included in the certified results. Three affected tracked captures were restored and verified byte-for-byte against `HEAD`:

| File | Git blob ID matching `HEAD` |
|---|---|
| `visual-candidates/mobile-landscape.png` | `6f1a2a131cc55969d22d4f28927356fbd1df484e` |
| `visual-candidates/mobile-portrait.png` | `ae5a0305a8cc4ffe58919d87f961590bfa1c8726` |
| `visual-candidates/phase421-desktop-enlarged-photo.png` | `5a9f8c404a76a256eb980843f78ce5cd4692e0ee` |

No historical untracked artifacts were deleted or cleaned. The diff check and review-server script syntax checks passed. The gallery and all 11 images returned HTTP 200; the added 200% section image was visually inspected.

## Review gallery and synthetic server

The gallery at `visual-candidates/dp034-personal-file/` contains 11 actual runtime captures, including identity, section navigation, errors, mobile layouts, long names, fallback behavior, independent scrolling, and the 200% text/section state. These are review candidates, not visual baselines.

The bounded local server is [serve-dp034-review.cjs](../ci-artifacts/serve-dp034-review.cjs). It serves the allowlisted application runtime, required assets, gallery, and explicit synthetic responses for local review. It does not modify production `data/characters.json` or the GitHub Pages allowlist. To start it for product-owner review, run `node .\ci-artifacts\serve-dp034-review.cjs` from the repository root on a trusted local network and use the printed address.

## Product-owner approval and deferred presentation

The approved visual direction covers the Character Directory presentation, identity header, Identity Mark fallback, portrait section selector, selected-section content container, shared application header/footer, colour palette and typography. No further visual refinement is requested. The product owner explicitly confirmed desktop interactive acceptance, mobile portrait acceptance, mobile landscape acceptance, physical-device navigation and responsive state preservation using the synthetic placeholder records.

Approved presentation decisions:

- Preserve existing character-retrieval reconstruction behaviour.
- Defer section-switching scan lines and section-content blur/reconstruction.
- Reuse the existing Digital Reconstruction Engine if these effects are implemented later.
- Retain digital interference and ambient screen effects within DP-05.
- Do not implement any of these effects during DP-03.4 certification.

DP034-AC-046 through DP034-AC-050 are recorded as passed with owner confirmation on December 13, 2026. No DP-03.4 manual acceptance checks remain outstanding. DP-03.9 remains a consolidated acceptance phase for the completed Personal Archives experience; these DP-03.4 checks are not deferred to it.

## Known issues and certification technical debt

`CWN-KI-001` remains an accepted, non-blocking hosted Desktop WebKit reliability risk. No workflow was rerun and no Scrapbook remediation was initiated.

Separate technical debt `DP034-TD-001`: ordinary `npm test` invokes the screenshot candidate generator, which writes into `visual-candidates/`. A future change should separate candidate generation from regression execution. This is recorded for later work only; no package script or test setting is changed during this certification.

## Documentation and traceability

Requirements, architecture, status, traceability, roadmap, test strategy, known issues, and the VR-01 migration certification record were reconciled. The 50-criterion register records 45 engineering passes and five pending product-owner decisions in [PERSONAL_ARCHIVES_DP034_ACCEPTANCE.md](./PERSONAL_ARCHIVES_DP034_ACCEPTANCE.md).

The product owner supplied the original approved 37-file manifest fingerprint, which was verified before certification-status documentation changed:

`ae09b51480ec33504896b61be9563107ab2debb7166f8ad9884683e1034d31a5`

The same 37 source paths remain in the manifest. Updating the required implementation-status and roadmap acceptance records changed two included file hashes. The refreshed checkpoint manifest was verified against all 37 files; its final exact-byte fingerprint is:

`b63c6aecf1123cfded0a9dc37aab5b6da655660c720d97ff30320eaec717515b`

The report and acceptance register are excluded from the manifest to avoid self-referential certification hashes; the manifest excludes itself.

## Limitations and unchanged scope

- The product owner confirmed the required desktop, portrait, landscape, physical-device and responsive-state checks complete using synthetic placeholder data. No visual baselines were regenerated or accepted.
- Automated Axe coverage is a regression check, not complete WCAG 2.2 AA certification.
- `CWN-KI-001` remains an accepted, non-blocking hosted Desktop WebKit reliability risk; no hosted workflow was rerun for this phase.
- Production character data, original artwork, Datapad housing, Scrapbook implementation, package metadata, deployment workflows, and Pages allowlist were not changed.
- No migration was repeated, no commit or push was created, and no deployment was performed. The DP-03.4 work remains local and undeployed.

## Proposed repository checkpoint inventory

The proposed checkpoint contains the 37 source files in the manifest, the manifest itself, this report and the acceptance register: 40 files total. Pre-existing diagnostic artifacts and DP-03.3 historical visual candidates are preserved but outside that proposed checkpoint. Nothing is staged or committed.

# DP-03.4 Personal File Navigation Implementation Report

## Status and scope

Engineering implementation and local regression are complete. Engineering criteria DP034-AC-001 through DP034-AC-045 pass. On December 13, 2026, the product owner confirmed completion of DP034-AC-046 through DP034-AC-050 using synthetic placeholder records. All 50 DP-03.4 acceptance criteria are satisfied; synthetic records are expected for this phase and do not limit acceptance. The production deployment was subsequently verified against the approved checkpoint in a separate owner-dispatched Pages workflow.

The change implements Personal File navigation and a provisional section/status preview only. Complete Personal Dossier and optional-section renderers remain deferred to DP-03.5 and DP-03.6. Production character records remain unpublished.

## Repository checkpoint

- Commit: `0117622a6181bd01d6cb5254aee0bcf1172c94b4` — `feat(datapad): implement Personal File navigation and responsive architecture`.
- The 40-file checkpoint is pushed to `origin/main`; local `main` and `origin/main` were verified at the same commit.
- The committed source manifest contains 37 source paths and has the verified checkpoint fingerprint `b63c6aecf1123cfded0a9dc37aab5b6da655660c720d97ff30320eaec717515b`. The manifest, acceptance register and report are the three additional checkpoint files.
- The unrelated untracked diagnostic artifacts and historical visual candidates remain untouched and outside the commit.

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

## Hosted regression and deployment verification

The single standard regression workflow, run [49145005797](https://github.com/StorlaT/VesporsRoom/actions/runs/49145005797), completed against checkpoint `0117622a6181bd01d6cb5254aee0bcf1172c94b4` with an overall **failure** caused only by two Desktop WebKit Scrapbook tests within the accepted `CWN-KI-001` scope. The regression workflow was not rerun and no Scrapbook remediation was initiated.

| Suite | Passed | Failed | Skipped | Result |
|---|---:|---:|---:|---|
| Unit | 132 | 0 | 0 | Passed |
| Functional | 346 | 2 | 186 | Failed only on accepted CWN-KI-001 |
| Integration | 12 | 0 | 0 | Passed |
| Accessibility | 30 | 0 | 6 | Passed; configured skips retained |
| Visual total | 20 | 0 | 88 | Passed; candidate and smoke coverage below |
| └ Candidate capture | 18 | 0 | 78 | Executed in the standard hosted workflow |
| └ Visual smoke | 2 | 0 | 10 | Executed; passed |

Functional results by configured browser project:

| Project | Passed | Failed | Skipped |
|---|---:|---:|---:|
| Desktop Chromium | 88 | 0 | 1 |
| Microsoft Edge | 71 | 0 | 18 |
| Desktop Firefox | 71 | 0 | 18 |
| Desktop WebKit | 69 | 2 | 18 |
| Mobile Chromium | 24 | 0 | 65 |
| Mobile WebKit | 23 | 0 | 66 |

The only functional failures were `REQ-SCRAPBOOK-102` (Desktop WebKit memory navigation timed out at the click) and `REQ-SCRAPBOOK-103` (Desktop WebKit close/Escape assertion did not receive the expected attribute), both in `tests/functional/scrapbook.spec.js`. They reproduce the previously accepted hosted Desktop WebKit Scrapbook reliability risk; they are not a passing CI result. The failure artifact contains the Playwright report and traces.

The genuine nested-path integration suite passed 12/12 tests: the two `/VesporsRoom/` path checks passed in each of Desktop Chromium, Microsoft Edge, Desktop Firefox, Desktop WebKit, Mobile Chromium and Mobile WebKit.

Both regression artifacts uploaded successfully: `functional-playwright-artifacts` (ID `16690351167`, 29,954,273 bytes) and `test-and-visual-artifacts` (ID `16690197386`, 86,682,199 bytes). The standard workflow's visual-candidate capture ran on the hosted runner; it is distinct from the 2-pass/10-skip visual-smoke suite.

The Pages workflow, run [49145005867](https://github.com/StorlaT/VesporsRoom/actions/runs/49145005867) for the same checkpoint, uploaded `github-pages` (ID `16689237169`, 9,452,811 bytes) and created a deployment for the checkpoint SHA, but `actions/deploy-pages@v4` reported `Deployment failed, try again later.` The owner authorized one failed-job retry. Attempt 2 uploaded a second `github-pages` artifact (ID `16703941130`) in the same run; the deploy step failed because two same-named artifacts were present. The retry failure and both artifacts remain preserved.

The live URL [https://storlat.github.io/VesporsRoom/](https://storlat.github.io/VesporsRoom/) initially returned HTTP 200 and the title `Vespor's Room`, but the five changed production resources did not match the checkpoint's Git blob hashes. The subsequent owner-dispatched verification below resolved that deployment mismatch without altering the checkpoint or production allowlist.

### Subsequent owner-dispatched Pages verification

The product owner later dispatched a fresh Pages workflow; this is separate from the failed-job retry and is not recorded as a successful retry of that failed run.

- Workflow [49179861507](https://github.com/StorlaT/VesporsRoom/actions/runs/49179861507), attempt 1, completed successfully on `main` at checkpoint `0117622a6181bd01d6cb5254aee0bcf1172c94b4`. The `deploy` job ([151289909258](https://github.com/StorlaT/VesporsRoom/actions/runs/49179861507/job/151289909258)) and all deployment steps succeeded.
- The run produced exactly one `github-pages` artifact: ID `16704160331`, 9,452,827 bytes, SHA-256 digest `faeb639fb683e53775217da1e056e1612d40673ae717c478ce43ca166f35975c`. GitHub recorded deployment `8521464569` as successful for the same checkpoint SHA.
- The live site returned HTTP 200 and title `Vespor's Room`. Independent byte-for-byte Git blob comparisons matched `index.html`, `js/datapad-app.js`, `js/datapad.js`, `js/personal-archives.js`, `js/personal-archives-validator.js`, `css/datapad.css`, and `data/characters.json` to checkpoint `0117622a6181bd01d6cb5254aee0bcf1172c94b4`.
- The deployed character directory remains empty. The checked synthetic fixture, DP-03.4 review server, diagnostic transcript, review gallery, documentation and `package.json` paths returned HTTP 404. The Pages workflow's production allowlist remains `index.html assets css data js`.
- Deployment certification is complete for this checkpoint. The original failed Pages attempt and the authorized rerun failure are preserved as failures; this later dispatch establishes deployment, not rerun-safety remediation.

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

`CWN-KI-001` remains an accepted, non-blocking hosted Desktop WebKit reliability risk. The standard regression workflow was observed once and not rerun; its two recurrence failures are preserved in the uploaded artifact. The authorized Pages retry and later owner-dispatched Pages deployment were separate deployment events. No Scrapbook remediation was initiated.

Separate technical debt `DP034-TD-001`: ordinary `npm test` invokes the screenshot candidate generator, which writes into `visual-candidates/`. A future change should separate candidate generation from regression execution. This is recorded for later work only; no package script or test setting is changed during this certification.

## Documentation and traceability

Requirements, architecture, status, traceability, roadmap, test strategy, known issues, and the VR-01 migration certification record were reconciled. The 50-criterion register records 45 engineering passes and five product-owner confirmations; all 50 criteria are satisfied in [PERSONAL_ARCHIVES_DP034_ACCEPTANCE.md](./PERSONAL_ARCHIVES_DP034_ACCEPTANCE.md).

The product owner supplied the original approved 37-file manifest fingerprint, which was verified before certification-status documentation changed:

`ae09b51480ec33504896b61be9563107ab2debb7166f8ad9884683e1034d31a5`

The same 37 source paths remain in the manifest. Updating the required implementation-status and roadmap acceptance records changed two included file hashes. The refreshed checkpoint manifest was verified against all 37 files; its final exact-byte fingerprint is:

`b63c6aecf1123cfded0a9dc37aab5b6da655660c720d97ff30320eaec717515b`

The report and acceptance register are excluded from the manifest to avoid self-referential certification hashes; the manifest excludes itself.

## Limitations and unchanged scope

- The product owner confirmed the required desktop, portrait, landscape, physical-device and responsive-state checks complete using synthetic placeholder data. No visual baselines were regenerated or accepted.
- Automated Axe coverage is a regression check, not complete WCAG 2.2 AA certification.
- The hosted regression result remains a failure limited to the two accepted `CWN-KI-001` cases. Pages deployment is independently verified against the checkpoint by workflow `49179861507`; the earlier failed deployment and duplicate-artifact retry remain part of the historical record.
- Production character data, original artwork, Datapad housing, Scrapbook implementation, package metadata, deployment workflows, and Pages allowlist were not changed.
- No migration or Scrapbook remediation was repeated. The approved checkpoint is committed and pushed, and its production deployment is verified. The authorized failed-job retry is recorded separately from the later successful owner-dispatched workflow.

## Committed repository checkpoint inventory

The checkpoint contains the 37 source files listed in `PERSONAL_ARCHIVES_DP034_SOURCE_MANIFEST.txt`, the manifest, this report and the acceptance register: 40 committed files total. The manifest is the complete path inventory for the 37 source files. Pre-existing diagnostic artifacts and DP-03.3 historical visual candidates remain preserved outside the checkpoint.

Engineering and product-owner acceptance are complete (50/50 criteria). The local preservation-safe regression passed. Hosted regression is recorded as failed only within the accepted `CWN-KI-001` risk. Production deployment certification is complete against the hosted checkpoint; the failed retry-safety scenario remains open technical debt.

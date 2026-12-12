# DP-03.3 Certification Reconciliation

**Disposition: CERTIFIED — DP-03.3 synchronization remediation and hosted regression passed.** Product-owner visual and physical-device acceptance is recorded. The R3 checkpoint is committed and pushed; post-push hosted evidence is reconciled below.

## Post-checkpoint hosted outcome

- Checkpoint `05867890f8a3ee0d6cdebdf2fdf6e514ceb19a03` was pushed to `origin/main`.
- [Automated regression run 48857023313](https://github.com/StorlaT/CitiesWithoutNumbers/actions/runs/48857023313) failed: unit passed; functional had 275 passed, 167 skipped and 2 failed; integration passed 6; accessibility passed 24 with 6 skipped; visual passed 20 with 88 skipped.
- Both failures were Desktop WebKit `REQ-SCRAPBOOK-102` and `REQ-SCRAPBOOK-103`. Each exceeded the overall 30-second test timeout while asserting zero `.scrapbook__turn-layer` elements: expected 0, last observed 1. The previous failure involved corner actionability; the relationship remains undetermined.
- The run preserved `functional-playwright-artifacts` (ID 16562037511), including two traces and error contexts, and `test-and-visual-artifacts` (ID 16561932886). No automatic hosted rerun was initiated.
- [Pages deployment run 48857023355](https://github.com/StorlaT/CitiesWithoutNumbers/actions/runs/48857023355) passed for the checkpoint. Live `index.html`, `js/datapad-app.js` and `data/characters.json` returned HTTP 200 and matched the committed bytes; the directory was empty. Checked fixture, review server and gallery URLs returned HTTP 404.
- CWN-KI-001 was reopened following this failure and is now **Resolved — Synchronization Corrected; Hosted Timeout Not Reproduced** after the R3 correction and successful hosted regression. The original hosted timeout's cause remains undetermined.

## R3 repository checkpoint and hosted outcome

- Commit `3ef031f42817bc38d0ece41f961e96cb98ca198e` (`fix(scrapbook): synchronize page-turn state and lifecycle cleanup`) is on `main` and aligned with `origin/main`.
- The 94-file source manifest and aggregate fingerprint `aa1e54d0ed1c03f40af773bf37af67107d74f51d5d606471d30d4c191dfe3d6a` were verified against Git-clean file contents before commit. The manifest is `PERSONAL_ARCHIVES_DP033_R3_SOURCE_MANIFEST.txt`.
- Standard hosted regression [49005085025](https://github.com/StorlaT/CitiesWithoutNumbers/actions/runs/49005085025) passed against this exact SHA. Unit: 115 passed, zero failed/cancelled/skipped. Functional: 319 passed, 167 skipped, zero failed. Integration: 6 passed. Accessibility: 24 passed, 6 skipped. Visual: 20 passed, 88 skipped.
- Hosted functional per-project totals (passed / skipped / failed): Desktop Chromium 81/0/0; Microsoft Edge 65/16/0; Desktop Firefox 65/16/0; Desktop WebKit 65/16/0; Mobile Chromium 22/59/0; Mobile WebKit 21/60/0. REQ-SCRAPBOOK-102 and REQ-SCRAPBOOK-103 passed on Desktop WebKit in 25.0s and 26.2s. All seven R3 lifecycle tests passed in all six projects.
- The dedicated `functional-playwright-artifacts` upload succeeded (artifact ID `16629982711`, 431,616 bytes) immediately after functional tests. The combined `test-and-visual-artifacts` upload succeeded (ID `16630417085`, 82,472,527 bytes). Both are retained until 2027-03-12.
- Pages deployment [49005085153](https://github.com/StorlaT/CitiesWithoutNumbers/actions/runs/49005085153) passed for the same commit. The live project URL and `data/characters.json` returned HTTP 200; the deployed character array is empty. Checked fixture, review-tool and visual-candidate URLs returned HTTP 404.
- The earlier actionability failure and checkpoint temporary-layer timeout remain preserved. Although the corrected state defect is confirmed fixed and hosted failures did not recur in this run, their historical causal relationship remains undetermined.

## Hosted WebKit lifecycle investigation

- Both preserved traces show a stale `idle` observation before the current displayed book entered `turning` with a temporary layer directly attached. REQ-102 had completed three memory spreads and REQ-103 four; the following turns had not reached their expected status assertions at timeout. No console or page errors were recorded.
- The final layer-count assertions ran for approximately 1.10 seconds and 0.85 seconds before the overall test deadlines interrupted them; neither was shown to exhaust its own 10-second assertion timeout. Earlier turns completed but took several seconds in hosted execution. The evidence does not establish a persistent orphan, stalled or cancelled animation, a visible layer, a WebKit engine defect, or the cause of the elapsed time. The traces do not capture animation play state or post-timeout state.
- A production synchronization defect was confirmed independently at the checkpoint: `turnPage()` called `closest('.scrapbook__book')` on the viewer content container, although the book is its descendant. During asynchronous artwork decoding, an accepted turn could therefore still report `idle`. A non-persistent local Desktop WebKit diagnostic held decoding and observed this state, then observed `turning`, an attached running animation, successful navigation and layer cleanup after release. This does not prove that the race alone caused the hosted timeout.
- One additional local run of the two existing Desktop WebKit tests passed during R2, with existing assertions and configuration unchanged. No hosted rerun or production remediation was performed during that investigation. The earlier actionability failure and its undetermined cause remain separate; native Safari product-owner acceptance remains valid.

## DP-03.3-CERT-R3 synchronization remediation

- The accepted turn captures its operation and current descendant book, then marks that book `turning` before image decoding. The existing operation identity and current-book identity guard asynchronous work and navigation. Normal completion and failure clean up the captured book; cancellation invalidates the operation, removes layers and cancels animation before restoring the book. Stale callbacks cannot navigate or modify a replacement book.
- The existing `Promise.allSettled` decode behavior remains: rejected image decodes settle and the turn proceeds. Animation rejection is logged and restores the current spread. Approved animation duration, easing, geometry and presentation are unchanged.
- `DP-033-R3-001` through `DP-033-R3-007` exercise real DOM state using controlled decode and animation promises: synchronous assignment before decoding; pending and active states; navigation and cleanup; cancellation, resize, closure and replacement; stale completions; decode and animation rejection; and reduced motion. The existing REQ-SCRAPBOOK-102 and REQ-SCRAPBOOK-103 assertions and configuration remain unchanged.
- Local Windows verification on Node 24.14.1, npm 11.11.0, Playwright 1.65.2 and Desktop WebKit 27.2: all 13 Desktop WebKit Scrapbook and lifecycle tests passed, including REQ-SCRAPBOOK-102 and REQ-SCRAPBOOK-103. The six-project targeted lifecycle, mobile navigation and viewer accessibility run passed 52 with 2 existing desktop-only accessibility skips. The complete unit suite passed 115 with no failures, cancellations or skips, exit code 0. Targeted results overlap and must not be added together.
- The confirmed synchronization defect is corrected and the standard hosted workflow passed on the pushed checkpoint. The earlier hosted timeout remains historically unexplained and is not proven to have been caused by this defect.

| ID | R3 acceptance criterion | Local result |
|---|---|---|
| DP-033-R3-AC-01 | Accepted turn is `turning` before and during pending decode and active animation | PASS |
| DP-033-R3-AC-02 | Completion, cancellation, replacement and failure preserve DOM state, cleanup and operation ownership | PASS in focused controlled lifecycle tests |
| DP-033-R3-AC-03 | Reduced motion and existing Desktop WebKit navigation, cleanup and dismissal remain covered | PASS locally |
| DP-033-R3-AC-04 | Corrected checkpoint passes standard hosted regression | PASS: run 49005085025 |

## Scope and baseline

The Character Directory consumes the validated character index, filters and orders published entries, presents semantic rows and neutral artwork fallbacks, and records selection intent without opening a Personal File. It reuses the existing shell, System Activity and Digital Reconstruction. Production character records and DP-03.4 Personal File navigation remain out of scope.

- Historical R1 baseline branch: `main`; baseline commit: `6dcee7174ba44d058d0fc9094b07f16d61d68ccc`. The subsequent checkpoint is recorded above.
- Historical R1 manifest: `ci-artifacts/dp033-r1-final-source-manifest.txt`. All listed file hashes matched before the authorized remediation. The aggregate SHA-256, calculated over the listed lines joined with LF and no final newline, is `a82ccd2a6d9684e16a4f7cc3010b60bd7e8a78b4439d6927892206e7e0ff65e5`. It is a selective manifest.
- Checkpoint manifest: `PERSONAL_ARCHIVES_DP033_FINAL_SOURCE_MANIFEST.txt`, covering 93 application, artwork, data, schema, test, fixture, runtime configuration and workflow files. SHA-256 values are calculated from staged Git blob bytes, making them independent of checkout line-ending conversion. Its aggregate uses the same LF/no-final-newline convention: `2d67050aa8b3058682566bb51f8a13b005ac46ee0be84702a2c97cd65d2e3eb7`. Documentation, local evidence and review tooling are outside its scope.
- R3 source fingerprint: `aa1e54d0ed1c03f40af773bf37af67107d74f51d5d606471d30d4c191dfe3d6a`. The 94-file inventory is recorded in `PERSONAL_ARCHIVES_DP033_R3_SOURCE_MANIFEST.txt`: the checkpoint manifest's 93 paths plus `tests/functional/scrapbook-lifecycle.spec.js`. For each path, SHA-256 is calculated from Git-clean bytes verified against `git hash-object`; sorted lines of `<SHA-256><two spaces><path>` are joined with LF and no final newline before aggregate SHA-256. Only `js/scrapbook.js` and the lifecycle test differ from the previous checkpoint inventory. The fingerprint was verified for the committed source.
  - `js/scrapbook.js`: `7cdf192155bd2c88be3d3e4d7a54b2ffba309409828708d506b3ebc013ca491d`.
  - `tests/functional/scrapbook-lifecycle.spec.js`: `a8ccbacc481144e345e870aec3238f91402411615894b329b9240a7aa80c632b`.
- The checkpoint fingerprint changed from the historical R1 fingerprint because the product owner authorized a keyboard focus correction, related test coverage and an allowlisted Pages workflow. The checkpoint manifest also has broader coverage and hashes Git blobs rather than Windows working-tree bytes. The earlier fingerprint is preserved.

## Product-owner acceptance

On December 11, 2026, the product owner approved VR-001 through VR-009, including desktop, mobile portrait and landscape, physical-device presentation and touch interaction, row geometry, typography, wrapping, Identity Mark allocation and neutral fallback, chevrons, spacing, orientation and existing navigation controls. The detailed register is in `PERSONAL_ARCHIVES_DP033_ACCEPTANCE.md`.

Actual production Identity Mark artwork will be visually verified in DP-03.7 and DP-03.8. This artwork deferral is not a DP-03.3 visual-acceptance blocker.

## Regression evidence

The historical complete R1 run recorded 115 unit passes and 321 Playwright passes, 261 skips and no failures or interruptions:

| Project | Passed | Skipped |
|---|---:|---:|
| Desktop Chromium | 92 | 5 |
| Microsoft Edge | 63 | 34 |
| Desktop Firefox | 63 | 34 |
| Desktop WebKit | 63 | 34 |
| Mobile Chromium | 24 | 73 |
| Mobile WebKit | 16 | 81 |

The configured integration and Axe suites passed in the R1 run. The configured visual tests completed, including candidate captures; they do not establish pixel-comparison regression against approved baselines.

After the authorized correction, a clean standalone unit run passed 115 tests with zero failed, cancelled, skipped or todo; it terminated naturally with exit code 0. A focused six-project run of DP-03.3 functional and populated-directory Axe coverage passed 26 tests with 10 configured mobile functional skips, zero failures and exit code 0. This targeted run supplements rather than replaces the historical complete R1 run; no complete post-fix browser run is claimed.

## Authorized keyboard remediation

Before correction, selecting a focused directory row replaced the directory and moved focus to the document body. `DP-033-103` was strengthened and failed on the old implementation. The authorized correction records selection without re-rendering the unchanged directory. The test now verifies Enter, Space, subsequent Tab navigation and scroll preservation in the four desktop projects. The new `DP-033-A11Y` checks a populated directory with Axe in all six projects. Automated accessibility checks do not establish complete WCAG conformance.

## Production and deployment integrity

- The source and locally packaged `data/characters.json` contain an empty character array. No Personal File navigation or production fixture switch was introduced.
- Journey and Journey Lite remain configured at 1800 ms and 1200 ms. No presentation geometry, timing, scrapbook or viewer implementation was changed by the focus remediation.
- The R1 regression exercised the protected apartment, navigation, shared viewer, Scrapbook, Datapad and reconstruction features. Targeted remediation tests cover the changed selection behavior; they do not independently re-certify every protected feature.
- The legacy Pages deployment was observed serving an existing tracked synthetic fixture. The new Pages workflow packages only `index.html`, `assets/`, `css/`, `data/` and `js/`. The exact local package contained 59 hash-verified files, loaded desktop and mobile at a project-style subpath, and returned 404 for fixture, review server and gallery paths. The subsequent hosted deployment and checked URLs passed as recorded above.
- Test fixtures and review tooling remain potentially public in the repository; exclusion from the Pages artifact is not a confidentiality control.
- The temporary review server was stopped. The local gallery and capture/server tooling are not required for deployment; earlier claims of gallery completeness were corrected in the acceptance-preparation report.

## Known issue

CWN-KI-001 is **Resolved — Synchronization Corrected; Hosted Timeout Not Reproduced**. Historical failures, native Safari acceptance, the unresolved historical cause and reopening criteria remain recorded in `KNOWN_ISSUES.md`.

## Certification criteria

| ID | Criterion | Status |
|---|---|---|
| DP-033-CERT-AC-01 | Previous baseline verified | PASS |
| DP-033-CERT-AC-02 | Final implementation fingerprint verified | PASS: 94-file R3 manifest |
| DP-033-CERT-AC-03 | Existing regression evidence reconciled | PASS, historical and post-fix results distinguished |
| DP-033-CERT-AC-04 | Complete unit regression | PASS |
| DP-033-CERT-AC-05 | Browser regression | PASS: hosted functional 319 passed, 167 configured skips, zero failures |
| DP-033-CERT-AC-06 | Integration regression | PASS: hosted 6 passed |
| DP-033-CERT-AC-07 | Accessibility regression | PASS: hosted 24 passed, 6 configured skips; automated-coverage limitations remain |
| DP-033-CERT-AC-08 | Visual regression | PASS: hosted 20 passed, 88 configured skips and product-owner review; no pixel-comparison baseline |
| DP-033-CERT-AC-09 | Desktop acceptance | PASS |
| DP-033-CERT-AC-10 | Mobile acceptance | PASS |
| DP-033-CERT-AC-11 | Physical-device acceptance | PASS |
| DP-033-CERT-AC-12 | Nine visual requirements accepted | PASS |
| DP-033-CERT-AC-13 | Production artwork deferral | PASS |
| DP-033-CERT-AC-14 | Protected functionality | PASS: hosted regression and original Scrapbook tests passed; historical timeout causality remains undetermined |
| DP-033-CERT-AC-15 | Production directory empty | PASS locally and on Pages |
| DP-033-CERT-AC-16 | Synthetic fixtures excluded from production | PASS for checked deployed paths |
| DP-033-CERT-AC-17 | CWN-KI-001 disposition | Resolved for corrected synchronization; historical cause and reopening criteria preserved |
| DP-033-CERT-AC-18 | Certification documentation | PASS: final hosted outcome reconciled |
| DP-033-CERT-AC-19 | Staging reviewed | PASS |
| DP-033-CERT-AC-20 | Checkpoint committed | PASS: `3ef031f42817bc38d0ece41f961e96cb98ca198e` |
| DP-033-CERT-AC-21 | Checkpoint pushed | PASS: `origin/main` aligned |
| DP-033-CERT-AC-22 | Hosted regression | PASS: run 49005085025 |
| DP-033-CERT-AC-23 | Pages deployment | PASS |
| DP-033-CERT-AC-24 | DP-03.4 readiness | Not in scope; no authorization to begin |

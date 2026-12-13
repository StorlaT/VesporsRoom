# VR-01 Vespor's Room Project Identity Migration

## Approval and identity register

The product owner approved VR-01A and VR-01B on December 12, 2026. This is an administrative project migration, not an application redesign.

| Property | Approved value |
|---|---|
| Official project | Vespor's Room |
| Developer | Hollowquill Studios |
| GitHub owner/repository | `StorlaT/VesporsRoom` |
| Local checkout | `C:\Users\storl\hollowquill_studios\VesporsRoom` |
| npm package | `vespors-room` |
| Website title | `Vespor's Room` |
| GitHub Pages path | `/VesporsRoom/` |
| TTRPG system | Cities Without Number |
| Hosting/custom domain | GitHub Pages; custom domain out of scope |
| Historical identifiers | Preserved |

The official repository is <https://github.com/StorlaT/VesporsRoom> and the new production address is <https://storlat.github.io/VesporsRoom/>. The former repository and site were `StorlaT/CitiesWithoutNumbers` and <https://storlat.github.io/CitiesWithoutNumbers/>. Existing bookmarks may need updating; no old-name replacement repository or redirect site is planned.

Vespor's Room is an independent campaign companion and does not imply ownership of, publisher endorsement by, or affiliation with *Cities Without Number*. Hollowquill Studios is documented as developer attribution only; no studio branding is added to the application.

## Checkpoints and source fingerprint

- Certified DP-03.3 baseline: `3ef031f42817bc38d0ece41f961e96cb98ca198e`.
- Separate DP-03.3 documentation reconciliation commit: `d2ea258452c5a39b2b3fd9008b08812f2369c562`; this remains a distinct commit and is pushed together with the VR-01B migration checkpoint.
- Historical DP-03.3 source fingerprint remains `aa1e54d0ed1c03f40af773bf37af67107d74f51d5d606471d30d4c191dfe3d6a`.
- VR-01B migration checkpoint: `01048f75781b8f8d1cc01ae983e9f94f37a76628` (`chore(project): migrate identity to Vespor's Room`), pushed together with the separate reconciliation commit.
- Migration source manifest: [VR_01_MIGRATION_SOURCE_MANIFEST.txt](./VR_01_MIGRATION_SOURCE_MANIFEST.txt).
- Migration source fingerprint at checkpoint `01048f75781b8f8d1cc01ae983e9f94f37a76628`: `8ce96246245cbe6ba87ac265999e01aba543dbd492b18596ec5767b7a01ebe51`.

The fingerprint is SHA-256 of the UTF-8 manifest text after CRLF-to-LF normalization. Each manifest entry is SHA-256 of the named UTF-8 source file with the same line-ending normalization. The manifest covers the nine approved identity, metadata, documentation and regression files at the migration checkpoint relative to the reconciliation checkpoint; it excludes this certification document to avoid a self-referential hash. This checkpoint fingerprint remains unchanged by the follow-up documentation-only certification update.

## Changed-file inventory

| File | Classification | Change |
|---|---|---|
| `README.md` | Approved identity update | Official project name and description, developer attribution, system non-affiliation statement, current repository/site URLs and Pages path. |
| `index.html` | Approved identity update | Exact document title and campaign description metadata; markup and presentation unchanged. |
| `package.json` | Approved identity update | `vespors-room`, Hollowquill Studios author, and current repository/homepage metadata. |
| `package-lock.json` | Approved identity update | Synchronized package name only; dependency versions and resolutions are unchanged. |
| `docs/ARCHITECTURE.md` | Approved administrative documentation | Identity, attribution, current URLs, relative-path constraint and historical identifier preservation. |
| `docs/ROADMAP.md` | Approved administrative documentation | VR-01 phase record; DP-03.4 remains the next planned feature-development phase and requires separate authorization. |
| `docs/TEST_STRATEGY.md` | Approved administrative documentation | New Pages path and actual nested-path regression approach. Existing DP-03.3 certification information is retained. |
| `playwright.config.js` | Necessary development-only test infrastructure | Adds a second local static server exposing the checkout beneath `/VesporsRoom/`; production workflows and asset paths are unchanged. |
| `tests/integration/subpath.spec.js` | Approved deployment regression coverage | Retains the original `REQ-DEPLOY-001` assertions and exercises the actual application and data-driven flows under `/VesporsRoom/`. |
| `docs/VR_01_MIGRATION_SOURCE_MANIFEST.txt` | Migration certification evidence | Canonical per-file hashes and migration fingerprint. |

The CI and Pages workflows are unchanged. The production Pages allowlist remains `index.html`, `assets/`, `css/`, `data/` and `js/`. Tests, fixtures, documentation, visual candidates, review tools and diagnostics remain excluded from deployment.

## Protected-scope verification

The migration diff from the reconciliation checkpoint contains only the approved identity, package metadata, project documentation, local test-server configuration and nested-path test changes listed above. The existing application modules, stylesheets, campaign data, artwork and GitHub workflow files are unchanged from both the reconciliation checkpoint and the original certified DP-03.3 baseline.

The ten published Scrapbook memories and original photographs are unchanged. The production `data/characters.json` still contains an empty `characters` array. Historical certification documents, source fingerprints, workflow URLs, requirement identifiers, acceptance identifiers, known-issue identifiers and prior visual candidates remain preserved. The pre-existing untracked diagnostic files and `visual-candidates/dp033-character-directory/` remain outside the migration changes.

The package lock retains its original dependency versions and resolutions: four locked package records were compared with the reconciliation checkpoint. `npm ci` completed successfully and reported zero vulnerabilities.

## Genuine nested-path regression

Playwright starts the normal root-level static server on port 4173 and a test-only server rooted at the checkout's parent on port 4174. The integration test opens `http://127.0.0.1:4174/VesporsRoom/`, so the production tree is served beneath the real repository path rather than merely checking relative URL strings.

The regression checks the title and document response; all four stylesheets; the ES-module graph; apartment artwork; hotspot JSON and six enabled destinations; Scrapbook opening and assets; Datapad access; Personal Archives; the successful `data/characters.json` response and empty directory state; same-origin request containment beneath `/VesporsRoom/`; and absence of page errors. The test passes in Desktop Chromium, Microsoft Edge, Desktop Firefox, Desktop WebKit, Mobile Chromium and Mobile WebKit.

## Local regression results

| Suite | Passed | Failed | Skipped | Cancelled/interrupted/unexecuted |
|---|---:|---:|---:|---:|
| Unit | 115 | 0 | 0 | 0 |
| Functional | 319 | 0 | 167 | 0 |
| Integration | 12 | 0 | 0 | 0 |
| Accessibility | 24 | 0 | 6 | 0 |
| Visual | 20 | 0 | 88 | 0 |

The separate six-project nested-path run passed 6/6. Existing visual tests generated two tracked candidate screenshots; both were restored byte-for-byte to the initial checkpoint after the run. No visual baseline was regenerated or accepted, and all untracked evidence was preserved.

## Hosted verification and deployment

Hosted regression for the migration checkpoint: **passed**. The standard Automated regression run is [49030988299](https://github.com/StorlaT/VesporsRoom/actions/runs/49030988299), on exact commit `01048f75781b8f8d1cc01ae983e9f94f37a76628`; the overall workflow and all steps succeeded without a rerun.

The hosted unit-test step succeeded. Hosted Playwright results were functional 319 passed/167 skipped, integration 12 passed, accessibility 24 passed/6 skipped, and visual 20 passed/88 skipped; no suite reported failures. Both existing artifact uploads were confirmed: `functional-playwright-artifacts` (ID `16641411387`) and `test-and-visual-artifacts` (ID `16641372570`). No automatic workflow rerun was used.

GitHub Pages deployment for the migration checkpoint: **passed**. [Deployment run 49030988379](https://github.com/StorlaT/VesporsRoom/actions/runs/49030988379) succeeded on the exact migration SHA.

The new production address returned HTTP 200 with the exact `Vespor's Room` title. All 55 tracked runtime files under the production allowlist (excluding four empty `.gitkeep` scaffolding markers) matched the migration checkpoint bytes: text files were compared with normalized line endings and binary assets by SHA-256. The marker files are not application resources and their omission does not affect the deployed site. `data/characters.json` remained empty. `/tests/`, `/tests/fixtures/`, `/docs/`, `/schemas/`, `/playwright.config.js`, `/playwright-report/`, `/test-results/`, `/visual-candidates/`, `/ci-artifacts/` and `/.github/` returned HTTP 404. The former address, <https://storlat.github.io/CitiesWithoutNumbers/>, returned HTTP 404 without redirect; this is the accepted migration consequence.

A live browser smoke check confirmed the apartment initializes with six enabled hotspots and the 1670px-wide background; the Scrapbook opened with its title-page artwork loaded; the Datapad activated; and Personal Archives displayed `NO RECORDS FOUND`. All 26 observed same-origin application resources used the `/VesporsRoom/` prefix, including `data/characters.json`.

## Acceptance criteria register

`PASS` means engineering evidence is recorded here. Product-owner checks remain explicitly pending until confirmed.

| ID | Criterion | Status |
|---|---|---|
| VR-AC-001 | Official identity is Vespor's Room. | PASS |
| VR-AC-002 | Repository is VesporsRoom. | PASS |
| VR-AC-003 | Repository owner and public visibility are preserved. | PASS |
| VR-AC-004 | Git history is preserved. | PASS |
| VR-AC-005 | Local checkout is renamed. | PASS |
| VR-AC-006 | Git remote uses the new repository URL. | PASS |
| VR-AC-007 | DP-03.3 documentation reconciliation is separately committed. | PASS |
| VR-AC-008 | Both checkpoints are pushed together. | PASS |
| VR-AC-009 | npm package identity is `vespors-room`. | PASS |
| VR-AC-010 | Dependency versions and resolutions remain unchanged. | PASS |
| VR-AC-011 | Website title is exactly Vespor's Room. | PASS |
| VR-AC-012 | Hollowquill Studios attribution is documented. | PASS |
| VR-AC-013 | No visible studio branding is introduced. | PASS |
| VR-AC-014 | Cities Without Number attribution is preserved. | PASS |
| VR-AC-015 | Historical identifiers are preserved. | PASS |
| VR-AC-016 | Historical certification evidence is preserved. | PASS |
| VR-AC-017 | Unrelated untracked files are preserved. | PASS |
| VR-AC-018 | Existing application behavior remains unchanged. | PASS |
| VR-AC-019 | Approved artwork remains unchanged. | PASS |
| VR-AC-020 | Genuine nested-path regression coverage is implemented. | PASS |
| VR-AC-021 | Existing regression assertions remain intact. | PASS |
| VR-AC-022 | Local regression passes. | PASS |
| VR-AC-023 | Hosted regression passes. | PASS |
| VR-AC-024 | Hosted diagnostic artifact uploads remain operational. | PASS |
| VR-AC-025 | GitHub Pages deploys successfully. | PASS |
| VR-AC-026 | New production URL returns HTTP 200. | PASS |
| VR-AC-027 | Production resources resolve beneath `/VesporsRoom/`. | PASS |
| VR-AC-028 | Production Character Directory remains empty. | PASS |
| VR-AC-029 | Production deployment allowlist remains unchanged. | PASS |
| VR-AC-030 | Fixtures and development tooling remain excluded. | PASS |
| VR-AC-031 | Former Pages address disposition is documented. | PASS |
| VR-AC-032 | Migration certification evidence is recorded. | PASS |
| VR-AC-033 | Product-owner desktop verification is complete. | PENDING OWNER |
| VR-AC-034 | Product-owner physical mobile verification is complete. | PENDING OWNER |

## Product-owner desktop and mobile checklist

The following checks are not claimed on the product owner's behalf:

- **Desktop:** Open the new production address; confirm the browser title is Vespor's Room; confirm apartment appearance is unchanged; open and navigate the Scrapbook; open and navigate the Datapad; confirm Personal Archives shows the existing empty Character Directory.
- **Mobile:** Open the new production address; confirm hamburger navigation; confirm the Scrapbook and Datapad remain functional; check portrait and landscape behavior on a physical device.

No comprehensive redesign review is requested. VR-AC-033 and VR-AC-034 remain pending until the product owner explicitly confirms them.

## Known limitations and scope boundary

The local browser suite does not replace the required physical-device acceptance. No claim is made that the former URL redirects.

At the completed VR-01 migration checkpoint, DP-03.4 work had not started. The migration made no application, campaign data, artwork, layout, interaction, accessibility, animation timing, test timeout, retry, browser project, skip-condition or visual-tolerance changes.

## DP-03.4 administrative reconciliation — December 12, 2026

The product owner accepted the VR-01 migration engineering outcome. They reported not witnessing the intermittent Scrapbook issue on their Windows PC, MacBook or physical phone and accepted CWN-KI-001 as an open, non-blocking hosted regression reliability risk. These observations and risk acceptance do not establish that the hosted failure is test-only or determine its root cause.

- The successful migration-checkpoint hosted regression remains workflow `49030988299` on exact SHA `01048f75781b8f8d1cc01ae983e9f94f37a76628`; the successful Pages deployment remains run `49030988379`.
- The latest documentation-only hosted regression failure is workflow `49034317609`. Preserve its functional diagnostic artifact `16642382899` and combined artifact `16643396155`; do not rerun the workflow to obtain a pass.
- The accepted issue remains limited to intermittent Hosted Desktop WebKit reliability for `REQ-SCRAPBOOK-102` and `REQ-SCRAPBOOK-103`. Confirmed production impact: none observed; root cause: undetermined.
- The corrected DP-03.3-CERT-R3 page-turn synchronization defect is distinct from the remaining hosted reliability risk.
- Product-owner checks `VR-AC-033` and `VR-AC-034` remain pending. No individual checklist item is claimed complete without explicit confirmation.
- This administrative reconciliation is included in the DP-03.4 development checkpoint; no separate documentation-only push or Scrapbook remediation is initiated.

The migration checkpoint fingerprint and historical hosted/deployment evidence above remain unchanged.

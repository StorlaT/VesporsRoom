# DP-03.6.1-CERT Consolidated Personal History Certification Preparation

**Status:** Engineering preparation complete; proposed checkpoint awaits product-owner authorization.  
**Prepared:** 2026-12-18  
**Repository:** `StorlaT/VesporsRoom`  
**Certified checkpoint:** `b6be7391cc25856131cccc419a2c9d0c92b322e5`  
**Certified checkpoint fingerprint:** `5463a1fe65312552eb8204326b489ebed7cade84fb0272dabc1029aaaa644cc5`

## 1. Executive summary

This report consolidates the authorized DP-03.5 post-deployment certification documentation, DP-03.6.0 architecture reconciliation, DP-03.6.0.1 contract reconciliation and R1 finalization, DP-03.6.1 Personal History, DP-03.6.1-R1 Historical Photography and Datapad Media Viewer, and its review-evidence refinement.

The product owner approved the final Personal History and Media Viewer visual presentation and accepted the refined review evidence. Those approvals are synchronized to six visual acceptance criteria only. Interactive, mobile-landscape functional and physical-device criteria remain pending. The complete proposed checkpoint contains 39 files: 37 source/inventory entries with individual hashes, this report and its source manifest. The source manifest verifies with zero mismatches.

The certified baseline is still `b6be7391cc25856131cccc419a2c9d0c92b322e5`, with `main` aligned to `origin/main`. The complete local regression is recorded in section 9. No changes were staged, committed, pushed or deployed. DP-03.6.2 and all other optional-section renderers remain out of scope.

## 2. Verified baseline and historical fingerprints

`HEAD`, `origin/main` and `origin/HEAD` resolve to `b6be7391cc25856131cccc419a2c9d0c92b322e5`. The latest commit is the certified DP-03.5 checkpoint; no staged changes existed at preparation. The branch has no ahead/behind commits.

| Activity | Preserved historical source fingerprint |
|---|---|
| DP-03.5 certified checkpoint | `5463a1fe65312552eb8204326b489ebed7cade84fb0272dabc1029aaaa644cc5` |
| DP-03.6.0.1 | `1d439d8dbea7de3c7a9b79d0731331722d935145e810f493a5282193027164be` |
| DP-03.6.0.1-R1 | `d1b485a0a07250bd54050e26f28ca0a75e4c569caefbe16c9f2e2eaeef380758` |
| DP-03.6.1 | `acf9b24ce4dd2f6b196ca151f699159832f13f44764638826928a038d25daff3` |
| DP-03.6.1-R1 | `ab4164f713eba56c6d8a6295d0bca09363db676ed6cc114e85cd272b97cad4ea` |
| R1 evidence refinement | `055f4b199109c3757cd70946fa511aceba6927b2368945b7a38eadaed2c56bec` |

These fingerprints refer to their respective historical source states. Later authorized changes to shared files and acceptance registers are not grounds to rewrite those fingerprints. The current proposed source state is separately identified by the consolidated manifest in section 13.

## 3. Consolidated authorized scope

The proposed checkpoint includes only the following authorized deltas from the certified baseline:

- **DP-03.5-CERT:** post-deployment certification documentation and its current status/roadmap carry-forward. DP-03.5 production implementation already belongs to the certified baseline.
- **DP-03.6.0:** architecture/design reconciliation and its 55-criterion acceptance register; no optional renderer was introduced by this design activity.
- **DP-03.6.0.1 and R1:** Ajv 8.20.0 development dependency, Personal File machine-schema and runtime-validator reconciliation, legacy Personal History rejection, partial-date finalization, unit coverage and historical manifests/reports.
- **DP-03.6.1:** character-independent Personal History renderer, its integration and CSS, synthetic development-only Mara fixture, unit/functional/accessibility coverage, review tooling and phase documentation.
- **DP-03.6.1-R1:** reusable Datapad Media Viewer, Datapad/ObjectViewer integration, responsive styling, lifecycle/functional/accessibility coverage and phase documentation.
- **R1 evidence refinement:** revised development-only photo references, isolated capture tooling, review gallery, evidence report and historical refinement manifest.
- **DP-03.6.1-CERT:** synchronized acceptance records, approved presentation standards, current implementation/roadmap/debt status, this report and the consolidated source manifest.

The complete proposed file-by-file inventory, activity, classification, SHA-256 and inclusion justification is in [PERSONAL_ARCHIVES_DP361_CONSOLIDATED_CERTIFICATION_MANIFEST.txt](./PERSONAL_ARCHIVES_DP361_CONSOLIDATED_CERTIFICATION_MANIFEST.txt). It contains 37 hashed source entries; the report and manifest are the other two proposed files.

## 4. Product-owner approval synchronization

On 2026-12-18, the product owner explicitly approved the final visual presentation of Personal History and the Datapad Media Viewer and accepted the refined evidence. The following visual criteria are therefore accepted:

- `DP361-PO-001` — desktop Personal History presentation.
- `DP361-PO-002` — mobile portrait Personal History presentation.
- `DP361-PO-004` — historical records, dates and inline media presentation.
- `DP361-R1-PO-001` — desktop thumbnails and enlarged photograph presentation.
- `DP361-R1-PO-002` — mobile portrait thumbnails and enlarged photograph presentation.
- `DP361-R1-PO-003` — mobile landscape viewer presentation.

The approvals do **not** accept mobile-landscape functionality, scroll/focus restoration or hardware interaction, or any physical-device criterion. The acceptance registers retain those as pending.

## 5. Acceptance reconciliation

| Activity/register | Total | Engineering/repository accepted | Product-owner accepted | Pending |
|---|---:|---:|---:|---:|
| DP-03.5 consolidated inventory | 129 | 121 | 0 | 8 |
| DP-03.6.0 architecture | 55 | 54 | 1 architecture acceptance | 0 |
| DP-03.6.0.1 contract reconciliation | 41 | 40 | 1 data-contract acceptance | 0 |
| DP-03.6.0.1-R1 finalization | 10 | 9 | 1 final-acceptance criterion | 0 |
| DP-03.6.1 Personal History | 55 | 50 | 3 visual acceptances | 2 |
| DP-03.6.1-R1 Media Viewer | 19 | 14 | 3 visual acceptances | 2 |
| **Combined** | **309** | **288** | **9** | **12** |

The DP-03.6.0.1 register previously had an inconsistent header count. Its individual criteria reconcile to 40 engineering criteria plus one accepted product-owner criterion (41 total). R1 adds nine engineering criteria plus one accepted final-acceptance criterion (10 total). The corrected register now records 51 accepted across those two activities, with none pending.

The 12 remaining criteria are exactly:

| Criterion | Pending requirement | Recommended disposition |
|---|---|---|
| `DP035-AC-056` | Approve desktop Personal Dossier presentation. | Keep pending; obtain explicit Dossier visual approval. |
| `DP035-AC-057` | Approve mobile portrait Personal Dossier presentation. | Keep pending; obtain explicit Dossier visual approval. |
| `DP035-AC-058` | Approve mobile-landscape functional compatibility. | Keep pending; review the functional-compatible layout, not desktop-equivalent density. |
| `DP035-AC-059` | Approve portrait and data-status presentation. | Keep pending; obtain explicit Dossier/status presentation approval. |
| `DP035-AC-060` | Approve physical-device interaction and responsive behavior. | Keep pending. The accepted schedule defers populated-Dossier device review to DP-03.7 and consolidated experience review to DP-03.9; the deferral does not pass this criterion. |
| `DP035-R1-AC-024` | Approve DP-03.5-R1 visual review. | Keep pending; review its own approved R1 evidence. |
| `DP035-R2-AC-031` | Approve DP-03.5-R2 readability presentation. | Keep pending; review its own approved R2 evidence. |
| `DP035-R21-AC-014` | Approve DP-03.5-R2.1 structured-list presentation. | Keep pending; review its own approved R2.1 evidence. |
| `DP361-PO-003` | Approve mobile-landscape functional compatibility for Personal History. | Keep pending; review functional evidence and obtain explicit owner acceptance. No DP-03.6.1 device deferral is recorded. |
| `DP361-PO-005` | Approve physical-device Personal History experience. | Keep pending; request an explicit device-review decision or approved deferral. |
| `DP361-R1-PO-004` | Approve scroll/focus restoration and hardware behavior. | Keep pending; resolve the explicit automation gaps in section 7, then obtain explicit interaction acceptance. |
| `DP361-R1-PO-005` | Approve physical-device Media Viewer experience. | Keep pending; request an explicit device-review decision or approved deferral. |

The DP-03.5 populated-Dossier device-validation deferral is the only explicit physical-device schedule acceptance carried here. It does not silently extend to the new Personal History or Media Viewer criteria.

## 6. Approved presentation standards

The approved, section-specific standards are recorded in [PERSONAL_ARCHIVES_ARCHITECTURE.md](./PERSONAL_ARCHIVES_ARCHITECTURE.md):

- Biographical narrative precedes structured historical records; event ordering remains authored order.
- Approved partial-date formats remain unchanged and never invent omitted components.
- Existing typography and record separation remain.
- Historical thumbnails are bounded at 160 x 120 CSS pixels on desktop and 120 x 100 CSS pixels on mobile portrait.
- Source aspect ratios are preserved; the enlargement indicator is visible and accessible.
- The reusable Datapad Media Viewer uses the full usable screen, a near-black background, centred contain-style scaling and an upper-right close control.
- Physical housing remains present; the underlying application interface is concealed.
- Closing restores Personal History scroll and initiating keyboard focus.

These historical thumbnail dimensions are not universal future media requirements. Other section integrations retain presentation flexibility subject to their own design review.

## 7. Engineering evidence reconciliation

| Behavior | Evidence and limits |
|---|---|
| Desktop/mobile thumbnail bounds | Functional assertions cover desktop (Desktop Chromium) and mobile portrait (Mobile Chromium). |
| Viewer screen containment and image ratio | CSS places the viewer within the application screen and uses contain-style scaling; visual captures show desktop, mobile portrait, landscape and text scaling. The mobile functional test checks a non-empty viewer box, not a full set of exact screen-bound coordinates. |
| Scroll restoration | Automated Desktop Chromium test verifies exact scroll value at unchanged geometry. Equivalent mobile restoration is not explicitly asserted. |
| Focus restoration | Desktop lifecycle test verifies the initiating thumbnail receives focus after Escape. Accessibility coverage verifies initial focus on the close control. |
| Modal accessibility | Axe checks cover representative Desktop Chromium and Mobile Chromium Personal History/Media Viewer views; six-project suite remains intact. |
| Escape and hardware Home | Desktop functional tests verify Escape closes the viewer and Home returns to the application overview. |
| Datapad dismissal | The integration closes/clears viewer state on dismissal in code. Dismissal while an image load is pending is not explicitly tested. |
| Repeated open/close | The Desktop Chromium lifecycle test closes with the close control and opens again before Home. Rapid/re-entrant sequences are not covered. |
| Orientation preservation | `DatapadApp` delegates resize to the open viewer. No automated test explicitly rotates while the viewer is open and asserts equivalent record/state restoration. |
| Media failure and fallback | Refined capture 008 routes the actual fixture image to HTTP 404 and shows the accessible fallback. This is explicit visual-capture evidence, separate from `npm test`. |
| Stale image callbacks | `DatapadMediaViewer` increments a request identifier and ignores callbacks from stale requests. No test explicitly completes/error-calls an image after close or a newer selection. |
| No extra retrieval/reconstruction restart | Viewer ownership and call paths do not request character data or start reconstruction; no dedicated network/reconstruction assertion covers repeated viewer lifecycle actions. |
| Personal Dossier preservation | Dossier renderer and contract were not redesigned; complete regression exercises the existing Personal Dossier behavior. |
| Scrapbook independence | The Media Viewer is owned separately by `DatapadApp`; `ObjectViewer` remains the outer owner and delegates. Existing Scrapbook regression remains in the full suite; no new cross-owner lifecycle test was added. |
| Schema version and legacy representation | Schema remains version 1. Runtime and machine-schema unit tests reject the legacy top-level Personal History status collection and validate the narrative/events form. |

The code-level behaviors above are not represented as manual product-owner acceptance. The missing automated lifecycle cases are tracked as `DP361-CERT-001` in [TECHNICAL_DEBT.md](./TECHNICAL_DEBT.md). This is a verification gap, not an observed production defect. Do not change the production design or certified CI-03 infrastructure to close it. Resolve before accepting the interactive/physical-device criteria.

## 8. Configured skip reconciliation

| Activity baseline | Unit passes | Playwright passes | Configured skips |
|---|---:|---:|---:|
| DP-03.5 | 136 | 400 | 224 |
| DP-03.6.0.1-R1 | 150 | 400 | 224 |
| DP-03.6.1 | 152 | 406 | 236 |
| DP-03.6.1-R1 | 152 | 411 | 255 |

The 19-skip increase from DP-03.6.1 to R1 is entirely additional project guards:

| Test | Applicable project(s) | Guarded projects | Added skips |
|---|---|---|---:|
| `DP0361-R1-101` Media Viewer Escape/focus lifecycle | Desktop Chromium | Edge, Desktop Firefox, Desktop WebKit, Mobile Chromium, Mobile WebKit | 5 |
| `DP0361-R1-102` close control and hardware Home | Desktop Chromium | Edge, Desktop Firefox, Desktop WebKit, Mobile Chromium, Mobile WebKit | 5 |
| `DP0361-R1-103` mobile thumbnail/viewer containment | Mobile Chromium | Desktop Chromium, Edge, Desktop Firefox, Desktop WebKit, Mobile WebKit | 5 |
| `DP0361-R1-A11Y` Media Viewer accessibility | Desktop Chromium, Mobile Chromium | Edge, Desktop Firefox, Desktop WebKit, Mobile WebKit | 4 |
| **Total** |  |  | **19** |

No previously passing test was removed or made inapplicable. All six browser projects remain configured. The only regression assertion adjustment was the strict-locator correction described in section 9; the visibility expectation was retained. No semantic expectation, retry, timeout, browser project or worker setting was changed to obtain a pass.

## 9. Complete local regression

The certified command is `npm test`. The first full run exposed two failures in `DP0361-101` (Desktop Chromium and Mobile Chromium): Playwright strict mode rejected a visibility locator because the refined representative-photo fixture now contains four image elements. The assertion was corrected to check visibility of the first matching image; its semantic requirement was not weakened. Both targeted executions then passed.

The complete rerun result is **152 unit passes; 411 Playwright passes; 255 configured skips; zero failures across all six browser projects**. Standard `npm test` runs functional, integration, accessibility and `visual.spec.js` tests; it does not run the screenshot-generating `tests/visual/candidates.spec.js`.

The explicit R1 visual-capture run remains separate from standard regression. Its prior report records 76 passes and 72 configured skips. No visual baselines were regenerated or accepted during certification preparation.

## 10. Visual evidence and representative photography

The accepted gallery references the exact `r1e-refined-final` run and lists these ten preserved captures:

1. `dp0361-r1-vr-001-desktop-thumbnails.png`
2. `dp0361-r1-vr-002-desktop-enlarged.png`
3. `dp0361-r1-vr-003-mobile-thumbnails.png`
4. `dp0361-r1-vr-004-mobile-enlarged.png`
5. `dp0361-r1-vr-005-mobile-landscape-enlarged.png`
6. `dp0361-r1-vr-006-landscape-containment.png`
7. `dp0361-r1-vr-007-portrait-containment.png`
8. `dp0361-r1-vr-008-broken-media.png`
9. `dp0361-r1-vr-009-restored-record.png`
10. `dp0361-r1-vr-010-viewer-text-scale-200.png`

The current review server served the R1 gallery and all ten image URLs returned HTTP 200:

- Gallery: `http://127.0.0.1:4178/dp361-r1-review/`
- Personal History review: `http://127.0.0.1:4178/dp361-review/`
- Startup if no server is running: `npm run review:dp361`

The gallery was already serving the refined run during verification; no conflicting server was started. The review process must be restarted after changes to its server/gallery source. If port 4178 is already occupied, use the existing server rather than launching a duplicate.

The four existing Scrapbook photo assets used by the development-only Mara fixture were browser-measured from the active review origin:

| Asset | Verified dimensions | Representation |
|---|---:|---|
| `assets/scrapbook/photos/meet-and-greet-original.webp` | 1672 x 941 | Bright landscape |
| `assets/scrapbook/photos/nikolai-original.webp` | 1254 x 1254 | Square |
| `assets/scrapbook/photos/via-original.webp` | 1448 x 1086 | Landscape |
| `assets/scrapbook/photos/vex-original.webp` | 1448 x 1086 | Dark landscape |

There is no suitable true portrait-oriented source photograph in the approved existing assets. No image was cropped, distorted, regenerated or modified to create one. Square and landscape assets preserve the required source ratios, but do not validate containment using a portrait-oriented source. Recommended future opportunity: use a genuinely portrait-oriented approved campaign photograph when one becomes available, without blocking the current visual acceptance or changing any existing artwork. The Mara fixture remains synthetic and establishes no campaign canon.

The older DP-03.6.1 and R1 reports retain their original acceptance snapshots. Their earlier “pending” statements are historical; the current acceptance registers and this consolidated reconciliation record the 2026-12-18 visual approvals. All prior captures remain preserved.

## 11. Production isolation and deployment boundary

| Check | Result |
|---|---|
| `data/characters.json` | Unchanged; `schemaVersion: 1`, empty `characters` array. |
| Vespor and Aura records | Unpublished; no production character record added. |
| Mara Kestrel | Development-only fixture, served by local review tooling only. |
| Fixture, gallery and review tooling | Outside the Pages deployment allowlist. |
| Generated visual evidence | Preserved under review/candidate paths; excluded from the Pages allowlist and proposed checkpoint. |
| Ajv | `8.20.0` is a development dependency; it is not imported by runtime validation. |
| Runtime validation | Dependency-free; machine schema remains version 1 and legacy Personal History representation remains rejected. |
| Pages allowlist | Unchanged: `index.html assets css data js`. |
| CI/CD | No certified workflow/configuration changes. |

No hosted regression, push or deployment was performed for this proposal. Historical DP-03.5 hosted and Pages evidence remains recorded in its certification report.

## 12. Protected worktree and exclusions

The following existing changes were preserved and excluded from the proposed checkpoint:

- Modified `assets/datapad/characters/Vespor/portrait.webp` (current SHA-256 `df08914931ff087cbd27a41286d635bd51d095e81c24454868b8c45dca6ee288`).
- Unrelated untracked Aura artwork: `assets/datapad/characters/aura/emblem.webp` (SHA-256 `7e95d4cf1f95f12faa0e6f9f6ce07ea9f01e678083ff11c0edcdf736f82df03e`) and `assets/datapad/characters/aura/portrait.webp` (SHA-256 `d112d59b4c2ad64ccce17719d9320fcafb7e02feb802d459c93ed649168e98a0`).
- Unrelated DP-03.2/DP-03.3 diagnostics and review artifacts under `ci-artifacts/`, including `capture-dp033.cjs`, `serve-dp033-review.cjs` and existing text/source snapshots.
- Historical `visual-candidates/dp033-character-directory/` evidence and all generated visual evidence.
- Any other unrelated or unauthorized working-tree files.

The portrait and Aura hashes above are recorded only to show preservation; none is in the manifest. No protected files were reverted, deleted, staged or overwritten. The proposed inventory includes only the 37 manifested authorized source/documentation files plus this report and its manifest. The report and manifest are excluded from the source-hash list to avoid a circular self-reference.

## 13. Consolidated source manifest and fingerprint

- Manifest: [PERSONAL_ARCHIVES_DP361_CONSOLIDATED_CERTIFICATION_MANIFEST.txt](./PERSONAL_ARCHIVES_DP361_CONSOLIDATED_CERTIFICATION_MANIFEST.txt)
- Hashed entries: 37.
- Hash algorithm: SHA-256 over current working-tree source bytes; not staged Git blobs.
- Manifest fingerprint: `5a80e49c1e754527220108f1c421f5e8f8a2f6994536d40c2200ae4453923e00`.
- Verification: 37 entries checked; **zero source-hash mismatches**.
- Proposed checkpoint inventory: 39 files total (37 manifest entries plus the report and manifest).

Historical phase manifests/fingerprints remain preserved as evidence of earlier implementation states. Their source bytes are not silently rewritten to match this consolidated state.

## 14. Recommended checkpoint

**Suggested commit message:** `feat(datapad): add Personal History and reusable media viewer`

This is a proposal only. No file was staged or committed. The source manifest and report form part of the 39-file proposed inventory; protected portrait/Aura changes, unrelated diagnostics, historical visual candidates and generated captures do not.

## 15. Conditional certification disposition

**Recommended:** authorize the proposed engineering/documentation checkpoint only after product-owner review of the exact 39-file inventory and manifest. This is not final Personal Archives experience certification. Keep all 12 product-owner criteria pending as enumerated above, and retain `DP361-CERT-001` as an open verification item before interactive/physical-device acceptance.

The product-owner visual approval is recorded accurately; no interactive, physical-device, deployment or campaign-content acceptance is inferred. DP-03.6.2 remains unstarted. `CWN-KI-001` remains Open — Accepted Non-Blocking Risk; unrelated debt remains unchanged.

## 16. Remaining limitations and blockers

- Twelve product-owner acceptance criteria remain pending, including the DP-03.5 accepted device-review scheduling deferral.
- Explicit Media Viewer lifecycle automation is incomplete for mobile exact-scroll restoration, open-during-orientation-change, pending/stale image callbacks after close/dismissal, rapid repeated transitions and proving no extra retrieval/reconstruction.
- No true portrait-oriented representative source photograph is available.
- The checkpoint is uncommitted and has not received authorization to push or deploy. Hosted verification at a future authorized checkpoint remains outstanding.
- No DP-03.6.2 or other optional-section renderer is authorized by this preparation.

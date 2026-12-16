# Personal Archives DP-03.5-R2 Acceptance Register

## Status

- Consolidated R2 and R2.1 acceptance: 43/45 PASS; 2 product-owner criteria remain PENDING.
- Engineering acceptance: 43/43 PASS (30 R2 and 13 R2.1).
- Product-owner visual acceptance: `DP035-R2-AC-031` and `DP035-R21-AC-014` remain PENDING.
- Outstanding DP-03.5 and DP-03.5-R1 product-owner criteria remain pending.
- Structured specialization and affiliation lists are authorized R2.1 refinements and are engineering-complete; they do not change product-owner acceptance status.

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP035-R2-AC-001 | Existing portrait dimensions are documented. | PASS | Previous grid used 10rem/portrait; R2 targets 12rem desktop and retains 9.5rem mobile preset. |
| DP035-R2-AC-002 | Desktop portrait targets responsive 12rem. | PASS | Desktop primary grid uses `minmax(8rem,12rem)` and portrait fills the column. |
| DP035-R2-AC-003 | Portrait proportions remain unchanged. | PASS | Square region and `object-fit: contain` remain unchanged. |
| DP035-R2-AC-004 | Mobile portrait sizing remains appropriate. | PASS | Existing 9.5rem mobile portrait rule remains intact. |
| DP035-R2-AC-005 | Field labels use 0.75rem. | PASS | `--dossier-field-label-size: 0.75rem`. |
| DP035-R2-AC-006 | Field values use 0.875rem. | PASS | `--dossier-field-value-size: 0.875rem`. |
| DP035-R2-AC-007 | Summary title uses 0.75rem. | PASS | `--dossier-summary-title-size: 0.75rem`. |
| DP035-R2-AC-008 | Summary body uses 0.875rem. | PASS | `--dossier-summary-body-size: 0.875rem`. |
| DP035-R2-AC-009 | Existing line heights are preserved. | PASS | 1.35, 1.45, 1.35 and 1.55 remain unchanged. |
| DP035-R2-AC-010 | Existing families, weights and colours remain. | PASS | Existing ui-monospace family and approved text/status colours remain. |
| DP035-R2-AC-011 | Specializations render individually. | PASS | Semantic `<ul role="list"><li>` values use the reusable `.datapad-structured-list` styling and visible square markers. |
| DP035-R2-AC-012 | Affiliations render individually. | PASS | Semantic `<ul role="list"><li>` values use the reusable `.datapad-structured-list` styling and visible square markers. |
| DP035-R2-AC-013 | Alias presentation remains compact. | PASS | Aliases remain comma-separated text. |
| DP035-R2-AC-014 | Collection ordering and statuses remain intact. | PASS | Source-array order and explicit status envelopes remain authoritative. |
| DP035-R2-AC-015 | Collection presentation is semantically accessible. | PASS | Native `<ul>`/`<li>` semantics, explicit list role and six accessible list items are verified by the focused functional test. |
| DP035-R2-AC-016 | Long and Unicode values wrap correctly. | PASS | Each item uses 12px start padding with an absolutely positioned marker and `overflow-wrap: anywhere`, preserving hanging indentation. |
| DP035-R2-AC-017 | Desktop content remains contained. | PASS | R2 focused desktop and full Playwright coverage passed. |
| DP035-R2-AC-018 | Mobile portrait content remains contained. | PASS | Existing mobile fixture and R2 capture coverage passed. |
| DP035-R2-AC-019 | Mobile landscape content remains contained. | PASS | R2 capture and existing responsive coverage passed. |
| DP035-R2-AC-020 | 200% text scaling remains supported. | PASS | R2 containment test and 200% captures passed. |
| DP035-R2-AC-021 | Independent scrolling remains functional. | PASS | Existing and R2 scrolling assertions passed. |
| DP035-R2-AC-022 | Scrollbar styling remains unchanged. | PASS | Track, thumb, hover, active and 0.5rem width are unchanged. |
| DP035-R2-AC-023 | Portrait fallback behaviour remains correct. | PASS | Missing and broken portrait fixtures remain present. |
| DP035-R2-AC-024 | Navigation and reconstruction remain unchanged. | PASS | No controller or reconstruction code changed. |
| DP035-R2-AC-025 | Production Character Directory remains empty. | PASS | `data/characters.json` remains unchanged and empty. |
| DP035-R2-AC-026 | Representative portrait asset remains unchanged. | PASS | Temporary portrait SHA-256 remains `DF08914931FF087CBD27A41286D635BD51D095E81C24454868B8C45DCA6EE288`. |
| DP035-R2-AC-027 | Historical visual evidence remains unchanged. | PASS | Standard suite and explicit captures left tracked candidates unchanged. |
| DP035-R2-AC-028 | Existing and new regression coverage passes. | PASS | 136 unit; 399 Playwright; 219 skips; zero failures. |
| DP035-R2-AC-029 | Updated runtime visual evidence is available. | PASS | Explicit capture 54 passed, 50 skipped, zero failures; R2 gallery route. |
| DP035-R2-AC-030 | Documentation and fingerprint are updated. | PASS | [DP035_R2_LOCAL_SOURCE_MANIFEST.txt](./DP035_R2_LOCAL_SOURCE_MANIFEST.txt), 40 entries, fingerprint `7b1fcbccb833d425423a8e92a1005ffeec33425ed19650176c2139191aa7edfe`. |
| DP035-R2-AC-031 | Product-owner visual acceptance remains pending. | PENDING | No visual approval is inferred from automation. |

## DP-03.5-R2.1 acceptance register

The original 31 DP035-R2 criteria above are preserved without removal or renumbering. The authoritative 14 R2.1 criteria are recorded below with their original identifiers and wording.

| ID | Acceptance criterion | Status | Evidence |
|---|---|---|---|
| DP035-R21-AC-001 | Reusable structured-list presentation is implemented. | PASS | Renderer applies `.datapad-structured-list`; reusable CSS is in `css/datapad.css`. |
| DP035-R21-AC-002 | Approved square marker styling is implemented. | PASS | Solid 4 × 4px square, `#4f91a1`, with 12px text indentation. |
| DP035-R21-AC-003 | Specializations and affiliations use the shared presentation. | PASS | Both semantic collection lists receive the reusable class in the shared renderer. |
| DP035-R21-AC-004 | Wrapped values maintain hanging indentation. | PASS | List items use 12px inline-start padding; the absolutely positioned marker and `overflow-wrap: anywhere` preserve the text inset. Desktop affiliation capture demonstrates wrapped entries. |
| DP035-R21-AC-005 | Accessible list semantics are preserved. | PASS | Renderer emits `<ul role="list"><li>`; targeted tests verify list and list-item roles on desktop and mobile Chromium. |
| DP035-R21-AC-006 | Data-status presentation remains unchanged. | PASS | Existing available/incomplete/withheld status rendering is unchanged; R2 regression evidence remains applicable. |
| DP035-R21-AC-007 | Aliases remain comma-separated. | PASS | Alias rendering remains unchanged in the shared renderer; existing R2 regression evidence remains applicable. |
| DP035-R21-AC-008 | Desktop and mobile content remain contained. | PASS | Existing R2 desktop/mobile containment criteria and regression evidence remain applicable; targeted desktop and mobile list checks pass. |
| DP035-R21-AC-009 | 200% text scaling remains supported. | PASS | Targeted `DP035-R2-002` check applies 200% text scaling and verifies content containment. |
| DP035-R21-AC-010 | Existing approved presentation remains unchanged. | PASS | Change is limited to shared list marker styling and markup class; item spacing, typography, scrollbars, and other approved presentation remain unchanged. |
| DP035-R21-AC-011 | Targeted verification passes. | PASS | Focused functional run: 2 applicable tests passed on Desktop Chromium and Mobile Chromium; 10 project-guard skips. |
| DP035-R21-AC-012 | Updated runtime visual evidence is available. | PASS | Four desktop/mobile captures are linked below; focused visual run: 2 passed and 2 project-guard skips. |
| DP035-R21-AC-013 | Documentation and source fingerprint are updated. | PASS | This register and the R2 implementation report are updated; 40-entry source manifest fingerprint is `7b1fcbccb833d425423a8e92a1005ffeec33425ed19650176c2139191aa7edfe`. |
| DP035-R21-AC-014 | Product-owner visual acceptance remains pending. | PENDING | No product-owner visual approval was provided or inferred from engineering evidence. |

### R2.1 specification evidence

| Approved property | Verification |
|---|---|
| Specializations and affiliations use semantic lists | Renderer emits `<ul role="list"><li>` for both fields; `DP035-R2-002` verifies both lists and six list items. |
| Marker shape and dimensions | Reusable `.datapad-structured-list > li::before` is a square with `4px` width and height and no corner radius. |
| Marker colour | `--datapad-structured-list-marker` computes to `#4f91a1` (`rgb(79, 145, 161)`). |
| Indentation and hanging wraps | Items use `12px` start padding; the absolutely positioned marker does not enter the text flow, and `overflow-wrap: anywhere` retains the text inset on wrapped lines. |
| Item spacing and typography | `0.18rem` adjacent-item spacing remains; list items inherit the existing dossier field-value typography. |
| Reusable Datapad styling | Both collection lists carry the shared `.datapad-structured-list` class; renderer and styles are not field-specific for marker presentation. |
| Runtime evidence | Desktop Specializations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-001-desktop-specializations.png); desktop Affiliations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-002-desktop-affiliations.png); mobile Specializations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-003-mobile-specializations.png); mobile Affiliations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-004-mobile-affiliations.png). These are in a new ignored run directory; historical candidate files were not overwritten. |

Focused Playwright checks passed on Desktop Chromium and Mobile Chromium (2 applicable passes; 10 project-guard skips). The visual-capture run passed on both applicable projects (2 passes; 2 project-guard skips). Generated captures are engineering evidence only; product-owner visual acceptance remains pending.

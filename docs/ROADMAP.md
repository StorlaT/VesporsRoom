# Roadmap

1. **Website foundation** — Static structure, documentation and empty campaign data.
2. **Core interaction engine** — Room rendering, normalized hotspots and shared object viewer.
3. **Apartment experience, responsive navigation and quality engineering** — Desktop/mobile modes and automated testing foundation.
4. **Datapad — Character card collection** — Confirmed character cards, biographies and statistics.
5. **Scrapbook — Campaign memories** — Page-turning scrapbook and confirmed photographs or keepsakes.
6. **Computer — Mission logs and archives** — Mission, contract, intelligence, contacts and faction views.
7. **City view — Advertisements and world-building** — Confirmed fictional locations and environmental records.
8. **Bed — Purpose to be determined** — Reserved for future confirmed use.
9. **Visual polish, comprehensive regression and exploratory testing** — Refined presentation and QA.

Automated testing accompanies every development phase. Phase 9 does not defer test implementation until the end of development.

## Definition of Done
- Acceptance criteria implemented and requirements documented.
- Applicable unit, functional, integration, accessibility and responsive tests added or updated.
- Existing regression suites executed and failures investigated.
- Desktop and mobile behavior validated.
- No unintended console errors or unhandled exceptions.
- Requirements traceability maintained.
- Documentation and assumptions updated.
- Visual changes reviewed by a human before approval.
- Human review and commit approval remain explicit external actions.

## VR-01 project identity migration
- VR-01A prepared the approved administrative migration from the former CitiesWithoutNumbers project identity to **Vespor's Room**.
- VR-01B completed the approved repository, package, website and documentation identity updates, genuine `/VesporsRoom/` regression coverage and migration certification; local/hosted regression, Pages deployment and migration engineering acceptance are recorded in `VR_01_PROJECT_IDENTITY_MIGRATION.md`.
- VR-01 was an administrative migration only; it did not change application behavior, artwork, campaign data or established phase and requirement identifiers.
- DP-03.4 was separately authorized on December 12, 2026; its engineering and product-owner review statuses are recorded in the DP-03.4 acceptance documentation.

## Phase 4 structure
- 4.0 Scrapbook asset preparation — completed by the campaign owner.
- 4.1 Core scrapbook engine — completed.
- 4.2 Physical scrapbook presentation — outer cover, rings, spine and physical material effects.
- 4.3 Animations and interactive enhancements — page turns, opening/closing motion and swipe gestures.
- 4.4 Final validation and documentation — comprehensive review and approved release readiness.

## Stage 7 stabilization and modernization
- 7.0 regression stabilization: in progress until the complete local suite passes; obsolete geometry and dialog expectations are to be documented only with verified evidence.
- 7.1 runtime modernization: Node.js 24/npm 11 are supported locally and in GitHub Actions.
- 7.2 cleanup: preserve the approved animation geometry and timing; remove only confirmed obsolete CSS and JavaScript.
- Stage 8 hosted and manual sign-off remain pending until an authorized commit and push and explicit human visual approval.

## DP-01 physical datapad housing
- DP-01.1 implemented the approved 1586×992 physical artwork shell separately from future screen applications.
- Datapad hotspot and hamburger navigation use the shared viewer lifecycle.
- The inactive screen is aligned with the artwork opening and Journey Lite retains the simplified 16:10 shell.
- DP-01.2 confirmed the apartment artwork is 1670×942 and synchronized desktop geometry to that native ratio.
- Independent home button artwork, illuminated indicators and character application UI remain out of scope.
- Final visual approval remains a human action.

## DP-02 digital application shell
- Standby, active and reset lifecycle implemented behind the shared datapad viewer.
- CSS-generated octagonal capacitive control uses standby, hover, focus, pressed and active states.
- Neutral home and informational archive views establish reusable navigation and digital design tokens.
- Journey and Journey Lite share one application state engine and preserve destinations across viewport transitions.
- Character dossiers, biometrics, NetLink, character databases and future screen effects remain deferred.

## DP-02.1 portrait Journey Lite
- Portrait orientation now uses a vertically oriented CSS housing with bottom-centred purple capacitive control.
- Landscape Journey Lite retains the horizontal left-rail concept.
- Application header and hardware control remain stationary while content scrolls natively.
- Shared application state and destination persist across portrait/landscape transitions.
- Deferred dossiers, biometrics, NetLink, character database and audio remain outside DP-02.1.

## DP-02.2 unified artwork housing
- All desktop, tablet and phone modes use `assets/datapad/datapad-housing.webp`.
- Portrait Journey Lite derives its geometry from a 90-degree counterclockwise artwork rotation.
- The CSS-generated Journey Lite housing and duplicate mobile control have been removed.
- One semantic capacitive control, one application instance and one physical housing remain.
- Character dossiers, biometric startup, NetLink and deferred screen effects remain outside scope.

## DP-02.3 responsive stylesheet consolidation
- Datapad CSS is separated into shared design, hardware, desktop, landscape and portrait sections.
- Desktop, portrait and landscape layout values are independently configurable through scoped custom properties.
- Desktop and portrait panel margins, header spacing and panel/navigation spacing have been stabilized.
- Unified portrait control geometry and symbol sizing no longer rely on duplicate rules or `!important` declarations.
- Further dossier, biometric, NetLink and character functionality remains deferred.

## DP-02.5 product-owner closure
- DP-02.5 was formally accepted on 2026-12-04 by product-owner authorization.
- Visual acceptance, physical-device acceptance and final certification gates are complete.
- Desktop, portrait and landscape datapad baselines are accepted.
- The phase is closed; DP-03 remains unstarted and requires separate explicit authorization.

## DP-03.0 Personal Archives requirements and architecture
- Requirements, architecture, character schema and implementation planning are documented without production implementation.
- Personal Archives prioritizes Character Directory, Personal Files and mandatory Personal Dossier before DP-04.
- Vespor and Aura are the initial character scope; NPC and additional player-character integration remain deferred.
- Existing Vespor portrait, emblem and nameplate assets require implementation-phase validation.
- Aura lacks an established Personal Archives artwork set.
- The approved implementation sequence is DP-03.1 through DP-03.10, followed by DP-04.

## DP-03.1 character data schema implementation and validation
- Machine-readable directory and Personal File JSON Schemas are implemented under `schemas/`.
- Reusable dependency-free validation utilities and diagnostics are implemented in `js/personal-archives-validator.js`.
- The production directory remains empty and schema-versioned; no Vespor or Aura campaign records are populated.
- Synthetic fixtures and unit tests cover statuses, subsections, integrity, artwork, boundaries and privacy-safe diagnostics.
- DP-03.1 remains implementation-complete pending product-owner acceptance and human regression review.

## DP-03.2 Personal Archives application shell
- The existing datapad operating system exposes one Personal Archives entry.
- The shell, application header, directory location, loading/empty/error states and lifecycle integration are implemented.
- Populated Character Directory rendering and Personal File navigation remain deferred to DP-03.3 and later phases.
- Product-owner visual acceptance remains pending; technical implementation is complete.

## DP-03.2.1 application navigation and responsive refinement
- Personal Archives uses persistent header, scrollable content and persistent footer layout.
- The bottom-left semantic Back control displays `‹ BACK` and uses at least a 44 × 44-pixel target.
- Existing hardware Home and datapad lifecycle behavior remain unchanged.
- Desktop, landscape and portrait evidence is captured; product-owner navigation acceptance remains pending.

## DP-03.2.3 persistent System Activity Layer
- Persistent operating-system status ownership is separated from replaceable application rendering.
- Centralized status labels, colours and animation mappings support current activity states and future configuration.
- Stationary desktop and compact responsive geometry is implemented with reduced-motion support.
- Identity, stationary-geometry and representative mobile browser tests accompany implementation.
- Product-owner visual acceptance remains pending before DP-03.2.4 or DP-03.3 authorization.

## DP-03.2.3.1-R1 responsive layout and activity synchronization remediation
- Portrait and narrow-portrait geometry, shared header ownership and 12px portrait content spacing are implemented.
- The shared portrait header uses a 5rem minimum height with content-driven growth and no rigid maximum height.
- Deterministic unit and functional synchronization tests cover loading withholding, success, genuine failures and stale cancellation.
- Targeted geometry passes in Desktop Chromium, Mobile Chromium and Mobile WebKit.
- The complete rerun passed 274 Playwright scenarios with 248 intentional skips and no reported failures.
- Increased-text, complete visual-evidence review and product-owner visual acceptance remain pending.

## DP-03.2.4 Digital Reconstruction Transition Engine
- A reusable, application-agnostic reconstruction engine is implemented and integrated with Personal Archives.
- The engine derives visual progress from System Activity lifecycle state and uses presentation readiness for final resolution.
- Complete unit and six-browser engineering verification passed.
- Product-owner desktop, Journey Lite and physical-device performance acceptance is complete.
- The next authorized implementation is DP-03.3 Character Directory.

## CWN-KI-001 hosted Desktop WebKit risk
- Historical evidence includes two isolated hosted Scrapbook navigation failures, eight passing local targeted executions, a subsequent passing hosted workflow and successful product-owner native Safari verification.
- These results do not resolve the later intermittent hosted Desktop WebKit reliability risk. Its current disposition remains Open — Accepted Non-Blocking Risk, as recorded in [KNOWN_ISSUES.md](./KNOWN_ISSUES.md) and the DP-03.4 certification.
- No production root cause is established for the hosted reliability risk, and no Scrapbook remediation is authorized.
- The documented reopening criteria remain active.

## DP-03.3 Character Directory
- The Character Directory implementation consumes the existing empty production character index.
- Publication filtering, display order, row rendering, Identity Mark fallback and selection intent are implemented.
- Personal File rendering remains deferred to DP-03.4.
- Engineering certification passed: 115 unit; 321 Playwright passes, 261 skips, zero failures.
- Product-owner desktop, mobile and physical-device visual acceptance was pending at the engineering checkpoint.

### DP-03.3 certification update
- On December 11, 2026, the product owner accepted VR-001 through VR-009, including desktop, mobile and physical-device review.
- Keyboard focus and scroll preservation were corrected after explicit authorization and verified in the targeted directory regression. Production Identity Mark artwork verification is deferred to DP-03.7 and DP-03.8.
- Final certification was conditional on the repository checkpoint and hosted regression and deployment verification at that checkpoint; the separate DP-03.4 authorization was subsequently supplied.

## DP-03.4 Personal File navigation
- Engineering implementation is complete: data-driven Personal File retrieval, validation, section navigation, responsive state preservation, Back restoration and accessible content boundaries extend the existing Personal Archives shell.
- DP-03.4 section presentation is explicitly provisional; full dossier and optional-section renderers remain deferred to DP-03.5 and DP-03.6.
- Preservation-safe local regression passed with 132 unit tests and 392 Playwright tests, 202 configured skips and zero failures. On December 13, 2026, the product owner confirmed all five manual criteria DP034-AC-046 through DP034-AC-050 complete using synthetic placeholder records; all 50 DP-03.4 criteria are satisfied. No visual baselines were regenerated or accepted.
- CWN-KI-001 is open as an accepted non-blocking hosted Desktop WebKit reliability risk, separate from the corrected Scrapbook synchronization defect.

## DP-03.5 Personal Dossier renderer
- Engineering implementation uses the existing validated Personal File model and dedicated Personal Dossier renderer.
- Desktop/wide, mobile portrait and responsive field presentation are implemented with status text and neutral portrait fallback.
- Standard local regression passed with 134 unit tests and 397 Playwright passes, 209 skips and zero failures.
- Explicit visual capture generated isolated runtime review evidence.
- Product-owner desktop, portrait, landscape and physical-device acceptance remains pending; no visual criteria are inferred from automation.
- Optional section renderers remain deferred to DP-03.6.

## DP-03.5-R1 visual refinement
- Realistic Mara Kestrel synthetic dossier evidence is available for review. Its development-only fixture temporarily references Vespor's portrait; this does not establish Mara's canonical appearance or publish a character record.
- Existing portrait dimensions and dossier typography remain unchanged.
- Shared native Datapad scrollbar tokens and platform fallbacks are implemented.
- Final local regression: 135 unit passes, 398 Playwright passes, 214 configured skips and zero failures.
- The R1 review gallery serves the retained 13-capture run; product-owner visual acceptance remains pending.

## DP-03.5-R2 information readability
- Desktop portrait targets a responsive 12rem square; mobile portrait sizing remains unchanged.
- Field labels, values and profile summary use the approved readability typography; unitless line heights remain unchanged.
- Specializations and affiliations render as accessible ordered lists; aliases remain compact text.
- Final local regression: 136 unit passes, 399 Playwright passes, 219 configured skips and zero failures.
- Explicit visual capture is available in the dedicated R2 gallery; product-owner visual acceptance remains pending.

## DP-03.5-R2.1 structured-list refinement
- Specializations and affiliations use semantic lists with visible 4 × 4px square cyan markers, 12px indentation, hanging wrapped text, unchanged item spacing and typography, and reusable Datapad styling.
- Focused desktop and mobile runtime verification passed; four generated captures remain isolated from historical visual evidence.
- The original 14 R2.1 acceptance criteria are preserved; 13 engineering criteria pass and `DP035-R21-AC-014` remains pending.
- Final complete local regression: 136 unit passes, 400 Playwright passes, 224 configured skips and zero failures across all six browser projects.

## DP-03.5-CERT consolidated certification preparation
- The 129-criterion inventory reconciles to 121 engineering passes and eight product-owner criteria pending: `DP035-AC-056` through `DP035-AC-060`, `DP035-R1-AC-024`, `DP035-R2-AC-031` and `DP035-R21-AC-014`.
- The baseline R2 fingerprint `7b1fcbccb833d425423a8e92a1005ffeec33425ed19650176c2139191aa7edfe` remains preserved as historical implementation evidence. The consolidated report records the certification manifest and proposed checkpoint inventory.
- Production character data remains empty; Mara Kestrel and all other fixtures remain development-only. CI/CD configuration and the production allowlist are unchanged.
- All eight product-owner visual and physical-device criteria remain pending. The product owner accepted deferring populated-Dossier device validation until DP-03.7, with consolidated experience validation during DP-03.9; the deployed shell and empty Character Directory may be reviewed after deployment. `DP035-AC-060` remains pending.
- Conditional checkpoint `b6be7391cc25856131cccc419a2c9d0c92b322e5` is pushed and local/remote `main` are aligned. Hosted regression run `49680588897` passed with 136 unit tests, 400 Playwright passes, 224 configured skips and zero failures; all six browser projects ran.
- Pages deployment run `49680588969` succeeded. Live changed JavaScript/CSS and the empty production character index match the checkpoint; synthetic records and development tooling remain unpublished. The 129-criterion register remains at 121 engineering passes and eight product-owner criteria pending.
- The accepted populated-Dossier physical-device deferral to DP-03.7, with consolidated experience validation in DP-03.9, remains in effect; `DP035-AC-060` is still pending. Post-deployment certification details are in [PERSONAL_ARCHIVES_DP035_CERTIFICATION_PREPARATION.md](./PERSONAL_ARCHIVES_DP035_CERTIFICATION_PREPARATION.md).
- DP-03.6 has not begun and remains subject to separate authorization.
- See [PERSONAL_ARCHIVES_DP035_CERTIFICATION_PREPARATION.md](./PERSONAL_ARCHIVES_DP035_CERTIFICATION_PREPARATION.md) for the consolidated evidence, limitations and authorization conditions.

## DP-03.6.0 Shared Section Architecture and Design Reconciliation
- The architecture assessment verified the existing Datapad shell, Personal Archives controller/repository boundary, character schema and runtime validator, Personal Dossier renderer, section navigation, reconstruction lifecycle, scrollbar and structured-list presentation.
- The detailed machine JSON Schema, runtime validator and documentation for Personal History do not currently agree on its object-versus-array shape; this is documented as a separate schema reconciliation dependency.
- The seven optional sections are reconciled against their intended experience and existing data model. Personal History is recommended as DP-03.6.1.
- Shared candidate components are limited to demonstrated needs: section heading shell, narrative, field group, record collection, date, status/empty state and optional media patterns.
- Renderer integration preserves controller-owned navigation, record retrieval and validation, Datapad shell ownership and presentation readiness.
- No optional-section renderer, speculative shared runtime component, schema change, artwork change or Scrapbook change was implemented.
- The DP-03.6.0 register is in [PERSONAL_ARCHIVES_DP0360_ACCEPTANCE.md](./PERSONAL_ARCHIVES_DP0360_ACCEPTANCE.md); the full assessment is in [PERSONAL_ARCHIVES_DP036_ARCHITECTURE_RECONCILIATION.md](./PERSONAL_ARCHIVES_DP036_ARCHITECTURE_RECONCILIATION.md).
- Product-owner architecture acceptance is complete. DP-03.6.1 implementation remains separately unstarted and requires later authorization.

## DP-03.6.0.1 Character Data Contract Reconciliation
- DP-03.6.0 architecture reconciliation is accepted. The incremental implementation approach remains authoritative.
- Personal History machine-schema, runtime and documentation representations are reconciled without changing schema version `1`.
- The machine schema now describes detailed competencies, augmentations, equipment, connections, personal notes and photographs.
- Runtime validation now covers the corresponding optional fields, partial dates and technical specification objects.
- Ajv is a development-only JSON Schema 2020-12 test dependency; production JavaScript remains dependency-free for character validation.
- Complete regression passes with 144 unit tests, 400 Playwright passes, 224 configured skips and zero failures across six projects.
- The reconciliation is documented in [PERSONAL_ARCHIVES_DP03601_IMPLEMENTATION_REPORT.md](./PERSONAL_ARCHIVES_DP03601_IMPLEMENTATION_REPORT.md) and [PERSONAL_ARCHIVES_DP03601_ACCEPTANCE.md](./PERSONAL_ARCHIVES_DP03601_ACCEPTANCE.md).
- DP-03.6.0.1-R1 finalizes legacy removal and exact partial-date combinations. Legacy Personal History support is rejected, and only complete, year/month, year-only, month/day and month-only dates are accepted.
- Product-owner general and R1 acceptance is complete.
- R1 verification passes with 150 unit tests, 400 Playwright passes, 224 configured skips and zero failures.
- No optional section renderer, character record, artwork or cross-character navigation was implemented.
- Product-owner data-contract acceptance is complete. DP-03.6.1 implementation is authorized.

## DP-03.6.1 Personal History implementation
- Mara Kestrel is used only as a development-only representative fixture.
- A character-independent Personal History renderer presents narrative paragraphs and authored historical records.
- Complete and partial dates use the approved deterministic format; no omitted component is fabricated.
- Event photographs preserve aspect ratio and use local inaccessible-media fallback through compact thumbnails and the reusable Datapad Media Viewer.
- Complete DP-03.6.1-R1 regression passes with 152 unit tests, 411 Playwright passes, 255 configured skips and zero failures across six projects.
- Visual evidence and a local Mara review entry are documented in [PERSONAL_ARCHIVES_DP361_IMPLEMENTATION_REPORT.md](./PERSONAL_ARCHIVES_DP361_IMPLEMENTATION_REPORT.md).
- Product-owner desktop, portrait, landscape and physical-device experience acceptance remains pending.

## DP-03.6.1-R1 Historical Photography and Datapad Media Viewer
- Inline historical photographs are compact interactive thumbnails: 160 × 120 CSS pixels maximum on desktop and 120 × 100 on mobile portrait.
- A reusable Datapad Media Viewer preserves housing, contains the photograph with `object-fit: contain`, and restores exact Personal History scroll/focus on close.
- Escape closes only the viewer; physical Home closes the viewer and navigates Home; Datapad dismissal clears all media state.
- Complete local regression passes with 152 unit, 411 Playwright, 255 skips and zero failures.
- Ten isolated R1 captures are available in `visual-candidates/generated/2026-12-17T19-48-39-832Z-1153872-3nl17q/`.
- Product-owner R1 visual and physical-device acceptance remains pending.
- Review evidence refinement preserves complete housing, representative existing photographs, original-resolution gallery presentation and actual broken-media demonstration.

## Portrait-first mobile experience policy
- The approved project-wide portrait-first policy is registered in [PROJECT_RESPONSIVE_EXPERIENCE_POLICY.md](./PROJECT_RESPONSIVE_EXPERIENCE_POLICY.md).
- Desktop remains the primary optimized experience; mobile portrait is the primary mobile experience.
- Mobile landscape remains a functional compatibility viewport, not a desktop-equivalent composition target.
- Adaptive fullscreen Datapad presentation remains deferred; DP-03.5-R3 is not authorized.

## DP-03.9 Personal Archives consolidated acceptance
- DP-03.9 remains the consolidated acceptance phase for the completed Personal Archives experience.
- The five DP-03.4 manual criteria were accepted on December 13, 2026, and are not deferred to DP-03.9.
- DP-03.5 and DP-03.6 content renderers and DP-05 screen effects remain separately scoped and require their own authorization.

## CI-03 CI/CD infrastructure modernization
- CI-03.1 audit and architecture specification were completed and accepted.
- CI-03.2 implementation separates ordinary regression from explicit visual capture, adds attempt-specific Pages artifact identity, and pins reviewed Node-24 action releases.
- CI-03.2 is committed at `f6cf07373f3e5063ddac25507737551baf807247`.
- CI-03.3 hosted regression `49348411426` passed with 132 unit, 392 Playwright passes, 202 skips and zero failures. Pages run `49348411392` passed attempt 1 and its one controlled attempt-2 rerun.
- DP034-TD-001, VR-TD-002 and VR-TD-003 are closed; CWN-KI-001 remains open as an accepted non-blocking risk outside CI-03 remediation.
- The successful owner-dispatched Pages verification of checkpoint `0117622a` completes DP-03.4 deployment certification. The earlier failed deployment and controlled retry remain preserved.
- DP-03.5 engineering is complete and in consolidated certification preparation; product-owner acceptance remains pending. DP-03.6 remains unstarted and requires separate authorization.

## DP-03.6.1 consolidated certification preparation — 2026-12-18
- Final Personal History and Datapad Media Viewer visual presentation is approved; the authorized visual criteria are synchronized in the DP-03.6.1 acceptance registers.
- Engineering implementation remains within Personal History and its development-only review/capture tooling. No other optional renderer or future-phase work is authorized by this checkpoint.
- The proposed checkpoint is not committed, pushed or deployed. Product-owner interactive and physical-device criteria remain pending; see the consolidated certification report.
- `DP361-CERT-001` tracks explicit Media Viewer lifecycle automation gaps as open, non-blocking checkpoint risk. `CWN-KI-001` remains open and non-blocking.

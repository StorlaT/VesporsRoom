# DP-03.4 Personal File Navigation Acceptance

## Status
- Engineering acceptance: complete; preservation-safe local regression passed with 132 unit tests and 392 Playwright tests, 202 configured skips and zero failures.
- Product-owner acceptance: all five manual criteria DP034-AC-046 through DP034-AC-050 passed on December 13, 2026, using synthetic placeholder records. No additional visual refinement was requested.
- Scope: Personal File navigation and responsive architecture only. DP-03.5, DP-03.6 and campaign-data publication are excluded.
- Repository checkpoint: commit `0117622a6181bd01d6cb5254aee0bcf1172c94b4` is pushed to `origin/main`; its 37-file source fingerprint is `b63c6aecf1123cfded0a9dc37aab5b6da655660c720d97ff30320eaec717515b`.
- Hosted regression: the single regression workflow failed only on two accepted CWN-KI-001 Desktop WebKit Scrapbook cases. Pages deployment was later verified successfully from a separate owner-dispatched workflow; the earlier deployment failures and retry evidence remain recorded in the implementation report.

## Checkpoint and hosted outcome

- The 40-file checkpoint is committed and pushed; local `main` and `origin/main` align at `0117622a6181bd01d6cb5254aee0bcf1172c94b4`.
- Hosted unit, integration, accessibility and visual suites passed with their configured skips. Functional completed with 346 passed, 186 skipped and two Desktop WebKit Scrapbook failures (`REQ-SCRAPBOOK-102` and `REQ-SCRAPBOOK-103`) within the accepted CWN-KI-001 scope. The genuine `/VesporsRoom/` integration passed 12/12 across the six browser projects.
- Functional failure evidence and the combined report/visual artifact uploaded successfully. The regression workflow was not rerun and no Scrapbook remediation was initiated.
- The original Pages workflow and its one authorized failed-job retry both failed during deployment. A subsequent owner-dispatched Pages run, [49179861507](https://github.com/StorlaT/VesporsRoom/actions/runs/49179861507), completed successfully for the same checkpoint and produced one `github-pages` artifact. GitHub recorded a successful deployment, and the live title, index, five changed Personal Archives JS/CSS files and production character directory were independently verified against the checkpoint. Synthetic fixtures, review tooling, diagnostics, documentation and development metadata remain excluded from the hosted site. The initial failure and duplicate-artifact retry evidence are preserved; the new dispatch verifies publication but does not remediate the rerun-safety debt.
- All 50 DP-03.4 acceptance criteria, including the five product-owner-confirmed manual criteria, remain satisfied. The hosted outcomes do not alter the accepted manual criteria.

## Engineering acceptance register

| ID | Acceptance criterion | Status | Evidence |
|---|---|---|---|
| DP034-AC-001 | Published directory characters can be selected. | PASS | `DP-034-101`; controller selection unit tests |
| DP034-AC-002 | Only the selected individual record is retrieved. | PASS | Request-count assertions in `DP-034-101` and controller tests |
| DP034-AC-003 | Existing record validation is enforced. | PASS | Structural and selected-record integrity unit tests |
| DP034-AC-004 | Invalid character records cannot produce a successful Personal File. | PASS | Unsupported version, malformed, identifier and display-name mismatch tests |
| DP034-AC-005 | Personal File uses the existing Datapad application shell. | PASS | Functional navigation and existing shell regression |
| DP034-AC-006 | Character identity header is reusable. | PASS | Validated record-driven identity header; multiple synthetic record cases |
| DP034-AC-007 | Identity Mark fallback remains functional. | PASS | Broken Identity Mark functional fixture |
| DP034-AC-008 | Personal Dossier is the default section. | PASS | Controller and functional selection tests |
| DP034-AC-009 | Section ordering follows the approved specification. | PASS | Functional section-order assertion |
| DP034-AC-010 | Section availability is data-driven. | PASS | Fixtures with all sections and dossier-only/partial configurations |
| DP034-AC-011 | Selected section state is authoritative. | PASS | Controller section-state and invalid-selection unit tests |
| DP034-AC-012 | Reusable section content host is implemented. | PASS | Selected section content host and status preview contract |
| DP034-AC-013 | Desktop sidebar navigation functions correctly. | PASS | Personal File desktop functional coverage |
| DP034-AC-014 | Mobile landscape sidebar navigation functions correctly. | PASS | Responsive 844 × 390 browser coverage |
| DP034-AC-015 | Mobile portrait section selector functions correctly. | PASS | Responsive 390 × 844 selector and keyboard coverage |
| DP034-AC-016 | Navigation and content scrolling remain contained. | PASS | Independent navigation/content scroll test |
| DP034-AC-017 | Orientation changes preserve the selected character. | PASS | Responsive record-preservation and request-count assertions |
| DP034-AC-018 | Orientation changes preserve the selected section. | PASS | Responsive section and active-control assertions |
| DP034-AC-019 | Responsive changes do not restart retrieval unnecessarily. | PASS | Single-record request count across orientation changes |
| DP034-AC-020 | Back navigation restores the Character Directory. | PASS | Back navigation functional and controller tests |
| DP034-AC-021 | Directory focus and scroll restoration function correctly. | PASS | `DP-034-102` and scrolled-directory functional coverage |
| DP034-AC-022 | Character switching does not leak previous character data. | PASS | Long-name/dossier-only character-switch functional case |
| DP034-AC-023 | Hardware Home behaviour remains unchanged. | PASS | Existing shell lifecycle tests and pending-record Home test |
| DP034-AC-024 | Viewer dismissal invalidates abandoned operations. | PASS | Controlled pending-record Viewer-dismissal functional case |
| DP034-AC-025 | Stale success responses cannot replace current content. | PASS | Deferred controller success test |
| DP034-AC-026 | Stale failure responses cannot replace current content. | PASS | Deferred controller failure test |
| DP034-AC-027 | Existing reconstruction timing profiles are preserved. | PASS | Existing Journey/Journey Lite unit coverage; timing files unchanged |
| DP034-AC-028 | System activity reflects actual record readiness. | PASS | Successful and error retrieval lifecycle assertions |
| DP034-AC-029 | Retrieval failures produce a recoverable error state. | PASS | Unavailable/invalid record tests; Back remains available |
| DP034-AC-030 | Reduced-motion behaviour is preserved. | PASS | Existing reconstruction reduced-motion regression; no new animation |
| DP034-AC-031 | Keyboard navigation is accessible. | PASS | Enter/Space, section controls, Back and focus-restoration coverage |
| DP034-AC-032 | Active section is communicated accessibly. | PASS | `aria-current="page"` and native selector value assertions |
| DP034-AC-033 | Touch targets satisfy established requirements. | PASS | Existing 44px controls and mobile Playwright touch selection |
| DP034-AC-034 | 200% text scaling remains usable. | PASS | Measured portrait status spacing, scrolling, selector and content reachability |
| DP034-AC-035 | No unintended horizontal overflow occurs. | PASS | Responsive horizontal containment assertions, including 200% scaling |
| DP034-AC-036 | Production Character Directory remains empty. | PASS | Production `data/characters.json` unchanged; existing empty-directory regression |
| DP034-AC-037 | Synthetic fixtures remain development-only. | PASS | Test fixtures and review routes remain excluded from production allowlist |
| DP034-AC-038 | Production deployment allowlist remains unchanged. | PASS | No production workflow or allowlist changes |
| DP034-AC-039 | Genuine repository-subpath regression remains functional. | PASS | Existing `/VesporsRoom/` integration test retained across six projects |
| DP034-AC-040 | Protected application functionality remains unchanged. | PASS | Preservation-safe complete regression; no artwork, campaign, housing or Scrapbook implementation changes |
| DP034-AC-041 | Existing regression assertions remain intact. | PASS | Existing suites/settings retained; DP-03.3 selection assertion updated only for the authorized navigation transition |
| DP034-AC-042 | New lifecycle and navigation regression coverage is implemented. | PASS | Controller, functional and Axe Personal File coverage |
| DP034-AC-043 | No unexplained regression failures remain outside the accepted known-issue scope. | PASS | 132 unit pass; 392 Playwright pass, 202 configured skips, zero failures; candidate generator excluded to preserve existing captures |
| DP034-AC-044 | Visual candidate gallery is available. | PASS | `visual-candidates/dp034-personal-file/` contains 11 runtime captures |
| DP034-AC-045 | Interactive synthetic review environment is available. | PASS | `ci-artifacts/serve-dp034-review.cjs`; local HTTP/fixture/allowlist checks |

## Product-owner acceptance register

The product owner confirmed completion of all five manual criteria on December 13, 2026, using synthetic placeholder records. This confirmation covers the specified visual, interactive, physical-device and responsive checks; synthetic data is expected for DP-03.4 and is not an acceptance limitation.

| ID | Acceptance criterion | Status | Evidence |
|---|---|---|---|
| DP034-AC-046 | Product-owner desktop visual and interactive acceptance is complete. | PASS — OWNER CONFIRMED | Explicit product-owner confirmation, December 13, 2026; synthetic placeholder records |
| DP034-AC-047 | Product-owner mobile portrait acceptance is complete. | PASS — OWNER CONFIRMED | Explicit product-owner confirmation, December 13, 2026; synthetic placeholder records |
| DP034-AC-048 | Product-owner mobile landscape acceptance is complete. | PASS — OWNER CONFIRMED | Explicit product-owner confirmation, December 13, 2026; synthetic placeholder records |
| DP034-AC-049 | Product-owner physical-device navigation acceptance is complete. | PASS — OWNER CONFIRMED | Explicit product-owner confirmation, December 13, 2026; synthetic placeholder records |
| DP034-AC-050 | Product-owner responsive state preservation acceptance is complete. | PASS — OWNER CONFIRMED | Explicit product-owner confirmation, December 13, 2026; synthetic placeholder records |

### Approved visual direction

- Character Directory presentation, character identity header and Identity Mark fallback.
- Portrait section selector, selected-section content container and shared application header/footer.
- Existing colour palette and typography.
- No additional visual refinement is requested.

### Deferred presentation effects

- Preserve existing character retrieval reconstruction behaviour.
- Defer section-switching scan-line effects and section-content blur/reconstruction effects.
- Reuse the existing Digital Reconstruction Engine if those effects are approved in a future phase.
- Keep digital interference and ambient screen effects within DP-05.
- No deferred effect is implemented or claimed by DP-03.4 certification.

## Product-owner review checklist

The product owner confirmed the corresponding desktop, portrait, landscape, physical-device and responsive-state checks complete under DP034-AC-046 through DP034-AC-050. No further DP-03.4 manual acceptance is outstanding.

## Scope and known limitations

- Personal Dossier and optional sections show only a temporary navigation/status preview; complete content renderers are deferred.
- Production character records remain unpublished and absent.
- Gallery screenshots are review candidates, not visual baselines.
- Automated Axe coverage does not establish full WCAG 2.2 AA conformance.
- CWN-KI-001 remains an accepted non-blocking hosted Desktop WebKit reliability risk; its latest historical diagnostic evidence remains preserved.

## Certification technical debt

| ID | Item | Disposition |
|---|---|---|
| DP034-TD-001 | The standard `npm test` command includes `tests/visual/candidates.spec.js`, which writes over files in `visual-candidates/` during ordinary regression. | Record for a future phase to separate candidate generation from regression execution. No script, package command, or test setting is changed during DP-03.4 certification. |

## DP-03.9 consolidated acceptance

DP-03.9 remains the consolidated acceptance phase for the completed Personal Archives experience. The five DP-03.4 manual criteria above are complete and are not deferred to DP-03.9.

## Committed repository checkpoint inventory

The checkpoint consists of the 37 source files listed in `PERSONAL_ARCHIVES_DP034_SOURCE_MANIFEST.txt`, the manifest itself, this acceptance register, and `PERSONAL_ARCHIVES_DP034_IMPLEMENTATION_REPORT.md` (40 committed files total). Pre-existing untracked diagnostic artifacts and DP-03.3 historical visual candidates remain preserved outside the checkpoint.

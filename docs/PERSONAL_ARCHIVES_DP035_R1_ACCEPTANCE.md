# Personal Archives DP-03.5-R1 Acceptance Register

## Status

- Engineering acceptance: 23/24.
- Product-owner visual acceptance: pending for DP035-R1-AC-024.
- DP035-AC-056 through DP035-AC-060 remain pending.

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| DP035-R1-AC-001 | Representative synthetic dossier is available. | PASS | `dp035-r1-mara-kestrel.json` supplies realistic fictional information and profile paragraphs. |
| DP035-R1-AC-002 | Representative portrait is available or absence documented. | PASS | Mara Kestrel temporarily references `assets/datapad/characters/vespor/portrait.webp`; it is non-canonical and no copy or rename was created. |
| DP035-R1-AC-003 | Existing portrait dimensions are preserved pending review. | PASS | No portrait CSS dimension change was implemented. |
| DP035-R1-AC-004 | Portrait proportions are evaluated with representative artwork where available. | PASS | No authorized representative portrait is available; the existing square fallback was documented and captured. |
| DP035-R1-AC-005 | Existing typography is evaluated with realistic information. | PASS | Field label 0.68rem/1.35, value 0.78rem/1.45, summary 0.8125rem/1.55; no typography values changed. |
| DP035-R1-AC-006 | Proposed typography changes are documented rather than silently implemented. | PASS | No implementation changes are recommended without owner review; current values are documented. |
| DP035-R1-AC-007 | Shared Datapad scrollbar styling is implemented. | PASS | Native progressive-enhancement CSS is scoped to `.datapad-app__host`. |
| DP035-R1-AC-008 | Scrollbar styling is reusable across Datapad applications. | PASS | Shared tokens and grouped native scrollable-region selectors. |
| DP035-R1-AC-009 | Character Directory scrollbar presentation is consistent. | PASS | `.personal-archives__directory` inherits shared treatment. |
| DP035-R1-AC-010 | Personal File navigation scrollbar presentation is consistent. | PASS | `.personal-archives__section-navigation` inherits shared treatment. |
| DP035-R1-AC-011 | Dossier scrollbar presentation is consistent. | PASS | `.personal-archives__section-content` inherits shared treatment. |
| DP035-R1-AC-012 | Native scrolling behavior is preserved. | PASS | Native overflow and platform scrolling remain enabled; no custom widget is used. |
| DP035-R1-AC-013 | Keyboard, pointer and touch scrolling remain functional. | PASS | Existing focusable scroll region and native overflow remain; touch behavior is not reduced. |
| DP035-R1-AC-014 | Browser/platform scrollbar differences are handled. | PASS | Firefox `scrollbar-*`, WebKit pseudo-elements, forced-colour fallback and overlay-scrollbar preservation. |
| DP035-R1-AC-015 | Accessibility and text scaling remain supported. | PASS | 200% capture, keyboard focus, forced-colour CSS and native scrolling retained. |
| DP035-R1-AC-016 | Navigation and reconstruction behavior remain unchanged. | PASS | No controller, reconstruction or section-state logic changed. |
| DP035-R1-AC-017 | Production Character Directory remains empty. | PASS | `data/characters.json` remains unchanged and empty. |
| DP035-R1-AC-018 | Representative fixtures remain development-only. | PASS | Fixtures and review server remain outside the production allowlist. |
| DP035-R1-AC-019 | Historical visual evidence remains unchanged. | PASS | Standard regression and explicit capture did not modify tracked visual candidates. |
| DP035-R1-AC-020 | Existing regression coverage remains intact. | PASS | Final local: 135 unit and 398 Playwright passes, 214 skips, zero failures. |
| DP035-R1-AC-021 | Updated runtime visual review evidence is available. | PASS | Explicit capture produced 41 passes and 37 skips; R1 gallery is available through the review server. |
| DP035-R1-AC-022 | Source manifest and fingerprint are updated. | PASS | [DP035_R1_LOCAL_SOURCE_MANIFEST.txt](./DP035_R1_LOCAL_SOURCE_MANIFEST.txt), 35 entries, fingerprint `2d250b6c0d471cd51061cb2b151ed92dcd1635d13585b2064a181bbd2651c2f8`. |
| DP035-R1-AC-023 | Shared scrollbar design decisions are documented. | PASS | Track, thumb, hover, active, width and forced-colour behavior are documented. |
| DP035-R1-AC-024 | Product-owner visual acceptance remains pending. | PENDING | No visual approval is inferred from automated review evidence. |

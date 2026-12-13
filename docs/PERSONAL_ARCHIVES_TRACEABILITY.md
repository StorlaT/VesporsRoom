# Personal Archives Requirements Traceability

## Stable requirement families
- `PA-REQ-001` Character Directory
- `PA-REQ-002` Personal File interface
- `PA-REQ-003` subsection order
- `PA-REQ-004` Personal Dossier
- `PA-REQ-005` optional subsections
- `PA-REQ-006` information status model
- `PA-REQ-007` enablement and empty-state behavior
- `PA-REQ-008` visual and integration boundaries
- `PA-REQ-009` artwork and fallbacks
- `PA-REQ-010` loading and lifecycle
- `PA-REQ-011` publication and privacy
- `PA-REQ-012` scope exclusions
- `PA-REQ-013` accessibility

## Implementation mapping

| Future phase | Primary requirements | Expected coverage |
|---|---|---|
| DP-03.1 | PA-REQ-006, PA-REQ-007, PA-REQ-009, PA-REQ-010, PA-REQ-011 | Unit schema/status/reference tests |
| DP-03.2 | PA-REQ-002, PA-REQ-008, PA-REQ-010, PA-REQ-013 | Datapad lifecycle and integration tests |
| DP-03.2.3 | PA-REQ-008, PA-REQ-010, PA-REQ-013 | Persistent status identity, stationary geometry and responsive browser tests |
| DP-03.2.3.1-R1 | PA-REQ-008, PA-REQ-010, PA-REQ-013 | Shared portrait header geometry, positive status separator clearance and narrow portrait coverage map to PA-REQ-008 and PA-REQ-013. Loading withholding, presentation readiness, immediate errors and stale cancellation map to PA-REQ-010. Unit and functional coverage accompany implementation; complete visual acceptance remains external product-owner evidence. |
| DP-03.3 | PA-REQ-001, PA-REQ-009, PA-REQ-013 | Directory functional and Axe tests |
| DP-03.4 | PA-REQ-002, PA-REQ-003, PA-REQ-007, PA-REQ-008, PA-REQ-013 | Responsive, keyboard and overflow tests |
| DP-03.5 | PA-REQ-004, PA-REQ-006, PA-REQ-009, PA-REQ-013 | Dossier renderer and status tests |
| DP-03.6 | PA-REQ-005, PA-REQ-006, PA-REQ-007, PA-REQ-010, PA-REQ-013 | Subsection and stale-content tests |
| DP-03.7 | PA-REQ-001–013 | Vespor fixture and visual acceptance |
| DP-03.8 | PA-REQ-001–013 | Aura data independence and fallback tests |
| DP-03.9 | PA-REQ-008, PA-REQ-009, PA-REQ-013 | Human responsive and visual acceptance |
| DP-03.10 | All | Complete unit, Playwright, Axe, integration and six-project certification |

## QA requirement families

### Data validation
- valid index and Personal Files
- invalid status/value combinations
- unsupported schema versions
- duplicate IDs
- missing Personal Dossier
- contradictory enablement and absence states
- broken cross-character references
- broken artwork references
- missing optional data
- system-extension data

### Functional
- directory open/default dossier
- character switching
- subsection navigation
- cross-character navigation
- back navigation
- hardware Home behavior
- close/reopen reset
- loading/error states
- artwork fallbacks
- status presentation

### Responsive
- desktop Journey
- landscape Journey Lite
- portrait Journey Lite
- sidebar/dropdown navigation
- persistent headers
- independent scrolling
- breakpoint and rotation state
- narrow viewport and zoom

### Accessibility
- semantic headings
- directory entries
- back and subsection controls
- dropdown semantics
- focus movement/preservation
- status text contrast
- alternative text
- loading/error announcements
- keyboard-only operation
- Axe regression

### Integration
- housing geometry
- hardware target/press behavior
- shared viewer ownership
- stale async operation isolation
- apartment navigation
- scrapbook and photograph behavior

## Acceptance coverage
This matrix supports future implementation test naming. It does not implement those tests or claim that future acceptance has passed.

## DP-03.3 certification reconciliation
- At the DP-03.3 checkpoint, `DP-033-103` verified keyboard focus, subsequent Tab navigation and scroll preservation when recording selection intent. DP-03.4 supersedes that selection behavior and `DP-034-102` verifies keyboard activation opens the Personal File and Back restores row focus and scroll.
- PA-REQ-013: `DP-033-A11Y` checks a populated directory with Axe across the six configured projects; automated checks do not prove complete WCAG conformance.
- PA-REQ-011: the Pages workflow packages production paths only. Fixtures and review tools are excluded from the deployment artifact; repository contents are not private.
- Product-owner approval of VR-001 through VR-009 was supplied on December 11, 2026. Production Identity Mark artwork verification remains deferred to DP-03.7 and DP-03.8.

## DP-03.4 Personal File navigation traceability
- `PA-REQ-001`, `PA-REQ-006`, `PA-REQ-007` and `PA-REQ-010`: controller unit coverage verifies published-only selection, one-record retrieval, schema and integrity enforcement, status distinctions, unavailable/invalid records, Back context and stale success/failure isolation.
- `PA-REQ-002`, `PA-REQ-003`, `PA-REQ-008` and `PA-REQ-013`: `tests/functional/personal-file.spec.js` verifies identity, default section, established section order, data-driven enabled sections, section selection, touch, scroll, error recovery, responsive focus transfer, 200% text scaling and containment.
- `PA-REQ-009`: functional coverage verifies a broken Identity Mark uses the neutral fallback without blocking navigation.
- `PA-REQ-010`: DP-034 functional coverage verifies Home and Viewer dismissal abort pending record requests; controlled unit cases verify stale success and failure cannot replace current state.
- `PA-REQ-013`: `DP-034-A11Y` checks the populated Personal File with Axe across the configured projects. Automated checks do not establish complete WCAG conformance or replace product-owner review.
- `DP034-AC-001`–`DP034-AC-045` are engineering acceptance criteria. `DP034-AC-046`–`DP034-AC-050` require explicit product-owner desktop, portrait, landscape, physical-device and responsive-state confirmation.
- Preservation-safe full local regression passed with 132 unit tests and 392 Playwright tests, 202 configured skips and zero failures; the candidate screenshot generator was excluded to preserve existing review evidence.
- Production character data stays empty; synthetic data, the review server and gallery remain outside the production Pages allowlist.

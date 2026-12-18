# Personal Archives DP-03.6.1-R1 Acceptance Register

## Status

- Engineering acceptance: 14/14 criteria passed.
- Product-owner visual acceptance: 3/3 visual criteria accepted on 2026-12-18.
- Product-owner interaction and physical-device acceptance: pending.

## Approved decision reconciliation

| ID | Engineering criterion | Status | Evidence |
|---|---|---|---|
| DP361-R1-AC-001 | Inline photographs are compact thumbnails. | PASS | Desktop and mobile thumbnail bounds and visual captures. |
| DP361-R1-AC-002 | Desktop thumbnails do not exceed 160 × 120px. | PASS | Functional Chromium bounding-box assertion. |
| DP361-R1-AC-003 | Mobile portrait thumbnails do not exceed 120 × 100px. | PASS | Functional Mobile Chromium bounding-box assertion. |
| DP361-R1-AC-004 | Original image aspect ratios are preserved. | PASS | `height: auto` and `object-fit: contain` in Datapad CSS. |
| DP361-R1-AC-005 | Enlargement indicators are visible and accessible. | PASS | Semantic thumbnail control and bottom-right indicator. |
| DP361-R1-AC-006 | Reusable Datapad Media Viewer exists. | PASS | `DatapadMediaViewer` owns viewer presentation and lifecycle. |
| DP361-R1-AC-007 | Enlarged photographs fill the usable Datapad screen while preserving housing. | PASS | Viewer is absolute within the application host/screen; housing remains separate. |
| DP361-R1-AC-008 | Closing restores exact Personal History scroll and initiating focus. | PASS | Desktop Chromium lifecycle test verifies exact scroll and focus restoration. |
| DP361-R1-AC-009 | Viewer state survives orientation changes. | PASS | `DatapadApp.handleResize()` delegates to the viewer without reopening or refetching. |
| DP361-R1-AC-010 | Opening/closing does not refetch data or restart reconstruction. | PASS | Viewer state changes only; no controller/reconstruction call is made. |
| DP361-R1-AC-011 | Broken-media fallback remains preserved. | PASS | Thumbnail and viewer image failure use accessible fallback text. |
| DP361-R1-AC-012 | Media Viewer is independent of Scrapbook ownership. | PASS | Separate `DatapadMediaViewer` class and DatapadApp ownership. |
| DP361-R1-AC-013 | Escape closes only the media viewer. | PASS | Viewer keydown stops Escape propagation and preserves the outer Datapad. |
| DP361-R1-AC-014 | Hardware Home and Datapad dismissal clear the viewer state. | PASS | App Home handling closes the viewer; reset/dismissal closes and clears it. |

## Product-owner experience acceptance

| ID | Criterion | Status |
|---|---|---|
| DP361-R1-PO-001 | Desktop thumbnail and enlarged-photograph presentation approved. | PASS — Product-owner visual approval, 2026-12-18 |
| DP361-R1-PO-002 | Mobile portrait thumbnail and enlarged-photograph presentation approved. | PASS — Product-owner visual approval, 2026-12-18 |
| DP361-R1-PO-003 | Mobile landscape viewer presentation approved. | PASS — Product-owner visual approval, 2026-12-18 |
| DP361-R1-PO-004 | Scroll/focus restoration and hardware behavior approved. | PENDING — Visual approval does not establish interaction acceptance |
| DP361-R1-PO-005 | Physical-device Media Viewer experience approved. | PENDING — Physical-device validation remains outstanding |

## Review evidence refinement

The final refined evidence run is `r1e-refined-final`.

- Captures 001, 003 and 009 were repositioned to show complete housing and representative record context.
- Capture 008 now demonstrates actual missing-media fallback through a routed asset failure.
- The gallery preserves original aspect ratios and provides original-resolution links.
- No production redesign or approved viewer-dimension change occurred.

# Personal Archives DP-03.6.1-R1 Review Evidence Refinement

**Status:** Review evidence refinement complete; final experience acceptance remains pending.  
**Repository:** `StorlaT/VesporsRoom`  
**Baseline:** `b6be7391cc25856131cccc419a2c9d0c92b322e5`

## 1. Evidence deficiency findings

| Capture | Origin | Root cause | Disposition |
|---|---|---|---|
| 001 Desktop thumbnails | Capture positioning | The capture targeted `.personal-history__records`/an element region instead of the complete Datapad and did not scroll to the first historical record. | Refined with `.datapad` capture and `scrollIntoViewIfNeeded()` on the first historical event. |
| 003 Mobile thumbnails | Capture positioning, scroll and focus | The capture used an incomplete element region and did not position the first event; a skip-link was briefly focused during capture. | Refined with complete `.datapad` capture, first-event scrolling and active/skip-link blur before capture. |
| 008 Broken media | Fixture/capture routing | The broken-media capture still routed the obsolete golden page-curl asset instead of the new Mara fixture reference. | Corrected routing to `assets/scrapbook/photos/meet-and-greet-original.webp`; fallback is verified. |
| 009 Restored record | Capture positioning | The capture used an element-region screenshot and did not establish first-record scroll context after close. | Refined with complete `.datapad` capture and first-event positioning after close. |

No production Datapad, viewer or Personal History behavior defect was identified for these concerns.

## 2. Representative photograph inventory

Existing approved project assets were measured through the browser:

| Asset | Dimensions | Ratio | Representative use |
|---|---:|---:|---|
| `assets/scrapbook/photos/meet-and-greet-original.webp` | 1672 × 941 | 1.777 | Bright landscape, first Mara historical event |
| `assets/scrapbook/photos/nikolai-original.webp` | 1254 × 1254 | 1.000 | Square |
| `assets/scrapbook/photos/via-original.webp` | 1448 × 1086 | 1.333 | 4:3 landscape |
| `assets/scrapbook/photos/vex-original.webp` | 1448 × 1086 | 1.333 | Dark 4:3 landscape |

No existing true portrait-orientation photograph source was found. Square and 4:3 assets are preserved without crop or distortion; portrait-containment coverage remains limited to aspect-ratio rendering of available 4:3/square sources.

The Mara fixture uses:

- `meet-and-greet-original.webp` for the bright wide/landscape event.
- `nikolai-original.webp` for the square event.
- `via-original.webp` for a 4:3 landscape event.
- `vex-original.webp` for a dark 4:3 landscape event.

All references remain development-only and do not establish Mara campaign canon.

## 3. Gallery presentation

The R1 gallery now:

- Uses the exact final refined run `r1e-refined-final`.
- Preserves original screenshot aspect ratios.
- Uses `width: auto`, `height: auto` and `max-width: 100%` for image cards.
- Does not stretch screenshots to a uniform card height.
- Links each capture to its original-resolution image.
- Uses descriptive, human-readable capture titles.
- Keeps review UI and evidence outside production.

## 4. Updated capture inventory

Run `r1e-refined-final` contains:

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

The previous generated evidence remains preserved.

## 5. Verification reconciliation

### Configured skip increase

The R1 full-suite increase from 236 to 255 configured skips is 19:

- Three new functional test cases:
  - `DP0361-R1-101`, applicable to Desktop Chromium.
  - `DP0361-R1-102`, applicable to Desktop Chromium.
  - `DP0361-R1-103`, applicable to Mobile Chromium.
  - Each guardable test introduces five project guards, for 15 additional skips.
- One new accessibility test is applicable to Desktop Chromium and Mobile Chromium, producing four project guards.

No previously applicable passing test coverage was removed.

### Existing evidence and remaining verification

Verified:

- Desktop exact scroll/focus restoration.
- Escape closes only the media viewer.
- Hardware Home closes viewer and navigates Home.
- Desktop/mobile thumbnail and viewer containment.
- Desktop/mobile modal accessibility Axe checks.
- Mobile portrait and orientation containment.
- Media broken-image fallback.

Not yet conclusively verified by existing evidence:

- Exact mobile scroll restoration.
- Datapad dismissal during pending media loading.
- Repeated rapid media selection.
- Pending-load cancellation and stale callback protection.
- All mobile/Desktop physical-device behavior.

These remain product-owner or future implementation verification gaps, not inferred production defects.

## 6. Acceptance reconciliation

DP-03.6.1-R1 remains:

- 14 engineering acceptance criteria.
- 5 product-owner experience criteria.
- 19 total criteria.

The five product-owner criteria remain pending.

Preserved:

- Eight outstanding DP-03.5 product-owner criteria.
- DP-03.7 populated-Dossier physical-device deferral.
- DP-03.9 consolidated experience acceptance.

## 7. Regression scope

Because the changes are limited to the development Mara fixture, Playwright candidate/capture tooling and review gallery tooling, complete standard regression was not rerun for this refinement. The relevant unit, targeted functional, accessibility and explicit visual-capture verification was executed.

## 8. Review server

- R1 gallery: `http://127.0.0.1:4178/dp361-r1-review/`
- Base review: `http://127.0.0.1:4178/dp361-review/`
- Startup: `npm run review:dp361`

The existing server was restarted after gallery tooling changes. All ten refined gallery image URLs return HTTP 200.

## Source fingerprint

- Manifest: `PERSONAL_ARCHIVES_DP361_R1_REVIEW_REFINEMENT_SOURCE_MANIFEST.txt`
- Fingerprint: `055f4b199109c3757cd70946fa511aceba6927b2368945b7a38eadaed2c56bec`

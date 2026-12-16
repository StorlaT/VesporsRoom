# Personal Archives DP-03.5-R2 Implementation Report

## Executive summary

DP-03.5-R2 increases dossier readability by increasing desktop portrait presentation to a preferred responsive 12rem target, applying the approved field/summary typography values and presenting specializations and affiliations as semantic individual-value lists. The R2.1 reconciliation adds the approved visible square markers without changing item spacing or typography.

## Previous and updated portrait dimensions

- Previous desktop primary grid: `minmax(7rem,10rem)` and approximately 10rem portrait.
- Updated desktop primary grid: `minmax(8rem,12rem)`.
- Approved default portrait target: `12rem` square, 192 CSS pixels at a 16px root.
- Existing mobile portrait remains `min(9.5rem,58vw)`.
- Narrow landscape and 200% text container reflow reduce or stack the portrait while preserving containment.
- `object-fit: contain` and the stable square region remain unchanged.

## Typography

Only dossier field and summary text changed:

- Field labels: `0.75rem/1.35`
- Field values: `0.875rem/1.45`
- Summary title: `0.75rem/1.35`
- Summary body: `0.875rem/1.55`

Font family, weights and colours remain unchanged.

## Collection presentation

Specializations and affiliations render as `<ul role="list"><li>` values in source order. The reusable `.datapad-structured-list` style provides a solid square marker using `--datapad-structured-list-marker: #4f91a1`, sized 4 × 4px. Text begins 12px after the item's leading edge; an absolutely positioned marker plus item padding preserves hanging indentation when content wraps. Existing `0.18rem` adjacent-item spacing and inherited dossier typography are unchanged. Aliases remain comma-separated compact text. Available and incomplete statuses retain existing status behavior; withheld values remain undisclosed.

DP-03.5-R2.1 structured-list refinement is included in this implementation. The policy approval does not imply product-owner visual acceptance.

## DP-03.5-R2.1 acceptance reconciliation

All 14 authoritative DP035-R21-AC-001 through DP035-R21-AC-014 criteria are now recorded in the R2 acceptance document. Engineering criteria 001–013 pass; DP035-R21-AC-014 remains pending product-owner visual acceptance. The 31 original DP035-R2 criteria remain unchanged. Consolidated R2/R2.1 status is 43/45 PASS, with both product-owner visual criteria pending; engineering status is 43/43 PASS.

The criteria were restored to the register after engineering and targeted verification had completed. Existing evidence was reused; no regression or capture rerun was performed solely for this documentation reconciliation.

## Desktop and mobile verification

The targeted `DP035-R2-002` and `DP035-R2.1` Playwright checks passed on Desktop Chromium and Mobile Chromium (2 applicable passes; 10 project-guard skips). They verify marker color, 4 × 4px dimensions, square shape, 12px indentation, wrapped-text behavior, unchanged spacing and typography, reusable class use, and semantic list/list-item structure. Dedicated captures of both fields at desktop and mobile portrait are available:

- Desktop Specializations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-001-desktop-specializations.png)
- Desktop Affiliations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-002-desktop-affiliations.png)
- Mobile Specializations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-003-mobile-specializations.png)
- Mobile Affiliations: [capture](../visual-candidates/generated/r2.1-20261215-094410-1227088/dp035-r2.1-vr-004-mobile-affiliations.png)

The focused visual-capture run passed on both applicable projects (2 passed; 2 project-guard skips). The images are in an ignored, unique run directory; historical evidence was not overwritten. Desktop Chromium also verifies the 12rem target, typography and 200% containment. Existing responsive/mobile and full-suite browser coverage remains intact. Container reflow protects narrow and enlarged-text layouts.

## Accessibility

Collections preserve semantic list structure and accessible list semantics. The section content remains keyboard-focusable. Status text remains independent of colour. Native scrolling and 200% text support remain intact.

## Scrollbar preservation

The approved track `#02070d`, thumb `#4f91a1`, hover `#69bfd0`, active `#00e5ff` and 0.5rem width remain unchanged.

## Regression

- Unit: 136 passed, 0 failed.
- Playwright: 399 passed, 219 skips, 0 failed.
- Existing baseline 135/398/214 changed by +1 unit pass, +1 Playwright pass and +5 skips.
- Focused R2 desktop containment passed.
- Explicit capture: 54 passed, 50 skipped, 0 failures.

## Visual review

- Start `npm run review:dp035`.
- R1 gallery: `http://127.0.0.1:4176/dp035-r1-review/`
- R2 gallery: `http://127.0.0.1:4176/dp035-r2-review/`
- 13 R2 runtime cases cover desktop, portrait, field typography, collection lists, profile summary, mobile modes, text scaling and fallback states.

## Portrait and production isolation

Mara Kestrel temporarily references the unchanged Vespor portrait with SHA-256 `DF08914931FF087CBD27A41286D635BD51D095E81C24454868B8C45DCA6EE288`. The production directory remains empty and untouched.

## Source integrity

A complete R2 implementation manifest contains 40 entries:

- [DP035_R2_LOCAL_SOURCE_MANIFEST.txt](./DP035_R2_LOCAL_SOURCE_MANIFEST.txt)
- Fingerprint: `7b1fcbccb833d425423a8e92a1005ffeec33425ed19650176c2139191aa7edfe` (SHA-256 of the exact 40-entry manifest bytes).

## Remaining limitations

- The portrait-first policy remains a design clarification, not retroactive visual acceptance.
- Mobile landscape is functionally compatible rather than desktop-equivalent.
- Product-owner R2 and earlier DP-03.5/R1 visual acceptance remains pending.
- No optional section renderers or DP-03.6 work was introduced.
- CWN-KI-001 remains open and non-blocking.

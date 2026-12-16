# Personal Archives DP-03.5-R1 Implementation Report

## Refinement summary

DP-03.5-R1 retains the current Personal Dossier layout and typography. It adds a realistic development-only representative fixture and a reusable native scrollbar treatment for Datapad scroll regions.

## Representative character fixture

`Mara Kestrel` is a fictional synthetic review character. The fixture includes aliases, age, partial/full date, pronouns, height, heritage, occupation, three specializations, three affiliations, residence, and a three-paragraph profile summary.

## Portrait asset availability

The product owner authorized temporary reuse of `assets/datapad/characters/vespor/portrait.webp` for Mara Kestrel visual testing. The asset remains in place and was not copied, renamed or modified. Mara Kestrel does not establish a canonical appearance; this portrait is a temporary development-only review asset.

## Portrait sizing assessment

The existing portrait region remains unchanged. Representative sizing should be reviewed when an approved fictional square portrait asset is available. No portrait-width, height or CSS proportion change is implemented.

## Typography assessment

Current dossier typography remains unchanged:

- Field labels: `700 0.68rem/1.35 ui-monospace, monospace`
- Field values: `0.78rem/1.45 ui-monospace, monospace`
- Summary title: `700 0.72rem/1.35 ui-monospace, monospace`
- Summary body: `0.8125rem/1.55`

With realistic multiple-value and long-affiliation content, no arbitrary font or spacing change is recommended until product-owner review. Desktop, portrait, 200% scaling and mobile results are preserved for visual inspection.

## Shared scrollbar architecture

New design tokens:

- Track: `#02070d`
- Thumb: `#4f91a1`
- Hover: `#69bfd0`
- Active: `#00e5ff`
- Width: `0.5rem`

Styling uses Firefox `scrollbar-width`/`scrollbar-color`, Chromium/Edge/WebKit pseudo-elements and forced-colour `CanvasText`/`Canvas` fallbacks. Native overflow behavior is preserved. No JavaScript scrollbar widget or mobile scrollbar forcing is added.

Grouped selectors cover:

- `.datapad-app__content`
- `.personal-archives__directory`
- `.personal-archives__section-navigation`
- `.personal-archives__section-content`
- `.datapad-app__panel`
- `.datapad-app__navigation`

## Browser compatibility

Firefox supports native scrollbar properties. Chromium, Edge and WebKit receive pseudo-element styling where supported. Unsupported engines preserve native scrollbars. Overlay mobile scrollbars remain platform-controlled. Forced colours use system colours.

## Accessibility

Existing keyboard-focusable dossier content remains focusable. Native wheel, touch and drag behavior remains intact. Status text remains independent of colour. Text scaling and independent scroll regions are retained.

## Visual review

Start `npm run review:dp035`, then open `http://127.0.0.1:4176/dp035-r1-review/`. The server dynamically lists the latest ignored generated capture run.

Desktop and mobile review can use the existing local/physical-network instructions. The representative fixture remains development-only.

Portrait-integrated capture refresh produced 41 applicable captures and 37 configured skips with zero failures. The desktop, mobile portrait, mobile landscape, portrait/field proportion, profile summary and 200% text-scaling captures are available in the latest ignored generated output. The review server returned the exact local portrait SHA-256 `DF08914931FF087CBD27A41286D635BD51D095E81C24454868B8C45DCA6EE288`.

## Regression

- Unit: 135 passed, 0 failed.
- Playwright: 398 passed, 214 skips, 0 failed.
- Against DP-03.5 baseline: +1 unit pass, +1 Playwright pass, +5 configured skips.
- Explicit visual capture: 41 passed, 37 skipped, 0 failures.
- Candidate executions are not counted as ordinary regression passes.

## Source integrity

A complete R1 implementation manifest contains 35 entries:

- [DP035_R1_LOCAL_SOURCE_MANIFEST.txt](./DP035_R1_LOCAL_SOURCE_MANIFEST.txt)
- Fingerprint: `2d250b6c0d471cd51061cb2b151ed92dcd1635d13585b2064a181bbd2651c2f8`

## Remaining limitations

- The portrait is temporary visual-test material and does not establish Mara Kestrel canon.
- Portrait dimensions and typography are not changed without product-owner review.
- Visual approval remains pending.
- CWN-KI-001 remains open and non-blocking.
- No DP-03.6 or hosted workflow work is authorized.

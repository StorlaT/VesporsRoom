# Technical Debt Register

This register tracks deferred engineering work. Product risks remain in [KNOWN_ISSUES.md](./KNOWN_ISSUES.md); this file does not replace or reclassify them.

## DP034-TD-001 — Visual candidate capture separation

**Status:** Closed — CI-03.3

**Scope:** CI-03; investigation and architecture only in CI-03.1.

Ordinary regression now excludes `tests/visual/candidates.spec.js`; `npm run test:visual` selects only visual smoke tests, and `npm run visual:capture` writes to an ignored unique generated directory. The three DP-03.4 tracked files previously overwritten were restored and remain byte-identical to their historical `HEAD` blobs. This closes the implementation risk; no visual baseline or historical candidate is approved or regenerated automatically.

## VR-TD-002 — GitHub Pages deployment rerun safety

**Status:** Closed — CI-03.3

The one-job Pages workflow uploads `github-pages-${{ github.run_id }}-${{ github.run_attempt }}` and passes the same name to `deploy-pages`. Initial attempt `49348411392` created `github-pages-49348411392-1`; the one authorized controlled rerun created `github-pages-49348411392-2`. Both deployments succeeded, no ambiguity occurred, and the first artifact remained preserved. Historical failed deployments `49145005867` and `49179861507` remain preserved.

## VR-TD-003 — GitHub Actions Node runtime modernization

**Status:** Closed — CI-03.3

The upgraded Pages workflow executed both attempts without the previous Node.js 20 action-runtime warning. The six reviewed action references were pinned to Node-24-capable releases and executed successfully. No `[DEP0040]` or `[DEP0169]` warning appeared in the available Pages-run logs; if other runs expose them later, retain them as separate maintenance observations.

## DP361-CERT-001 — Explicit Media Viewer lifecycle test coverage

**Status:** Open — Non-blocking to proposed checkpoint; resolve before interactive/physical-device certification.

The implementation and current tests support the approved Media Viewer behavior, but the available evidence does not explicitly exercise every lifecycle boundary. Add focused automated coverage for exact mobile scroll restoration; opening the viewer during orientation changes; pending image completion/error after close or Datapad dismissal; repeated rapid open/close; and assertions that these actions do not refetch character data or restart reconstruction. This is a verification gap, not an observed production defect. Do not change production behavior or CI-03 infrastructure solely to close this item.

## Protected known issue

## DP355-R3-001 — Adaptive fullscreen Datapad presentation

**Status:** Deferred — Not authorized

The approved portrait-first mobile policy treats adaptive fullscreen Datapad presentation as a future enhancement, not a functional defect or unresolved acceptance gap. It requires demonstrated user value, experience evidence and explicit product-owner authorization. Do not implement it, introduce orientation restrictions or add rotate-device prompts as part of DP-03.5-R2.

`CWN-KI-001` remains **Open — Accepted Non-Blocking Risk** in [KNOWN_ISSUES.md](./KNOWN_ISSUES.md). It is not a CI-03 remediation item. No Scrapbook code, animation timing, assertions, retries, worker settings, or browser exclusions are changed by CI-03.1.

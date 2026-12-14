# Technical Debt Register

This register tracks deferred engineering work. Product risks remain in [KNOWN_ISSUES.md](./KNOWN_ISSUES.md); this file does not replace or reclassify them.

## DP034-TD-001 — Visual candidate capture separation

**Status:** Resolved — CI-03.2

**Scope:** CI-03; investigation and architecture only in CI-03.1.

Ordinary regression now excludes `tests/visual/candidates.spec.js`; `npm run test:visual` selects only visual smoke tests, and `npm run visual:capture` writes to an ignored unique generated directory. The three DP-03.4 tracked files previously overwritten were restored and remain byte-identical to their historical `HEAD` blobs. This closes the implementation risk; no visual baseline or historical candidate is approved or regenerated automatically.

## VR-TD-002 — GitHub Pages deployment rerun safety

**Status:** Resolved — CI-03.2

The one-job Pages workflow now uploads `github-pages-${{ github.run_id }}-${{ github.run_attempt }}` and passes the same name to `deploy-pages`. The authorized failed-job rerun of run `49145005867` remains historical evidence, while the subsequent fresh owner-dispatched run `49179861507` is preserved as a successful fresh deployment. Hosted rerun verification remains deferred to CI-03.3.

## VR-TD-003 — GitHub Actions Node runtime modernization

**Status:** Resolved — implementation complete; hosted warning verification deferred

The Pages workflow emitted a runner warning for `configure-pages@v5`, `deploy-pages@v4`, and the Pages artifact wrapper's nested `upload-artifact@v4.6.2`, which declare Node 20 and were forced to run on Node 24. Stable Node-24-compatible releases and exact commit pins are specified in [CI03_INFRASTRUCTURE_AUDIT.md](./CI03_INFRASTRUCTURE_AUDIT.md#github-actions-dependency-audit). CI-03.2 must revalidate upstream releases and confirm hosted logs after any upgrade. Separate `[DEP0040]` and `[DEP0169]` Node API warnings also need reassessment; their transitive owners are not established here.

## Protected known issue

`CWN-KI-001` remains **Open — Accepted Non-Blocking Risk** in [KNOWN_ISSUES.md](./KNOWN_ISSUES.md). It is not a CI-03 remediation item. No Scrapbook code, animation timing, assertions, retries, worker settings, or browser exclusions are changed by CI-03.1.

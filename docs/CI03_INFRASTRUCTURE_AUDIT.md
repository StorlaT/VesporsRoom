# CI-03.1 CI/CD Infrastructure Audit

## Status and scope

**Audit date:** December 13, 2026

**Status:** Engineering audit complete; implementation evidence reconciled during CI-03.2.

This audit is limited to repository infrastructure and documentation. No production application, package, workflow, test, deployment, or visual evidence files were changed for CI-03.1. No regression workflow, deployment, or local regression suite was triggered for this audit.

Authoritative checkpoint:

- Repository: `StorlaT/VesporsRoom`
- Branch: `main`
- Commit: `0117622a6181bd01d6cb5254aee0bcf1172c94b4`
- 37-source fingerprint: `b63c6aecf1123cfded0a9dc37aab5b6da655660c720d97ff30320eaec717515b`
- Production: [https://storlat.github.io/VesporsRoom/](https://storlat.github.io/VesporsRoom/)

The source fingerprint and local preservation-safe regression results are carried forward from the accepted DP-03.4 evidence. DP-03.4 remains 50/50 accepted; its hosted regression result remains a failure within the accepted CWN-KI-001 scope.

The fingerprint identifies the committed DP-03.4 checkpoint, not this documentation-only working tree. CI-03.1 reconciliation and proposal documents remain uncommitted; the historical DP-03.4 source manifest is not rewritten.

## DP-03.4 production deployment verification

The owner-dispatched Pages run below is a fresh workflow run, not a successful retry of the earlier failed run.

| Evidence | Verified result |
|---|---|
| Workflow | [49179861507](https://github.com/StorlaT/VesporsRoom/actions/runs/49179861507), `Deploy Pages`, `workflow_dispatch`, attempt 1 |
| Source | `main`, full SHA `0117622a6181bd01d6cb5254aee0bcf1172c94b4` |
| Job | [deploy, 151289909258](https://github.com/StorlaT/VesporsRoom/actions/runs/49179861507/job/151289909258); job and all deployment steps succeeded |
| Artifact | Exactly one `github-pages`, ID `16704160331`, 9,452,827 bytes, SHA-256 `faeb639fb683e53775217da1e056e1612d40673ae717c478ce43ca166f35975c` |
| GitHub deployment | ID `8521464569`, state `success`, same full checkpoint SHA |
| Live root | HTTP 200; document title `Vespor's Room` |
| Checkpoint file comparison | Git blob matches for `index.html`, `js/datapad-app.js`, `js/datapad.js`, `js/personal-archives.js`, `js/personal-archives-validator.js`, `css/datapad.css`, and `data/characters.json` |
| Production data | `data/characters.json` matches the checkpoint and contains zero characters |
| Exclusion checks | HTTP 404 for the checked synthetic fixture, review server, diagnostic transcript, Personal Archives review gallery, documentation, and `package.json` |
| Allowlist | Unchanged: `index.html assets css data js` |

The live resource bodies were downloaded with a checkpoint-specific cache-busting query and compared byte-for-byte with the corresponding Git objects. This verifies the actual published Personal Archives code, rather than relying only on the page title or deployment status.

### Preserved failed deployment evidence

- Original Pages run [49145005867](https://github.com/StorlaT/VesporsRoom/actions/runs/49145005867), attempt 1: artifact `github-pages` ID `16689237169` uploaded; `actions/deploy-pages@v4` failed during deployment.
- The single authorized failed-job rerun was attempt 2 of that same run. Job `151289121817` uploaded another artifact with the same name, ID `16703941130`; the deploy step failed because two `github-pages` artifacts existed in that run.
- Both failed-run artifacts remain available under GitHub's configured artifact retention; neither was deleted. The Pages artifacts use the action's one-day default retention and are not permanent records.
- The later successful fresh dispatch above establishes publication. It does not erase the failures or close VR-TD-002.

The successful Pages log also contained the GitHub Actions warning that `configure-pages@v5`, `deploy-pages@v4`, and the Pages wrapper's nested `upload-artifact@v4.6.2` target Node.js 20 and are being forced to run on Node.js 24. Separate Node diagnostics `[DEP0040]` (`punycode`) and `[DEP0169]` (`url.parse`) also appeared in action output; these are not the GitHub Actions Node-20 runtime warning, and their precise bundled dependency owners were not established in this audit.

## Infrastructure responsibility inventory

| Responsibility | Authoritative source | Current role and boundary |
|---|---|---|
| Regression workflow | `.github/workflows/ci.yml` | Runs unit, functional, integration, accessibility and visual-directory tests on `main` pushes and pull requests. |
| Pages deployment | `.github/workflows/pages.yml` | Separate workflow, triggered by `main` push or manual dispatch; prepares and deploys a static allowlist. |
| Project commands and engines | `package.json` | Defines Node/npm engine ranges and npm scripts; no custom npm test framework is layered over Node's runner or Playwright. |
| Dependency resolution | `package-lock.json` | Lockfile v3; exact installed versions include `@playwright/test` 1.65.2 and `axe-core` 4.14.1. |
| Local Node major | `.nvmrc` | `24`; `README.md` and architecture documentation specify Node.js 24 and npm 11. |
| Unit tests | `tests/unit/` and `package.json` | Native `node --test tests/unit/*.test.js`. |
| Browser test configuration | `playwright.config.js` | One worker, no retries, six configured projects, base server and genuine repository-subpath server. |
| Functional tests | `tests/functional/` | Application behavior and accessibility-adjacent interactions across configured browser projects. |
| Integration tests | `tests/integration/subpath.spec.js` | Real `/VesporsRoom/` project-path loading; not a mocked root-only path. |
| Accessibility tests | `tests/accessibility/a11y.spec.js` | Axe checks in configured projects; not a complete WCAG 2.2 AA certification. |
| Visual smoke and candidate capture | `tests/visual/visual.spec.js`, `tests/visual/candidates.spec.js` | Smoke assertions and image writing currently share the `test:visual` directory selection. No Playwright screenshot-comparison assertions were found. |
| Review evidence and tooling | `ci-artifacts/capture-*.cjs`, `ci-artifacts/serve-dp034-review.cjs`, `visual-candidates/` | Explicitly invoked development capture scripts and local-only synthetic review; excluded from Pages. |
| Runtime artifact hygiene | `.gitignore` | Ignores `playwright-report/`, `test-results/`, and Playwright traces; historical `visual-candidates/` remains tracked. |
| Deployment payload | `pages.yml` and GitHub Pages environment | Copies only `index.html`, `assets`, `css`, `data`, and `js`; no application build or compilation step. |
| Phase decisions and risk | `docs/ROADMAP.md`, `docs/TEST_STRATEGY.md`, `docs/KNOWN_ISSUES.md`, `docs/TECHNICAL_DEBT.md` | Roadmap and test strategy document intent; CWN-KI-001 remains in the known-issue register. This audit establishes the technical-debt register because no separate register previously existed. |

The CI job uploads functional failure diagnostics immediately after the functional suite with `if: always()`, then uploads a combined report/test-results/visual-candidates artifact after later suites. Existing test order, 30-minute CI job timeout, Playwright one-worker setting, zero retries, browser projects, assertions, and applicability conditions are not changed by this audit.

### Toolchain and browser configuration

- Project engines: Node `>=24.0.0 <25.0.0`; npm `>=11.0.0 <12.0.0`.
- `.nvmrc` and CI `setup-node` both select Node 24. `npm ci` uses the committed v3 lockfile.
- This project Node version is distinct from the embedded Node runtime declared by JavaScript GitHub Actions in `action.yml`.
- The Playwright projects are Desktop Chromium, Microsoft Edge, Desktop Firefox, Desktop WebKit, Mobile Chromium, and Mobile WebKit. All six must remain configured.
- The current test-strategy note says Microsoft Edge is not executed on GitHub Actions Linux, while the DP-03.4 hosted report records Microsoft Edge results and the run log includes Edge project entries. Reconcile this documentation discrepancy against the hosted project results during CI-03.2; do not remove or exclude the project.

## Visual evidence and candidate-capture findings

### Entry points and writes

1. `tests/visual/candidates.spec.js` defines 16 logical Playwright scenarios and writes 16 named PNG paths directly under `visual-candidates/`. It is invoked by both `npm test` (which runs bare `playwright test`) and `npm run test:visual` (which selects the whole `tests/visual` directory). The CI workflow calls `npm run test:visual`, so ordinary hosted regression also generates captures and uploads the `visual-candidates/` directory.
2. The six-project expansion of that spec produces 18 applicable captures and 78 applicability skips. Those skips are the spec's own project guards, not functional regressions.
3. Eight manually invoked scripts also write review images under phase-specific `visual-candidates/` paths: `ci-artifacts/capture-dp0324.cjs`, `capture-dp03241.cjs`, `capture-dp03242.cjs`, `capture-dp03242-r1.cjs`, `capture-dp03243.cjs`, `capture-dp032cert.cjs`, `capture-dp033.cjs`, and `capture-dp034-review.cjs`. They are not npm scripts or CI steps. The DP-03.4 capture script writes the 11-image Personal Archives review gallery.
4. `tests/visual/visual.spec.js` checks two visibility conditions; it does not compare pixels. No `toHaveScreenshot` assertions or configured Playwright baseline paths were found.

### Evidence classification and preservation

- `visual-candidates/` contains 155 tracked paths, including 11 DP-03.4 review captures. These files are retained review/historical evidence, not automatically accepted Playwright baselines. There is no separate approved screenshot-comparison baseline set in the test configuration.
- `test-results/` and `playwright-report/` are disposable test-run outputs ignored by Git and uploaded for diagnostics. They are distinct from tracked visual evidence.
- The standard candidate generator previously overwrote three tracked images. They were restored and verified byte-identical to `HEAD`:
  - `visual-candidates/mobile-landscape.png` — blob `6f1a2a131cc55969d22d4f28927356fbd1df484e`
  - `visual-candidates/mobile-portrait.png` — blob `ae5a0305a8cc4ffe58919d87f961590bfa1c8726`
  - `visual-candidates/phase421-desktop-enlarged-photo.png` — blob `5a9f8c404a76a256eb980843f78ce5cd4692e0ee`
- Candidate generation is not needed to assert current application behavior. The DP-03.4 gallery already exists as review evidence; excluding the writer from ordinary regression does not remove its 11 captures or the separate visual smoke checks.
- DP034-TD-001 remains open and deferred. No image was regenerated, edited, removed, or staged during this audit.

## Regression coverage baseline

The comparable DP-03.4 preservation-safe local result is 132 unit passes and 392 Playwright passes, 202 configured skips, and zero failures. Against the prior comparable safe baseline (115 unit; 357 Playwright passes; 183 skips), coverage increased by 17 unit passes, 35 Playwright passes, and 19 configured skips. The exact suite-level reconciliation is recorded in the [DP-03.4 implementation report](./PERSONAL_ARCHIVES_DP034_IMPLEMENTATION_REPORT.md).

The preservation-safe browser command explicitly selects functional, integration, accessibility, and `tests/visual/visual.spec.js` suites. It excludes all 16 candidate-capture scenarios; none of their 18 applicable captures or 78 inapplicable project instances are counted as regression passes or skips. The existing visual smoke result is 2 passed/10 configured skips; it is not screenshot comparison.

The sole hosted regression workflow [49145005797](https://github.com/StorlaT/VesporsRoom/actions/runs/49145005797) remains a failure: its functional suite had 346 passed, 2 failed, and 186 skipped. The two failures were `REQ-SCRAPBOOK-102` and `REQ-SCRAPBOOK-103` in Desktop WebKit, within accepted CWN-KI-001. Hosted unit (132), integration (12), and accessibility (30 passed/6 skipped) passed. The visual suite reported 18 candidate captures and 2 smoke passes, with 78 and 10 configured skips respectively. Functional and combined diagnostic artifacts uploaded; their IDs and exact suite tables remain in the DP-03.4 report.

## GitHub Actions dependency audit

Release and action metadata below were checked against official GitHub repositories and tags on December 13, 2026. A JavaScript action's `runs.using` runtime is the runner's runtime for that action; it does not set the project's Node/npm toolchain.

| Action use | Current ref and declared runtime | Latest stable on current major | Latest stable overall / recommendation |
|---|---|---|---|
| `actions/checkout` (CI and Pages) | `v7.0.1`, `node24` | `v7.0.1` | `v7.0.1`, released 2026-07-20; keep, pin to `3d3c42e5aac5ba805825da76410c181273ba90b1`. |
| `actions/setup-node` (CI) | `v7.2.0`, `node24` | `v7.2.0` | `v7.2.0`, released 2026-12-02; keep, pin to `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`. |
| `actions/upload-artifact` (CI diagnostics) | `v7.0.2`, `node24` | `v7.0.2` | `v7.0.2`, released 2026-10-07; keep, pin to `cf430e030ddbb5b0abf93d22962f4752f3646cd9`. |
| `actions/configure-pages` (Pages) | `v5`, `node20` | `v5.0.0`, `node20` | `v6.0.0`, released 2026-03-25, `node24`; recommend upgrade and pin to `45bfe0192ca1faeb007ade9deae92b16b8254a0d`. Release notes identify the Node 24 migration and no static-site input change relevant to this repository. |
| `actions/upload-pages-artifact` (Pages) | `v4`, composite; embeds `actions/upload-artifact@ea165f8d65b6e75b540449e92b4886f43607fa02` (`v4.6.2`, `node20`) | `v4.0.0` | `v5.0.0`, released 2026-04-10, composite; embeds `actions/upload-artifact@bbbca2ddaa5d8feaa63e36b76fdaad77386f024f` (`v7.0.0`, Node 24). Recommend upgrade and pin wrapper to `fc324d3547104276b827a68afc52ff2a11cc49c9`. Its new `include-hidden-files` input defaults to `false`; preserve that behavior explicitly. |
| `actions/deploy-pages` (Pages) | `v4`, `node20` | `v4.0.5`, `node20` | `v5.0.1`, released 2026-09-01, `node24`; recommend upgrade and pin to `368f82528645a54fb793d4d04e342629a3f51346`. The release adds backoff/jitter to deployment polling; `artifact_name` remains supported. |

The current Pages runtime warning identifies exactly the old `configure-pages`, `deploy-pages`, and nested upload-artifact actions. The three currently used CI actions already declare Node 24. The Pages upgrades above are stable official releases and their action metadata declares Node 24; no prerelease is proposed. Recheck release metadata, action compatibility, signatures, and SHA resolution immediately before CI-03.2 implementation because releases can change after this dated audit.

Compatibility assessment: the repository uses no static-site generator input, so the `configure-pages` v6 release has no generator-specific behavior to activate. `upload-pages-artifact` v5 retains the `name`, `path`, and `retention-days` contract; its added hidden-file input defaults to `false`. `deploy-pages` v5 retains `artifact_name`, and its official documentation describes deploying the artifact produced by the Pages upload action. No incompatible artifact-format or required-input change was found for this static Pages use. The v5/v5 pair and dynamic artifact selector have not yet been exercised in this repository; hosted acceptance remains required in CI-03.2.

The current pages artifact's one-day retention is the action default. The proposal keeps it unless the product owner selects a longer recovery-evidence window. Attempt-specific names prevent same-run ambiguity; rerunning the combined static preparation/deploy job creates a fresh artifact rather than requiring the previous artifact to remain available.

## Evidence sources

- [GitHub Actions contexts reference](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) — `github.run_id` remains stable for reruns; `github.run_attempt` increments on each rerun.
- [GitHub documentation: rerunning workflows and jobs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs) — same source SHA/ref; jobs not rerun retain their outputs.
- Official action releases and metadata: [checkout](https://github.com/actions/checkout/releases/tag/v7.0.1), [setup-node](https://github.com/actions/setup-node/releases/tag/v7.2.0), [upload-artifact](https://github.com/actions/upload-artifact/releases/tag/v7.0.2), [configure-pages v6](https://github.com/actions/configure-pages/releases/tag/v6.0.0), [upload-pages-artifact v5](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0), [deploy-pages v5](https://github.com/actions/deploy-pages/releases/tag/v5.0.1).
- Versioned metadata: [configure-pages action.yml](https://github.com/actions/configure-pages/blob/v6.0.0/action.yml), [upload-pages-artifact action.yml](https://github.com/actions/upload-pages-artifact/blob/v5.0.0/action.yml), [deploy-pages action.yml](https://github.com/actions/deploy-pages/blob/v5.0.1/action.yml).
- [GitHub Pages custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
- Runtime warning link emitted by GitHub Actions: [Node 20 runner deprecation notice](https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/).

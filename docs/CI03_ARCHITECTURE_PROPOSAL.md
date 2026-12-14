# CI-03.2 CI/CD Modernization Proposal

## Status

**Implemented and prepared for checkpoint review.** CI-03.1 established the specification; CI-03.2 implemented the approved infrastructure architecture without application or deployment changes.

The proposal addresses DP034-TD-001 (candidate capture separation), VR-TD-002 (Pages rerun safety), and VR-TD-003 (Node 20 action-runtime warning). It preserves the accepted DP-03.4 outcome, CWN-KI-001 disposition, six Playwright projects, genuine `/VesporsRoom/` coverage, all existing behavior assertions and the current static-site deployment boundary.

## Decision summary

1. Exclude image writers from every ordinary Playwright invocation by default; require an explicit capture configuration and command.
2. Keep the existing visual smoke assertions. They are smoke tests, not screenshot comparisons.
3. Write any newly generated candidates under a unique, ignored output folder. Do not update or overwrite the 155 tracked visual-candidate paths.
4. Keep visual baseline updates a separate, explicit human-approved operation. No Playwright comparison baselines currently exist; do not create or accept them as part of CI-03.
5. Keep the regression and Pages workflows separate.
6. Give each Pages artifact a name containing both workflow run ID and attempt number; configure deploy-pages to select that exact name.
7. Upgrade only the three Pages actions with verified latest stable Node 24 releases. Retain the already-current checkout, setup-node, and CI upload-artifact releases, pinning every external action to a reviewed full commit SHA.
8. Preserve Node 24/npm 11, Playwright 1.65.2, the six browser projects, current regression assertions/settings, deployment environment and allowlist.

## Proposed command architecture

| Command | Proposed contract |
|---|---|
| `npm run test:unit` | Keep native Node unit tests unchanged. |
| `npm run test:functional` | Keep functional suite and all existing projects/assertions unchanged. |
| `npm run test:integration` | Keep genuine `/VesporsRoom/` integration unchanged. |
| `npm run test:a11y` | Keep the current accessibility command and suite unchanged. |
| `npm run test:responsive` | Keep the current focused responsive selector unchanged. |
| `npm run test:visual` | Select only `tests/visual/visual.spec.js`, retaining its two visual-smoke assertions and configured project conditions. Do not include candidate capture. |
| `npm run test:regression` | Run unit tests, then one default Playwright run across functional, integration, accessibility, and visual-smoke specs. The shared Playwright config excludes candidate writers by default. |
| `npm test` | Alias the safe complete regression command. The default Playwright selection is safe because candidate writers are excluded in the shared config. |
| `npm run visual:capture` | Explicitly select `tests/visual/candidates.spec.js` using a capture-only Playwright config and only the existing representative Desktop Chromium and Mobile Chromium projects. Write to a fresh per-run folder. Candidate outputs are review evidence, not test passes or baselines. |
| `npm run visual:update` | Do not add an executable update command until approved screenshot-comparison specs and baselines exist. If introduced later, it must explicitly invoke Playwright's snapshot-update mode against only those specs, never run in `npm test` or CI, and require human review before accepting tracked files. |

### Candidate isolation mechanism

- Add a default `testIgnore` for `tests/visual/candidates.spec.js` to `playwright.config.js`, so a bare `npx playwright test` is also non-destructive.
- Add `playwright.visual-capture.config.js` that imports the shared Playwright config, retains its server, browser definitions and settings, and explicitly overrides only the candidate exclusion. Do not duplicate the six-project or server configuration.
- Change candidate writers to create output beneath a fresh `visual-candidates/generated/<unique-run-id>/` folder; fail rather than fall back to the historical fixed paths if unique output setup fails.
- Ignore only `visual-candidates/generated/` in `.gitignore`. Do not ignore or remove historical candidate paths. GitHub Actions can still upload an explicitly selected ignored path if a future authorized workflow needs it.
- The capture command is not part of `npm test`, `test:regression`, or the standard hosted regression workflow. The existing phase capture scripts remain explicit review tooling.
- Keep candidate generation, visual smoke, and any future approved screenshot baselines in separate roles and directories.

No visual verification is removed: existing visual smoke remains in complete regression. Candidate capture stays available as an explicit review command. Automated pixel comparison is not currently implemented and must not be represented as if it were.

## Regression-count reconciliation

The new complete regression command is expected to reproduce the accepted preservation-safe baseline, provided no unrelated changes occur:

- Unit: 132 passed.
- Playwright regression: 392 passed, 202 configured skips, zero failures.
- Candidate capture: excluded from regression counts.
- Existing six browser projects and their applicability conditions remain intact.

The previous candidate spec has 16 logical scenarios across six projects: 18 capture-applicable instances and 78 candidate-only applicability skips. Those 18 generated-image executions are not functional regression passes, and those 78 candidate-only skips are not included in the 202 regression skips. If the explicit capture command selects only the two representative projects, it should generate 18 images without counting any result toward the complete regression totals.

The baseline comparison is DP-03.4's preservation-safe run, not the standard run that could overwrite tracked captures. The 17 additional unit tests, 35 net additional Playwright passes, and 19 additional configured skips relative to the comparable safe baseline remain documented in the DP-03.4 report. CI-03 must not change tests, assertions, timeouts, retries, workers, browser versions, or applicability to make the totals look better.

## GitHub Actions changes

### Regression workflow

- Continue to run the existing unit, functional, integration, accessibility, and visual-smoke suites.
- Replace the directory-wide visual command with the smoke-only `test:visual` contract.
- Keep immediate functional failure upload (`if: always()`) and the combined Playwright report/`test-results` upload. Keep current artifact names unless a separate compatibility decision approves renaming them.
- Do not run `visual:capture` in ordinary CI. Remove `visual-candidates/` from the ordinary combined artifact path so that it does not upload stale tracked review images as if they were fresh diagnostic output.
- Keep the six configured Playwright projects, the genuine subpath server, browser setup, job timeout, one-worker setting, zero retries, assertions, `if: always()` behavior, and diagnostic retention behavior unchanged.

### Pages workflow and artifact identity

Keep the current one-job static workflow and production allowlist. Set the same attempt-specific name on upload and deploy:

```yaml
- uses: actions/upload-pages-artifact@<reviewed-full-sha> # v5.0.0
  with:
    name: github-pages-${{ github.run_id }}-${{ github.run_attempt }}
    path: ${{ runner.temp }}/cwn-pages
    include-hidden-files: false

- uses: actions/deploy-pages@<reviewed-full-sha> # v5.0.1
  with:
    artifact_name: github-pages-${{ github.run_id }}-${{ github.run_attempt }}
```

`github.run_id` is stable within reruns; `github.run_attempt` increments on each rerun. `upload-pages-artifact` exposes `name`, and `deploy-pages` exposes `artifact_name`. This ties the deployment step to exactly one artifact from exactly the current run attempt, while preserving earlier attempt artifacts rather than deleting or overwriting them.

For the current single-job workflow, a failed-job rerun re-executes preparation and upload under a new attempt-specific name, then deploys that new artifact. A full workflow rerun likewise gets a distinct attempt number; a fresh dispatch gets a new run ID. Continue to verify the resulting deployment's full SHA and production file hashes.

`include-hidden-files: false` explicitly retains the present safe default. The only hidden descendants found under the allowlisted source trees are `.gitkeep` directory markers; no hidden production content is needed. Keep the current `retention-days: 1` default unless the product owner requests a longer artifact recovery/audit window. A retry in the recommended combined architecture rebuilds the same static source from the same commit, rather than depending on a previous one-day artifact.

## Pages architecture options

| Option | Reliability and reruns | Simplicity | Traceability and preservation | Assessment |
|---|---|---|---|---|
| A. Attempt-specific artifact identity in the existing job | Handles failed-job and full-workflow reruns by generating a unique name per attempt and selecting it explicitly. Does not rely on one artifact per run. | Lowest; preserves current preparation/deploy sequence. | `run_id` plus `run_attempt` identifies each artifact; previous attempt artifacts are not overwritten. | **Recommended.** The site is copied from a static allowlist with no expensive build output to reuse. |
| B. Separate build/upload and deploy jobs | A deploy-only rerun can reuse the successful build job and its artifact-name output. GitHub documents that jobs not rerun retain outputs. A full rerun must still use a new attempt name. A one-day artifact may expire before a delayed retry, requiring a full rerun or longer retention. | Medium; introduces `needs`, job outputs, cross-job environment/permission review and artifact-lifetime coupling. | Clean build/deploy boundary; the deployment must use the exact name output by the successful build job, not recompute the current attempt name. | Viable if build cost or artifact promotion justifies it; unnecessary for this static copy. |
| C. Separate jobs plus attempt-specific identity | Covers both retry types and protects against duplicate artifacts. | Highest; combines both mechanisms and their job-output/retention concerns. | Strong separation and attempt traceability. | No material reliability benefit over A for this repository's current static packaging step. |

Option A is the smallest change that directly addresses the observed failure. Do not assume job separation alone fixes duplicate artifact selection: any design must also define which unique artifact the deploy step consumes on a failed-job retry and a full-workflow retry.

## Proposed action pins

The CI-03.1 audit verified these official releases and resolved release tags to full commits. Revalidate each before implementation:

| Action | Recommended release | Full commit SHA | Runtime |
|---|---|---|---|
| `actions/checkout` | `v7.0.1` | `3d3c42e5aac5ba805825da76410c181273ba90b1` | Node 24 |
| `actions/setup-node` | `v7.2.0` | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` | Node 24 |
| `actions/upload-artifact` | `v7.0.2` | `cf430e030ddbb5b0abf93d22962f4752f3646cd9` | Node 24 |
| `actions/configure-pages` | `v6.0.0` | `45bfe0192ca1faeb007ade9deae92b16b8254a0d` | Node 24 |
| `actions/upload-pages-artifact` | `v5.0.0` | `fc324d3547104276b827a68afc52ff2a11cc49c9` | Composite; nested upload-artifact v7 uses Node 24 |
| `actions/deploy-pages` | `v5.0.1` | `368f82528645a54fb793d4d04e342629a3f51346` | Node 24 |

Use the form `uses: actions/<name>@<full-40-character-commit> # vX.Y.Z`. Obtain the tag ref from the official action repository, peel annotated tags to the commit object, verify the release page and action metadata, review the commit/tag and release changes, then check in the exact SHA with the version comment. Do not use a floating major tag for the final pin. The three current CI action versions are already the latest stable versions; pinning does not require an npm dependency or lockfile change.

The known GitHub Actions Node-20 runtime warning should disappear when all three Pages actions and the nested artifact uploader use the proposed Node-24-native releases. This is an expectation, not a verified CI-03.2 result. Reinspect logs after implementation for both the runner warning and separate Node API deprecations `[DEP0040]` and `[DEP0169]`.

## Proposed CI-03.2 file inventory

Only the following files are proposed; no application, campaign data, artwork, package dependency, or test assertion changes are planned.

| File | Proposed change |
|---|---|
| `.github/workflows/ci.yml` | Keep existing suites and diagnostic uploads; call smoke-only visual command; stop ordinary candidate generation and omit historical candidates from the combined regression artifact. |
| `.github/workflows/pages.yml` | Pin reviewed action SHAs; use identical run/attempt-specific artifact upload and deploy names; explicitly retain hidden-file exclusion; preserve trigger, permissions, environment, concurrency, allowlist, and packaging. |
| `package.json` | Add safe `test:regression`; make `npm test` call it; scope `test:visual` to smoke; add explicit `visual:capture`; retain existing suite commands and Node/npm requirements. No `visual:update` until actual approved baselines exist. |
| `playwright.config.js` | Exclude candidate tests from default runs while retaining the existing six projects, servers, and execution settings. |
| `playwright.visual-capture.config.js` (new) | Reuse the base configuration and explicitly re-enable only candidate capture. |
| `tests/visual/candidates.spec.js` | Preserve all assertions and applicability guards; write only to unique generated output paths, never historical names. |
| `.gitignore` | Ignore only `visual-candidates/generated/`. |
| `README.md` | Document safe full regression, visual smoke, and explicit capture commands. |
| `docs/TEST_STRATEGY.md` | Reconcile commands, visual-smoke versus candidate roles, current baseline status, and hosted Edge project evidence. |
| `docs/ARCHITECTURE.md` | Record non-destructive evidence and deployment artifact identity decisions. |
| `docs/TECHNICAL_DEBT.md` | Update the three CI-03 debt dispositions and attach implementation evidence. |
| `docs/ROADMAP.md` | Record CI-03 phase status without starting DP-03.5. |
| `docs/CI03_INFRASTRUCTURE_AUDIT.md`, `docs/CI03_ARCHITECTURE_PROPOSAL.md`, `docs/CI03_ACCEPTANCE.md` | Update the current audit/proposal/acceptance record with implementation and hosted evidence; do not rewrite historical DP-03.4 results. |

`package-lock.json` is not expected to change because this proposal adds no npm dependency. `docs/KNOWN_ISSUES.md` remains authoritative for CWN-KI-001 and is not changed to imply remediation.

## Implementation sequence and verification

1. Receive product-owner approval of Option A, action versions/pins, candidate-output policy, artifact retention, and the implementation inventory.
2. Implement the safe Playwright default and explicit candidate command; verify candidate generation writes only to a new ignored folder and leaves all tracked evidence byte-identical.
3. Run focused unit and Playwright checks for candidate selection and output isolation, then the complete preservation-safe regression. Require the accepted baseline counts unless an independently explained test addition changes them.
4. Update CI to retain immediate functional diagnostics and combined reports while excluding candidate generation.
5. Update Pages action pins and run/attempt artifact naming; inspect the prepared artifact file list to confirm the existing allowlist and empty production directory.
6. Perform a normal hosted regression and deployment only after separately authorized. Verify workflow SHA, artifact name, artifact count, deployment status, live resource hashes, title, empty directory, and excluded fixture/review/diagnostic paths.
7. Validate failed-job and full-workflow rerun identity without deleting artifacts. An intentional production workflow failure/retry requires explicit owner approval; do not manufacture a failure or perform multiple retries as part of CI-03.2.
8. Reconcile the test-strategy Edge statement with observed hosted project counts. Preserve actual outcomes; do not infer missing browser coverage.
9. Update acceptance and technical-debt records; leave deployment and regression results as separate status fields.

## Rollback

If implementation regresses tests, artifact selection, evidence preservation, or production verification, stop further deployments. Under an authorized rollback, revert the CI-03.2 change with a new revert commit; do not rewrite history. Restore the prior npm and Playwright command contracts and workflow references from the pre-change checkpoint. Preserve generated and historical artifacts; do not use cleanup to make the tree appear clean. If a new artifact name cannot be deployed, use the workflow's last known-good source revision only with explicit owner authorization and verify the resulting production SHA.

## Product-owner decisions required

- Approve Option A attempt-specific artifact naming rather than a two-job build/deploy split.
- Approve the six proposed exact action versions and full-SHA pins, subject to a fresh compatibility/release check at implementation.
- Approve unique, ignored candidate output and limiting explicit capture to existing representative Chromium projects.
- Confirm that no automated screenshot baseline should be introduced until separate visual review and acceptance; decide whether a later `visual:update` command is wanted.
- Retain one-day Pages artifact retention or select a longer audit/recovery window.
- Authorize whether CI-03.2 may perform one hosted Pages deployment and one controlled rerun validation. Do not assume an intentional failed production deployment is approved.
- Approve correcting the outdated Microsoft Edge execution statement in the test strategy after log evidence is reconciled.
- Confirm CI-03.2 proceeds as the next authorized infrastructure implementation without beginning DP-03.5.

## Reusable Hollowquill Studios patterns

- Regression tests must not mutate tracked or approved evidence; generated review outputs use unique, ignored locations.
- Separate behavioral smoke, screenshot candidates, and approved screenshot baselines; baseline acceptance remains a human decision.
- Bind deployment to an explicit workflow-run-and-attempt artifact identity and verify the live bytes against the source commit.
- Pin third-party actions to reviewed full commit SHAs, retaining human-readable release tags and refreshing them through controlled review.
- Document action runtime separately from the language/toolchain version used by the project.
- Upload functional failure traces immediately and retain a combined test report, without weakening tests to obtain a green workflow.

## Scope boundary

CI-03.1 is documentation and investigation only. Production behavior, tests, package scripts, dependencies, workflows, Pages settings, campaign data, artwork, visual evidence, and Git history remain unchanged by the proposal. CWN-KI-001 remains **Open — Accepted Non-Blocking Risk**; no Scrapbook remediation is proposed.

# CI-03.2 Infrastructure Modernization Implementation Report

## Implementation summary

CI-03.2 implements the approved CI-03.1 candidate-separation, Pages rerun-safety and GitHub Actions runtime changes. It makes no application, campaign, artwork, Character Directory, production allowlist or deployment-setting changes.

## Modified files

The implementation changes `.github/workflows/ci.yml`, `.github/workflows/pages.yml`, `.gitignore`, `README.md`, `package.json`, `playwright.config.js`, `tests/visual/candidates.spec.js`, and documentation. The new files are `playwright.visual-capture.config.js`, `ci-artifacts/run-visual-capture.cjs`, and `ci-artifacts/CI03_LOCAL_SOURCE_MANIFEST.txt`.

## Regression command architecture

- `npm test` aliases `npm run test:regression`.
- `npm run test:regression` runs unit tests followed by functional, integration, accessibility and visual-smoke Playwright selections.
- `test:visual` selects only `tests/visual/visual.spec.js`.
- The shared Playwright configuration ignores `tests/visual/candidates.spec.js`.
- Candidate capture is not executed by unit or ordinary browser regression.

## Candidate-generation workflow

`npm run visual:capture` launches the candidate-only Playwright configuration for Desktop Chromium and Mobile Chromium. It creates a unique ignored directory beneath `visual-candidates/generated/`, passes that directory to the candidate spec, and exits with the Playwright result. No candidate output is copied into historical tracked candidate paths.

## Historical evidence preservation

Ordinary regression and explicit capture did not modify tracked visual candidates. The three previously affected tracked image hashes remain:

- `mobile-landscape.png`: `6f1a2a131cc55969d22d4f28927356fbd1df484e`
- `mobile-portrait.png`: `ae5a0305a8cc4ffe58919d87f961590bfa1c8726`
- `phase421-desktop-enlarged-photo.png`: `5a9f8c404a76a256eb980843f78ce5cd4692e0ee`

## Pages artifact naming

The Pages workflow uses `github-pages-${{ github.run_id }}-${{ github.run_attempt }}` for both upload and deploy selection. It preserves the existing one-job static workflow, production allowlist, environment, concurrency and packaging. No deployment or hosted workflow was executed locally.

## Action version and SHA verification

- `actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1` — v7.0.1
- `actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` — v7.2.0
- `actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9` — v7.0.2
- `actions/configure-pages@45bfe0192ca1faeb007ade9deae92b16b8254a0d` — v6.0.0
- `actions/upload-pages-artifact@fc324d3547104276b827a68afc52ff2a11cc49c9` — v5.0.0
- `actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346` — v5.0.1

Each tag was resolved against the official action repository and matched the documented full SHA.

## Local regression results

- Unit: 132 passed, 0 failed.
- Playwright: 392 passed, 202 skipped, 0 failed.
- Explicit visual capture: 18 passed, 14 skipped, 0 failed across 32 representative two-project executions.
- The 18 candidate captures are review evidence and are not counted among the 392 ordinary regression passes.
- CWN-KI-001: no recurrence or remediation was performed locally.

## Source integrity

The implementation source manifest contains 17 paths. Its aggregate SHA-256 fingerprint is `c69bac3e526aa34d8a2fd315993e6d922d20650826a0989668cb7b11980e0de0`. The manifest records implementation and reconciled infrastructure/release documentation, while the acceptance register and implementation report are separate reconciliation documents. It does not claim the worktree equals the DP-03.4 committed source fingerprint.

## Hosted CI-03.3 verification

- Regression workflow: `49348411426`, success, attempt 1, checkpoint `f6cf07373f3e5063ddac25507737551baf807247`.
- Unit: 132 passed.
- Functional: 348 passed, 186 skipped.
- Integration: 12 passed.
- Accessibility: 30 passed, 6 skipped.
- Visual smoke: 2 passed, 10 skipped.
- Total Playwright: 392 passed, 202 skipped, zero failures.
- All six browser projects remained configured; hosted logs showed no `candidates.spec.js` execution.
- Functional artifact `16791111533`; combined artifact `16789662249`.
- Initial Pages deployment: run `49348411392`, attempt 1, job `151862625098`, artifact `github-pages-49348411392-1`, ID `16786019384`, deployment `8543216854`, success.
- Controlled rerun: same run ID, attempt 2, job `151865650095`, artifact `github-pages-49348411392-2`, ID `16786319588`, deployment `8543323676`, success.

The live site returned HTTP 200 with title `Vespor's Room`. `index.html`, four production JavaScript modules, `css/datapad.css`, and `data/characters.json` matched checkpoint Git blobs byte-for-byte. The character directory contains a zero-entry array. Tests, diagnostics, visual candidates, docs and package configuration returned 404.

The previous Node.js 20 action-runtime warning did not appear in the upgraded Pages attempt logs. No `[DEP0040]` or `[DEP0169]` warning appeared in the available Pages-run logs.

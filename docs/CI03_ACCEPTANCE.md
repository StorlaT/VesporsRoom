# CI-03.1 Acceptance Register

## Status

- **Engineering:** 30/30 CI-03.1 audit/specification criteria documented.
- **CI-03.2 implementation:** Prepared for checkpoint review. Hosted verification is deferred to CI-03.3.
- **DP-03.4:** All 50 criteria remain accepted; hosted regression remains a failure within CWN-KI-001, and production deployment is separately verified.

`PASS — documented` means the CI-03.1 investigation or proposal is complete. It does not claim that CI-03.2 implementation or hosted verification has occurred.

| ID | Acceptance criterion | Status | Evidence |
|---|---|---|---|
| CI03-AC-001 | DP-03.4 production deployment is verified against the approved checkpoint. | PASS — documented | [Deployment verification](./CI03_INFRASTRUCTURE_AUDIT.md#dp-034-production-deployment-verification) |
| CI03-AC-002 | Historical deployment failure and recovery evidence is preserved. | PASS — documented | [Failed deployment evidence](./CI03_INFRASTRUCTURE_AUDIT.md#preserved-failed-deployment-evidence) |
| CI03-AC-003 | Existing infrastructure responsibilities are inventoried. | PASS — documented | [Responsibility inventory](./CI03_INFRASTRUCTURE_AUDIT.md#infrastructure-responsibility-inventory) |
| CI03-AC-004 | All candidate-capture entry points are identified. | PASS — documented | [Visual evidence and writers](./CI03_INFRASTRUCTURE_AUDIT.md#visual-evidence-and-candidate-capture-findings) |
| CI03-AC-005 | Historical and approved visual evidence is classified. | PASS — documented | [Evidence classification](./CI03_INFRASTRUCTURE_AUDIT.md#evidence-classification-and-preservation) |
| CI03-AC-006 | Non-destructive regression architecture is specified. | PASS — documented | [Candidate isolation](./CI03_ARCHITECTURE_PROPOSAL.md#candidate-isolation-mechanism) |
| CI03-AC-007 | Explicit candidate-generation architecture is specified. | PASS — documented | [Command architecture](./CI03_ARCHITECTURE_PROPOSAL.md#proposed-command-architecture) |
| CI03-AC-008 | Explicit baseline-update controls are specified. | PASS — documented | [Baseline update control](./CI03_ARCHITECTURE_PROPOSAL.md#proposed-command-architecture) |
| CI03-AC-009 | Existing regression coverage is mapped to the proposed architecture. | PASS — documented | [Regression reconciliation](./CI03_ARCHITECTURE_PROPOSAL.md#regression-count-reconciliation) |
| CI03-AC-010 | Expected regression counts are reconciled. | PASS — documented | [Regression counts](./CI03_ARCHITECTURE_PROPOSAL.md#regression-count-reconciliation) |
| CI03-AC-011 | Duplicate Pages artifact failure is documented. | PASS — documented | [Failed deployment evidence](./CI03_INFRASTRUCTURE_AUDIT.md#preserved-failed-deployment-evidence) |
| CI03-AC-012 | Deployment recovery scenarios are evaluated. | PASS — documented | [Pages architecture options](./CI03_ARCHITECTURE_PROPOSAL.md#pages-architecture-options) |
| CI03-AC-013 | Attempt-specific artifact identity is evaluated. | PASS — documented | [Artifact identity](./CI03_ARCHITECTURE_PROPOSAL.md#pages-workflow-and-artifact-identity) |
| CI03-AC-014 | Separate build and deployment jobs are evaluated. | PASS — documented | [Pages architecture options](./CI03_ARCHITECTURE_PROPOSAL.md#pages-architecture-options) |
| CI03-AC-015 | Recommended deployment architecture is justified. | PASS — documented | [Option A recommendation](./CI03_ARCHITECTURE_PROPOSAL.md#pages-architecture-options) |
| CI03-AC-016 | Production deployment allowlist is protected. | PASS — documented | [Verified allowlist](./CI03_INFRASTRUCTURE_AUDIT.md#dp-034-production-deployment-verification) |
| CI03-AC-017 | Existing GitHub Actions dependencies are inventoried. | PASS — documented | [Action dependency audit](./CI03_INFRASTRUCTURE_AUDIT.md#github-actions-dependency-audit) |
| CI03-AC-018 | Current action runtimes are verified. | PASS — documented | [Action runtime matrix](./CI03_INFRASTRUCTURE_AUDIT.md#github-actions-dependency-audit) |
| CI03-AC-019 | Latest compatible stable action releases are verified. | PASS — documented | [Stable release matrix](./CI03_INFRASTRUCTURE_AUDIT.md#github-actions-dependency-audit) |
| CI03-AC-020 | Proposed upgrades are supported by official documentation. | PASS — documented | [Official evidence sources](./CI03_INFRASTRUCTURE_AUDIT.md#evidence-sources) |
| CI03-AC-021 | Remaining runtime warnings are accurately identified. | PASS — documented | [Runtime warning findings](./CI03_INFRASTRUCTURE_AUDIT.md#github-actions-dependency-audit) |
| CI03-AC-022 | Existing project toolchain requirements are preserved. | PASS — documented | [Toolchain inventory](./CI03_INFRASTRUCTURE_AUDIT.md#toolchain-and-browser-configuration) |
| CI03-AC-023 | Functional and combined diagnostic artifact preservation is specified. | PASS — documented | [Regression workflow proposal](./CI03_ARCHITECTURE_PROPOSAL.md#regression-workflow) |
| CI03-AC-024 | CWN-KI-001 remains outside remediation scope. | PASS — documented | [Protected scope](./CI03_ARCHITECTURE_PROPOSAL.md#scope-boundary) |
| CI03-AC-025 | Production application behaviour remains unchanged. | PASS — documented | [Scope boundary](./CI03_ARCHITECTURE_PROPOSAL.md#scope-boundary) |
| CI03-AC-026 | Exact proposed implementation inventory is available. | PASS — documented | [CI-03.2 file inventory](./CI03_ARCHITECTURE_PROPOSAL.md#proposed-ci-032-file-inventory) |
| CI03-AC-027 | Infrastructure rollback procedure is documented. | PASS — documented | [Rollback](./CI03_ARCHITECTURE_PROPOSAL.md#rollback) |
| CI03-AC-028 | Reusable engineering patterns are identified. | PASS — documented | [Reusable patterns](./CI03_ARCHITECTURE_PROPOSAL.md#reusable-hollowquill-studios-patterns) |
| CI03-AC-029 | CI-03.2 implementation specification is available. | PASS — documented | [CI-03.2 proposal](./CI03_ARCHITECTURE_PROPOSAL.md) |
| CI03-AC-030 | Product-owner decisions are explicitly identified. | PASS — documented | [Decisions required](./CI03_ARCHITECTURE_PROPOSAL.md#product-owner-decisions-required) |

## Approval gate

CI-03.2 implementation is complete for local checkpoint review. No commit, push or deployment has occurred. Hosted verification remains deferred to CI-03.3. DP-03.5 remains outside this phase and has not begun.

## CI-03.2 implementation acceptance

**Engineering status:** 32/33 local implementation criteria satisfied; CI032-AC-033 is explicitly deferred to the separate CI-03.3 hosted checkpoint.

| ID | Criterion | Status | Evidence |
|---|---|---|---|
| CI032-AC-001 | Standard regression excludes candidate generation. | PASS | `testIgnore` in `playwright.config.js`; 392 Playwright passes excluded no candidate writers. |
| CI032-AC-002 | Functional regression remains intact. | PASS | `npm run test:functional` remained in the complete regression command and assertions are unchanged. |
| CI032-AC-003 | Integration regression remains intact. | PASS | Genuine `/VesporsRoom/` integration remained unchanged and passed locally. |
| CI032-AC-004 | Accessibility regression remains intact. | PASS | Accessibility selection remained unchanged. |
| CI032-AC-005 | Visual smoke regression remains intact. | PASS | `test:visual` now selects only `tests/visual/visual.spec.js`. |
| CI032-AC-006 | Existing assertions remain unchanged. | PASS | No test assertion or applicability guard was weakened. |
| CI032-AC-007 | Tracked historical visual evidence is preserved. | PASS | Ordinary run and capture left historical candidates unchanged; three known historical hashes remained byte-identical. |
| CI032-AC-008 | Explicit candidate-generation command exists. | PASS | `npm run visual:capture`. |
| CI032-AC-009 | Candidate output is isolated and ignored. | PASS | Output uses `visual-candidates/generated/<unique-run>/` and `.gitignore` excludes that directory. |
| CI032-AC-010 | Baseline updates require explicit action. | PASS | No baseline-update command or automatic baseline approval was added. |
| CI032-AC-011 | Regression counts are accurately reconciled. | PASS | Local unit 132; Playwright 392 passed, 202 skipped, 0 failed. |
| CI032-AC-012 | Pages artifact names are attempt-specific. | PASS | `github-pages-${{ github.run_id }}-${{ github.run_attempt }}`. |
| CI032-AC-013 | Upload and deployment select the same artifact name. | PASS | The upload `name` and deploy `artifact_name` expressions match. |
| CI032-AC-014 | Failed-job reruns cannot create ambiguous artifact names. | PASS | Attempt number changes each rerun and the deploy step names the current attempt artifact. |
| CI032-AC-015 | Full-workflow reruns use distinct artifact identities. | PASS | Run attempt and run ID remain part of the identity contract. |
| CI032-AC-016 | Fresh manual deployments remain supported. | PASS | Existing `workflow_dispatch` trigger and environment are preserved. |
| CI032-AC-017 | Production allowlist remains unchanged. | PASS | Pages packaging remains `index.html assets css data js`. |
| CI032-AC-018 | configure-pages uses reviewed v6.0.0. | PASS | Full SHA `45bfe0192ca1faeb007ade9deae92b16b8254a0d`. |
| CI032-AC-019 | upload-pages-artifact uses reviewed v5.0.0. | PASS | Full SHA `fc324d3547104276b827a68afc52ff2a11cc49c9`. |
| CI032-AC-020 | deploy-pages uses reviewed v5.0.1. | PASS | Full SHA `368f82528645a54fb793d4d04e342629a3f51346`. |
| CI032-AC-021 | All reviewed action references use verified full SHAs. | PASS | Official tags resolve to the documented 40-character SHAs. |
| CI032-AC-022 | Project Node/npm requirements remain unchanged. | PASS | Node `>=24.0.0 <25.0.0`; npm `>=11.0.0 <12.0.0`. |
| CI032-AC-023 | Application dependencies remain unchanged. | PASS | No application dependency or lockfile change. |
| CI032-AC-024 | Functional failure artifacts remain available. | PASS | Existing `if: always()` functional upload is retained. |
| CI032-AC-025 | Combined regression artifacts remain available. | PASS | Combined report/test-results upload remains `if: always()`; candidate writers are excluded. |
| CI032-AC-026 | Six browser projects remain configured. | PASS | Base Playwright configuration retains Chromium, Edge, Firefox, WebKit and two mobile projects. |
| CI032-AC-027 | Genuine nested-path testing remains intact. | PASS | Integration suite remained unchanged and passed locally. |
| CI032-AC-028 | CWN-KI-001 remains outside remediation scope. | PASS | No Scrapbook or test-risk remediation was performed. |
| CI032-AC-029 | Production application behaviour remains unchanged. | PASS | No application source, artwork, campaign data or Character Directory file changed. |
| CI032-AC-030 | Infrastructure changes are fully documented. | PASS | Audit, proposal, register, test strategy, architecture, debt and implementation report. |
| CI032-AC-031 | Local regression passes outside accepted known issues. | PASS | 132 unit, 392 Playwright, 202 skips, zero failures. |
| CI032-AC-032 | Source manifest and fingerprint are recorded. | PASS | `ci-artifacts/CI03_LOCAL_SOURCE_MANIFEST.txt`; aggregate `c69bac3e526aa34d8a2fd315993e6d922d20650826a0989668cb7b11980e0de0`. |
| CI032-AC-033 | Hosted verification is deferred to CI-03.3. | DEFERRED | No hosted workflow or deployment was rerun in CI-03.2. |

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const runId = `${new Date().toISOString().replace(/[:.]/g, '-')}-${process.pid}-${Math.random().toString(36).slice(2, 8)}`;
const outputDirectory = path.join(process.cwd(), 'visual-candidates', 'generated', runId);

fs.mkdirSync(outputDirectory, { recursive: true });

const result = spawnSync(
  process.execPath,
  [
    require.resolve('@playwright/test/cli'),
    'test',
    'tests/visual/candidates.spec.js',
    '--config=playwright.visual-capture.config.js'
  ],
  {
    cwd: process.cwd(),
    env: {
      ...process.env,
      VISUAL_CANDIDATE_OUTPUT: path.relative(process.cwd(), outputDirectory).replace(/\\/g, '/')
    },
    stdio: 'inherit'
  }
);

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);

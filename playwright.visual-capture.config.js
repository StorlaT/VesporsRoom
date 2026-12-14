import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config.js';

export default defineConfig({
  ...baseConfig,
  testMatch: ['**/visual/candidates.spec.js'],
  testIgnore: [],
  projects: baseConfig.projects.filter((project) =>
    ['Desktop Chromium', 'Mobile Chromium'].includes(project.name)
  )
});

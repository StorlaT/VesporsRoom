import { test, expect } from '@playwright/test';
import axe from 'axe-core';

async function runAxe(page) {
  await page.addScriptTag({ content: axe.source });
  return page.evaluate(async () => window.axe.run(document, { resultTypes: ['violations'] }));
}

test('REQ-A11Y-001 desktop landing has no automatically detectable axe violations', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop accessibility scenario');
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  const results = await runAxe(page);
  expect(results.violations).toEqual([]);
});

test('REQ-A11Y-002 mobile navigation exposes accurate accessible state', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.room')).toHaveAttribute('data-initialized', 'true');
  const toggle = page.locator('.mobile-header__menu-toggle');
  await expect(toggle).toHaveAccessibleName('Open apartment navigation');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(toggle).toHaveAccessibleName('Close apartment navigation');
  const results = await runAxe(page);
  expect(results.violations).toEqual([]);
});

test('REQ-A11Y-003 open object viewer is named and has no Axe violations', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Viewer accessibility desktop scenario');
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="scrapbook"]').click();

  const dialog = page.getByRole('dialog', { name: 'Scrapbook' });
  await expect(dialog).toBeVisible();
  await expect(page.locator('[data-viewer-close]')).toBeFocused();

  const results = await runAxe(page);
  expect(results.violations).toEqual([]);

  for (let index = 0; index < 5; index += 1) {
    await page.keyboard.press('Tab');
    const contained = await page.evaluate(() => Boolean(document.activeElement?.closest('.viewer')));
    expect(contained).toBe(true);
  }

  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('[data-hotspot-id="scrapbook"]')).toBeFocused();
});

test('DP-01-A11Y open physical datapad has no Axe violations', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop datapad accessibility scenario');
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="datapad"]').click();
  await expect(page.getByRole('dialog', { name: 'Datapad' })).toBeVisible();
  await expect(page.locator('.datapad')).toBeVisible();

  const results = await runAxe(page);
  expect(results.violations).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.locator('[data-hotspot-id="datapad"]')).toBeFocused();
});

test('DP-033-A11Y populated Character Directory has no Axe violations', async ({ page }, testInfo) => {
  const mobile = testInfo.project.name.includes('Mobile');
  await page.route('**/data/characters.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/directory-dp033-multiple.json',
    contentType: 'application/json'
  }));
  await page.goto('/');
  if (mobile) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await expect(page.locator('.personal-archives__directory-row')).toHaveCount(2);
  const results = await runAxe(page);
  expect(results.violations).toEqual([]);
});

test('DP-034-A11Y Personal File navigation is named and has no Axe violations', async ({ page }, testInfo) => {
  await page.route('**/data/characters.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp034-directory.json',
    contentType: 'application/json'
  }));
  await page.route('**/data/characters/ember-test.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp034-ember-test.json',
    contentType: 'application/json'
  }));

  await page.goto('/');
  if (testInfo.project.name.includes('Mobile')) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await page.getByRole('button', { name: 'Ember Test' }).click();
  await expect(page.getByRole('heading', { name: 'Ember Test' })).toBeVisible();
  const portrait = await page.evaluate(() => matchMedia(
    '(max-width: 1023px) and (orientation: portrait), (max-height: 599px) and (orientation: portrait)'
  ).matches);
  if (portrait) {
    await expect(page.getByRole('combobox', { name: 'Personal File section' })).toHaveValue('personal-dossier');
  } else {
    await expect(page.getByRole('navigation', { name: 'Personal File sections' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Personal Dossier' })).toHaveAttribute('aria-current', 'page');
  }

  const results = await runAxe(page);
  expect(results.violations).toEqual([]);
});

test('DP0361-A11Y Personal History is semantically named and has no Axe violations', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium' && testInfo.project.name !== 'Mobile Chromium', 'Representative Personal History Chromium accessibility scenario');
  if (testInfo.project.name.includes('Mobile')) {
    await page.setViewportSize({ width: 390, height: 844 });
  }
  await page.route('**/data/characters.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp035-r1-directory.json',
    contentType: 'application/json'
  }));
  await page.route('**/data/characters/mara-kestrel.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json',
    contentType: 'application/json'
  }));

  await page.goto('/');
  if (testInfo.project.name.includes('Mobile')) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await page.getByRole('button', { name: 'Mara Kestrel' }).click();

  await page.locator('[data-section-control]').first().waitFor({ state: 'attached' });
  const portrait = testInfo.project.name.includes('Mobile');
  if (portrait) {
    await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  } else {
    await page.getByRole('button', { name: 'Personal History' }).click();
  }

  await expect(page.getByRole('heading', { name: 'Biography' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Historical Records' })).toBeVisible();
  const results = await runAxe(page);
  expect(results.violations).toEqual([]);
});

test('DP0361-R1-A11Y Media Viewer is named, contained and keyboard operable', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium' && testInfo.project.name !== 'Mobile Chromium', 'Representative Media Viewer Chromium accessibility scenario');
  await page.route('**/data/characters.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp035-r1-directory.json',
    contentType: 'application/json'
  }));
  await page.route('**/data/characters/mara-kestrel.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json',
    contentType: 'application/json'
  }));

  await page.goto('/');
  if (testInfo.project.name.includes('Mobile')) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await page.getByRole('button', { name: 'Mara Kestrel' }).click();

  if (testInfo.project.name.includes('Mobile')) {
    await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  } else {
    await page.getByRole('button', { name: 'Personal History' }).click();
  }

  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await expect(page.getByRole('dialog', { name: 'Arrival in the Meridian Ward photograph' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close enlarged photograph' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('.datapad-media-viewer')).not.toBeVisible();

  const results = await runAxe(page);
  expect(results.violations).toEqual([]);
});

import { test, expect } from '@playwright/test';

test('REQ-DEPLOY-001 relative paths do not escape the repository subpath', async ({ page }) => {
  await page.goto('/');
  const refs = await page.evaluate(() => {
    const image = document.querySelector('.room__background');
    return {
      image: image?.getAttribute('src'),
      script: document.querySelector('script[type="module"]')?.getAttribute('src')
    };
  });
  expect(refs.image).toBe('./assets/backgrounds/vespor-room.webp');
  expect(refs.script).toBe('./js/main.js');

  const dataResponse = await page.request.get('/data/hotspots.json');
  expect(dataResponse.ok()).toBe(true);
});

test('VR-AC-020 REQ-DEPLOY-001 application works under the GitHub Pages project path', async ({ page }) => {
  const origin = 'http://127.0.0.1:4174';
  const projectPath = '/VesporsRoom/';
  const requestedPaths = new Set();
  const sameOriginResponses = [];
  const pageErrors = [];

  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.origin === origin) requestedPaths.add(url.pathname);
  });
  page.on('response', (response) => {
    if (new URL(response.url()).origin === origin) sameOriginResponses.push(response.status());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  const documentResponse = await page.goto(`${origin}${projectPath}`);
  expect(documentResponse?.ok()).toBe(true);
  await expect(page).toHaveTitle("Vespor's Room");
  await expect(page.locator('.room')).toHaveAttribute('data-initialized', 'true');
  await expect(page.locator('.room__background')).toBeVisible();
  await expect(page.locator('.room__hotspot:not([disabled])')).toHaveCount(6);

  for (const resource of [
    'css/main.css',
    'css/room.css',
    'css/scrapbook.css',
    'css/datapad.css',
    'js/main.js',
    'data/hotspots.json',
    'assets/backgrounds/vespor-room.webp'
  ]) {
    expect(requestedPaths).toContain(`${projectPath}${resource}`);
  }

  const navigation = page.locator('#mobile-navigation');
  const toggle = page.locator('.mobile-header__menu-toggle');
  await toggle.click();
  for (const destination of ['Computer', 'Scrapbook', 'Datapad', 'Kitsune Sculpture', 'Bed', 'City View']) {
    await expect(navigation.getByRole('button', { name: destination })).toBeVisible();
  }

  await navigation.getByRole('button', { name: 'Scrapbook' }).click();
  await expect(page.getByRole('dialog', { name: 'Scrapbook' })).toBeVisible();
  await expect.poll(() => page.locator('.scrapbook__image').evaluateAll((images) =>
    images.some((image) => image.complete && image.naturalWidth > 0)
  )).toBe(true);
  expect([...requestedPaths].some((path) => path.startsWith(`${projectPath}assets/scrapbook/`))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Scrapbook' })).not.toBeVisible();

  await toggle.click();
  await navigation.getByRole('button', { name: 'Datapad' }).click();
  await expect(page.getByRole('dialog', { name: 'Datapad' })).toBeVisible();
  await page.locator('.datapad__control').click();

  const charactersResponsePromise = page.waitForResponse((response) =>
    response.url() === `${origin}${projectPath}data/characters.json`
  );
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  const charactersResponse = await charactersResponsePromise;
  expect(charactersResponse.ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'PERSONAL ARCHIVES' })).toBeVisible();
  await expect(page.getByText('CHARACTER DIRECTORY', { exact: true })).toBeVisible();
  await expect(page.getByText('NO RECORDS FOUND')).toBeVisible();
  await expect(page.locator('.personal-archives__status--empty')).toHaveCount(1);
  expect(await charactersResponse.json()).toEqual({ schemaVersion: 1, characters: [] });

  expect([...requestedPaths].every((path) => path.startsWith(projectPath))).toBe(true);
  expect(sameOriginResponses.every((status) => status < 400)).toBe(true);
  expect(pageErrors).toEqual([]);
});

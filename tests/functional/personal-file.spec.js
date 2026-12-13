import { test, expect } from '@playwright/test';

const directoryFixture = 'tests/fixtures/personal-archives/dp034-directory.json';

async function routeFixture(page, requestPath, fixturePath) {
  await page.route(requestPath, (route) => route.fulfill({
    path: fixturePath,
    contentType: 'application/json'
  }));
}

async function openArchives(page) {
  await page.goto('/');
  const journeyLite = await page.evaluate(() => (
    window.innerWidth < 1024 || window.innerHeight < 600
  ));
  if (journeyLite) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await expect(page.getByText('CHARACTER DIRECTORY', { exact: true })).toBeVisible();
}

async function openSyntheticRecord(page, characterName = 'Ember Test') {
  await page.getByRole('button', { name: characterName }).click();
  await expect(page.getByRole('heading', { name: characterName })).toBeVisible();
}

async function installDeferredRecordResponse(page) {
  await page.addInitScript(() => {
    const nativeFetch = window.fetch.bind(window);
    window.__dp034PendingFile = null;
    window.fetch = (input, init = {}) => {
      const requestUrl = new URL(typeof input === 'string' ? input : input.url, window.location.href);
      if (requestUrl.pathname.endsWith('/data/characters/ember-test.json')) {
        return new Promise((resolve) => {
          window.__dp034PendingFile = {
            signal: init.signal,
            resolve: () => resolve({
              ok: true,
              json: async () => ({
                schemaVersion: 1,
                id: 'ember-test',
                displayName: 'Ember Test',
                artwork: {},
                identity: {
                  name: { status: 'available', value: 'Ember Test' },
                  pronouns: { status: 'missing' },
                  occupation: { status: 'unknown' },
                  profileSummary: { status: 'missing' }
                },
                sections: { 'personal-dossier': { enabled: true } },
                sectionContent: { 'personal-dossier': {} }
              })
            })
          };
        });
      }
      return nativeFetch(input, init);
    };
  });
}

async function beginDeferredRecordRequest(page) {
  await openArchives(page);
  await page.getByRole('button', { name: 'Ember Test' }).click();
  await page.waitForFunction(() => window.__dp034PendingFile !== null);
}

async function resolveDeferredRecordRequest(page) {
  await page.evaluate(async () => {
    window.__dp034PendingFile.resolve();
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  });
}

test('DP-034-101 published selection retrieves one record and supports section/back navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop Character Directory navigation scenario');
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await routeFixture(
    page,
    '**/data/characters/ember-test.json',
    'tests/fixtures/personal-archives/dp034-ember-test.json'
  );

  const fileRequests = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (/^\/data\/characters\/[^/]+\.json$/.test(url.pathname)) fileRequests.push(url.pathname);
  });

  await openArchives(page);
  await expect(page.getByRole('button', { name: 'Unpublished Fixture' })).toHaveCount(0);
  await openSyntheticRecord(page);
  await assertSectionOrder(page);

  await expect(page.locator('.personal-archives__section-button[aria-current="page"]'))
    .toHaveText('Personal Dossier');
  await expect(page.getByText(/Temporary DP-03\.4 navigation preview/)).toBeVisible();
  expect(fileRequests).toEqual(['/data/characters/ember-test.json']);

  await page.getByRole('button', { name: 'Personal History' }).click();
  await expect(page.getByRole('heading', { name: 'Personal History' })).toBeVisible();
  await expect(page.locator('.personal-archives__section-button[aria-current="page"]'))
    .toHaveText('Personal History');
  await expect(page.getByText('INCOMPLETE INFORMATION')).toBeVisible();

  await page.getByRole('button', { name: 'Back to Character Directory' }).click();
  await expect(page.getByRole('button', { name: 'Ember Test' })).toBeFocused();
  expect(fileRequests).toEqual(['/data/characters/ember-test.json']);
});

async function assertSectionOrder(page) {
  const labels = await page.locator('.personal-archives__section-button').allTextContents();
  expect(labels).toEqual([
    'Personal Dossier',
    'Personal History',
    'Competencies',
    'Augmentations',
    'Equipment',
    'Connections',
    'Personal Notes',
    'Photographs'
  ]);
}

test('DP-034-013 through DP-034-018 responsive selector preserves section, focus and fetched record', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes('Mobile') && testInfo.project.name !== 'Desktop Chromium', 'Responsive Personal File scenario');
  await page.setViewportSize({ width: 390, height: 844 });
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await routeFixture(
    page,
    '**/data/characters/ember-test.json',
    'tests/fixtures/personal-archives/dp034-ember-test.json'
  );

  const fileRequests = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.pathname === '/data/characters/ember-test.json') fileRequests.push(url.pathname);
  });

  await openArchives(page);
  await openSyntheticRecord(page);
  await assertSectionOrder(page);

  const selector = page.getByRole('combobox', { name: 'Personal File section' });
  await expect(selector).toBeVisible();
  await expect(selector).toHaveValue('personal-dossier');
  const options = await selector.locator('option').evaluateAll((items) => items.map((item) => item.value));
  expect(options).toEqual([
    'personal-dossier',
    'personal-history',
    'competencies',
    'augmentations',
    'equipment',
    'connections',
    'personal-notes',
    'photographs'
  ]);

  await selector.selectOption('equipment');
  await expect(page.getByRole('heading', { name: 'Equipment' })).toBeVisible();
  await expect(selector).toBeFocused();
  const portraitTarget = await selector.boundingBox();
  expect(portraitTarget).not.toBeNull();
  expect(portraitTarget.height).toBeGreaterThanOrEqual(44);

  await page.setViewportSize({ width: 844, height: 390 });
  const equipmentButton = page.locator('.personal-archives__section-button[data-section-id="equipment"]');
  await expect(equipmentButton).toBeVisible();
  await expect(equipmentButton).toBeFocused();
  await expect(equipmentButton).toHaveAttribute('aria-current', 'page');
  expect(await page.getByRole('heading', { name: 'Ember Test' }).isVisible()).toBe(true);

  const landscapeTarget = await equipmentButton.boundingBox();
  expect(landscapeTarget.height).toBeGreaterThanOrEqual(44);
  const noHorizontalOverflow = await page.locator('.personal-archives__content').evaluate((content) => (
    content.scrollWidth <= content.clientWidth
  ));
  expect(noHorizontalOverflow).toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(selector).toBeFocused();
  await expect(selector).toHaveValue('equipment');
  expect(fileRequests).toEqual(['/data/characters/ember-test.json']);

  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await expect.poll(() => page.evaluate(() => {
    const header = document.querySelector('.personal-archives__header');
    const status = document.querySelector('.datapad-system-status');
    const separator = parseFloat(getComputedStyle(document.documentElement)
      .getPropertyValue('--datapad-portrait-status-separator-gap')) || 0;
    return Math.abs(parseFloat(getComputedStyle(header).paddingBottom) -
      status.getBoundingClientRect().height - separator) < 1;
  })).toBe(true);
  const scaledLayout = await page.evaluate(() => ({
    documentFits: document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    appFits: document.querySelector('.personal-archives__content').scrollWidth <=
      document.querySelector('.personal-archives__content').clientWidth,
    contentScrollable: document.querySelector('.personal-archives__content').scrollHeight >
      document.querySelector('.personal-archives__content').clientHeight,
    statusBelowHeaderText: document.querySelector('.datapad-system-status').getBoundingClientRect().top >=
      document.querySelector('.personal-archives__location').getBoundingClientRect().bottom,
    statusInsideHeader: document.querySelector('.datapad-system-status').getBoundingClientRect().bottom <=
      document.querySelector('.personal-archives__content').getBoundingClientRect().top
  }));
  expect(scaledLayout.documentFits).toBe(true);
  expect(scaledLayout.appFits).toBe(true);
  expect(scaledLayout.contentScrollable).toBe(true);
  expect(scaledLayout.statusBelowHeaderText).toBe(true);
  expect(scaledLayout.statusInsideHeader).toBe(true);
  await selector.scrollIntoViewIfNeeded();
  await expect(selector).toBeInViewport();
  await expect(page.getByRole('heading', { name: 'Equipment' })).toBeVisible();
});

test('DP-034-020 through DP-034-022 Back restores a scrolled directory and switches records cleanly', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop directory scroll and switching scenario');
  const directory = {
    schemaVersion: 1,
    characters: Array.from({ length: 14 }, (_, index) => ({
      id: index === 0 ? 'archive-alpha' : `archive-${index + 1}`,
      displayName: index === 0 ? 'A Very Long Synthetic Character Ω' : `Archive ${index + 1}`,
      personalFile: `data/characters/${index === 0 ? 'archive-alpha' : `archive-${index + 1}`}.json`,
      published: true,
      displayOrder: index + 1
    }))
  };
  await page.route('**/data/characters.json', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(directory)
  }));
  await page.route('**/data/characters/*.json', (route) => {
    const id = new URL(route.request().url()).pathname.split('/').pop().replace(/\.json$/, '');
    const entry = directory.characters.find((character) => character.id === id);
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        schemaVersion: 1,
        id,
        displayName: entry.displayName,
        artwork: {},
        identity: {
          name: { status: 'available', value: entry.displayName },
          pronouns: { status: 'missing' },
          occupation: { status: 'unknown' },
          profileSummary: { status: 'missing' }
        },
        sections: { 'personal-dossier': { enabled: true } },
        sectionContent: { 'personal-dossier': {} }
      })
    });
  });

  await openArchives(page);
  const content = page.locator('.personal-archives__content');
  const lastRow = page.getByRole('button', { name: 'Archive 14' });
  await lastRow.focus();
  await content.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  const scrollBefore = await content.evaluate((element) => element.scrollTop);
  expect(scrollBefore).toBeGreaterThan(0);

  await lastRow.press('Enter');
  await expect(page.getByRole('heading', { name: 'Archive 14' })).toBeVisible();
  await page.getByRole('button', { name: 'Back to Character Directory' }).press('Enter');
  await expect(lastRow).toBeFocused();
  await expect.poll(() => content.evaluate((element) => element.scrollTop)).toBe(scrollBefore);

  const firstRow = page.getByRole('button', { name: 'A Very Long Synthetic Character Ω' });
  await firstRow.focus();
  await firstRow.press('Space');
  await expect(page.getByRole('heading', { name: 'A Very Long Synthetic Character Ω' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Archive 14' })).toHaveCount(0);
});

test('DP-034-016 section navigation and content scroll independently', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop/landscape independent scrolling scenario');
  await page.setViewportSize({ width: 844, height: 390 });
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await routeFixture(
    page,
    '**/data/characters/ember-test.json',
    'tests/fixtures/personal-archives/dp034-ember-test.json'
  );

  await openArchives(page);
  await page.getByRole('button', { name: 'Ember Test' }).click();
  await expect(page.getByRole('heading', { name: 'Ember Test' })).toBeVisible();
  const sectionContent = page.locator('.personal-archives__section-content');
  const sectionNavigation = page.getByRole('navigation', { name: 'Personal File sections' });
  const viewportState = await sectionNavigation.evaluate((navigation) => ({
    scrollable: navigation.scrollHeight > navigation.clientHeight,
    contentWidth: navigation.scrollWidth,
    clientWidth: navigation.clientWidth
  }));
  expect(viewportState.scrollable).toBe(true);
  expect(viewportState.contentWidth).toBeLessThanOrEqual(viewportState.clientWidth);

  await sectionContent.evaluate((content) => {
    for (let index = 0; index < 24; index += 1) {
      const sample = document.createElement('p');
      sample.textContent = `Temporary DP-03.4 layout sample ${index + 1}; no character data.`;
      content.append(sample);
    }
    content.scrollTop = content.scrollHeight;
  });
  const contentScroll = await sectionContent.evaluate((content) => content.scrollTop);
  expect(contentScroll).toBeGreaterThan(0);
  expect(await sectionNavigation.evaluate((navigation) => navigation.scrollTop)).toBe(0);

  await sectionNavigation.evaluate((navigation) => { navigation.scrollTop = navigation.scrollHeight; });
  const navigationScroll = await sectionNavigation.evaluate((navigation) => navigation.scrollTop);
  expect(navigationScroll).toBeGreaterThan(0);
  expect(await sectionContent.evaluate((content) => content.scrollTop)).toBe(contentScroll);
});

test('DP-034-029 missing records show recoverable errors distinct from directory empty', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop Personal File error scenario');
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await page.route('**/data/characters/ember-test.json', (route) => route.fulfill({
    status: 404,
    contentType: 'application/json',
    body: JSON.stringify({ error: 'Synthetic record unavailable' })
  }));

  await openArchives(page);
  await page.getByRole('button', { name: 'Ember Test' }).click();
  await expect(page.getByRole('heading', { name: 'PERSONAL FILE UNAVAILABLE' })).toBeVisible();
  await expect(page.locator('.datapad-system-status')).toHaveText('DATA ERROR');
  await expect(page.getByRole('button', { name: 'Back to Character Directory' })).toBeVisible();
  await expect(page.getByText('NO RECORDS FOUND')).toHaveCount(0);

  await page.getByRole('button', { name: 'Back to Character Directory' }).click();
  await expect(page.getByRole('button', { name: 'Ember Test' })).toBeFocused();
});

test('DP-034-023 and DP-034-024 Home and viewer dismissal cancel pending Personal File retrieval', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop Personal File lifecycle scenario');
  await installDeferredRecordResponse(page);
  await routeFixture(page, '**/data/characters.json', directoryFixture);

  await beginDeferredRecordRequest(page);
  await page.locator('.datapad__control').click();
  await expect(page.getByRole('button', { name: 'Personal Archives' })).toBeVisible();
  expect(await page.evaluate(() => window.__dp034PendingFile.signal.aborted)).toBe(true);
  await resolveDeferredRecordRequest(page);
  await expect(page.getByRole('button', { name: 'Personal Archives' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Ember Test' })).toHaveCount(0);

  await beginDeferredRecordRequest(page);
  await page.locator('[data-viewer-close]').click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  expect(await page.evaluate(() => window.__dp034PendingFile.signal.aborted)).toBe(true);
  await resolveDeferredRecordRequest(page);

  await page.locator('[data-hotspot-id="datapad"]').click();
  await expect(page.getByRole('dialog', { name: 'Datapad' })).toBeVisible();
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await expect(page.getByRole('button', { name: 'Ember Test' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Ember Test' })).toHaveCount(0);
});

test('DP-034-003 and DP-034-007 broken Identity Mark falls back and character switching clears prior state', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes('Mobile'), 'Desktop Personal File fallback scenario');
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await routeFixture(
    page,
    '**/data/characters/broken-mark.json',
    'tests/fixtures/personal-archives/dp034-broken-mark.json'
  );
  await routeFixture(
    page,
    '**/data/characters/archive-alpha.json',
    'tests/fixtures/personal-archives/dp034-archive-alpha.json'
  );
  await page.route('**/assets/datapad/characters/dp034-broken-mark/missing.webp', (route) => route.fulfill({
    status: 404,
    body: ''
  }));

  await openArchives(page);
  await page.getByRole('button', { name: 'Broken Mark Fixture' }).click();
  await expect(page.getByRole('heading', { name: 'Broken Mark Fixture' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Broken Mark Fixture Identity Mark fallback' })).toBeVisible();
  await expect(page.getByText('WITHHELD', { exact: true })).toBeVisible();
  await expect(page.getByText(/Synthetic.*secret/i)).toHaveCount(0);
  await expect(page.locator('.personal-archives__section-button')).toHaveCount(3);

  await page.getByRole('button', { name: 'Back to Character Directory' }).click();
  await page.getByRole('button', { name: 'A Very Long Synthetic Character Ω' }).click();
  await expect(page.getByRole('heading', { name: 'A Very Long Synthetic Character Ω' })).toBeVisible();
  await expect(page.locator('.personal-archives__section-button')).toHaveCount(1);
  await expect(page.getByText('WITHHELD', { exact: true })).toHaveCount(0);
  await expect(page.getByText('UNKNOWN', { exact: true })).toBeVisible();
});

test('DP-034-033 touch selection opens the selected Personal File', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes('Mobile'), 'Physical touch interaction scenario');
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await routeFixture(
    page,
    '**/data/characters/ember-test.json',
    'tests/fixtures/personal-archives/dp034-ember-test.json'
  );

  await openArchives(page);
  await page.getByRole('button', { name: 'Ember Test' }).tap();
  await expect(page.getByRole('heading', { name: 'Ember Test' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Personal Dossier' })).toBeVisible();
});

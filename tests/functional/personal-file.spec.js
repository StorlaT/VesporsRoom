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

async function expectStructuredLists(page) {
  const collectionLists = page.locator('.personal-dossier__collection-list');
  await expect(collectionLists).toHaveCount(2);
  await expect(collectionLists.nth(0).locator('li')).toHaveCount(3);
  await expect(collectionLists.nth(1).locator('li')).toHaveCount(3);
  await expect(collectionLists.nth(0)).toHaveAttribute('role', 'list');
  await expect(collectionLists.nth(1)).toHaveAttribute('role', 'list');
  await expect(page.getByRole('listitem')).toHaveCount(6);

  const styles = await page.evaluate(() => {
    const list = document.querySelector('.personal-dossier__collection-list');
    const item = list.querySelector('li');
    const nextItem = item.nextElementSibling;
    const marker = getComputedStyle(item, '::before');
    const itemStyle = getComputedStyle(item);
    const fieldStyle = getComputedStyle(item.closest('.personal-dossier__field-value'));
    return {
      listTag: list.tagName,
      itemTag: item.tagName,
      markerColor: marker.backgroundColor,
      markerWidth: marker.width,
      markerHeight: marker.height,
      markerPosition: marker.position,
      markerLeft: marker.left,
      markerBorderRadius: marker.borderRadius,
      itemIndent: itemStyle.paddingInlineStart,
      itemOverflowWrap: itemStyle.overflowWrap,
      itemSpacing: parseFloat(getComputedStyle(nextItem).marginTop),
      itemFontSize: itemStyle.fontSize,
      fieldFontSize: fieldStyle.fontSize,
      itemLineHeight: itemStyle.lineHeight,
      fieldLineHeight: fieldStyle.lineHeight,
      itemFontFamily: itemStyle.fontFamily,
      fieldFontFamily: fieldStyle.fontFamily,
      listClass: list.className
    };
  });
  expect(styles.listTag).toBe('UL');
  expect(styles.itemTag).toBe('LI');
  expect(styles.markerColor).toBe('rgb(79, 145, 161)');
  expect(styles.markerWidth).toBe('4px');
  expect(styles.markerHeight).toBe('4px');
  expect(styles.markerPosition).toBe('absolute');
  expect(styles.markerLeft).toBe('0px');
  expect(styles.markerBorderRadius).toBe('0px');
  expect(styles.itemIndent).toBe('12px');
  expect(styles.itemOverflowWrap).toBe('anywhere');
  expect(styles.itemSpacing).toBeCloseTo(2.88, 1);
  expect(styles.itemFontSize).toBe(styles.fieldFontSize);
  expect(styles.itemLineHeight).toBe(styles.fieldLineHeight);
  expect(styles.itemFontFamily).toBe(styles.fieldFontFamily);
  expect(styles.listClass.split(' ')).toContain('datapad-structured-list');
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
                profileSummary: { status: 'missing' },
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
  await expect(page.getByText(/Ember, The Quiet Signal/)).toBeVisible();
  await expect(page.getByText(/April 2096 — DATA INCOMPLETE/)).toBeVisible();
  await expect(page.getByText('180 cm', { exact: true })).toBeVisible();
  await expect(page.getByText('WITHHELD', { exact: true }).first()).toBeVisible();
  expect(fileRequests).toEqual(['/data/characters/ember-test.json']);

  const selector = page.getByRole('combobox', { name: 'Personal File section' });
  if (await selector.isVisible()) {
    await selector.selectOption('personal-history');
  } else {
    await page.getByRole('button', { name: 'Personal History' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Personal History' })).toBeVisible();
  await expect(page.locator('.personal-archives__section-button[aria-current="page"]'))
    .toHaveText('Personal History');
  await expect(page.getByText('NO RECORDS FOUND')).toBeVisible();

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

test('DP0361-101 Personal History renders safe biography and authored historical records', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium' && testInfo.project.name !== 'Mobile Chromium', 'Personal History representative Chromium scenario');
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(
    page,
    '**/data/characters/mara-kestrel.json',
    'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json'
  );

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');
  await page.locator('[data-section-control]').first().waitFor({ state: 'attached' });
  if (testInfo.project.name.includes('Mobile')) {
    await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  } else {
    await page.getByRole('button', { name: 'Personal History' }).click();
  }

  await expect(page.getByRole('heading', { name: 'Biography' })).toBeVisible();
  await expect(page.locator('.personal-history__biography p')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Historical Records' })).toBeVisible();
  await expect(page.locator('.personal-history__event')).toHaveCount(5);

  const dates = await page.locator('.personal-history__event-date').allTextContents();
  expect(dates).toEqual([
    '17 March 2091',
    'August 2094',
    '2096',
    '3 November',
    'May'
  ]);
  await expect(page.locator('.personal-history__event-image').first()).toBeVisible();
  await expect(page.locator('.personal-history__event').first()).toContainText('Arrival in the Meridian Ward');
  await expect(page.locator('.personal-archives__section-content')).toBeVisible();
});

test('DP0361-R1-101 Media Viewer opens, closes with Escape and restores content focus', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Media viewer desktop lifecycle scenario');
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(page, '**/data/characters/mara-kestrel.json', 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json');

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');
  await page.getByRole('button', { name: 'Personal History' }).click();

  const thumbnail = page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' });
  await expect(thumbnail).toBeVisible();
  const box = await thumbnail.boundingBox();
  expect(box.width).toBeLessThanOrEqual(160);
  expect(box.height).toBeLessThanOrEqual(120);
  await expect(page.locator('.personal-history__event-thumbnail-indicator').first()).toBeVisible();

  const content = page.locator('.personal-archives__section-content');
  await content.evaluate((element) => { element.scrollTop = 120; });
  const beforeScroll = await content.evaluate((element) => element.scrollTop);
  await thumbnail.evaluate((button) => button.click());

  const viewer = page.getByRole('dialog', { name: 'Arrival in the Meridian Ward photograph' });
  await expect(viewer).toBeVisible();
  await expect(page.locator('.personal-archives__section-content')).toBeHidden();
  const close = page.getByRole('button', { name: 'Close enlarged photograph' });
  await expect(close).toBeVisible();
  const closeBox = await close.boundingBox();
  expect(closeBox.width).toBeGreaterThanOrEqual(44);
  expect(closeBox.height).toBeGreaterThanOrEqual(44);

  await page.keyboard.press('Escape');
  await expect(viewer).not.toBeVisible();
  await expect(thumbnail).toBeFocused();
  await expect(content).toBeVisible();
  expect(await content.evaluate((element) => element.scrollTop)).toBe(beforeScroll);
});

test('DP0361-R1-102 Media Viewer close control and hardware Home lifecycle', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Media viewer Home lifecycle scenario');
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(page, '**/data/characters/mara-kestrel.json', 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json');

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');
  await page.getByRole('button', { name: 'Personal History' }).click();
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await expect(page.getByRole('dialog', { name: 'Arrival in the Meridian Ward photograph' })).toBeVisible();

  await page.getByRole('button', { name: 'Close enlarged photograph' }).click();
  await expect(page.locator('.datapad-media-viewer')).not.toBeVisible();

  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.getByRole('button', { name: 'Return datapad to home' }).click();
  await expect(page.locator('.datapad-media-viewer')).not.toBeVisible();
  await expect(page.getByText('APPLICATION OVERVIEW')).toBeVisible();
});

test('DP0361-R1-103 Mobile portrait thumbnail and viewer containment', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Mobile media viewer scenario');
  await page.setViewportSize({ width: 390, height: 844 });
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(page, '**/data/characters/mara-kestrel.json', 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json');

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');
  await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');

  const thumbnail = page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' });
  const box = await thumbnail.boundingBox();
  expect(box.width).toBeLessThanOrEqual(120);
  expect(box.height).toBeLessThanOrEqual(100);

  await thumbnail.click();
  const viewer = page.locator('.datapad-media-viewer');
  await expect(viewer).toBeVisible();
  const viewerBox = await viewer.boundingBox();
  expect(viewerBox.width).toBeGreaterThan(0);
  expect(viewerBox.height).toBeGreaterThan(0);
  await expect(page.getByRole('button', { name: 'Close enlarged photograph' })).toBeVisible();
});

test('DP0361-102 Personal History remains contained in portrait and landscape', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes('Mobile'), 'Personal History responsive scenario');
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(
    page,
    '**/data/characters/mara-kestrel.json',
    'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json'
  );

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');
  await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  await expect(page.locator('.personal-history')).toBeVisible();

  for (const viewport of [
    { width: 390, height: 844 },
    { width: 844, height: 390 },
    { width: 390, height: 844 }
  ]) {
    await page.setViewportSize(viewport);
    await expect(page.locator('.personal-history')).toBeVisible();
    expect(await page.locator('.personal-archives__content').evaluate((content) => (
      content.scrollWidth <= content.clientWidth
    ))).toBe(true);
  }

  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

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
        profileSummary: { status: 'missing' },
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
  await expect(page.getByText('WITHHELD', { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/Synthetic.*secret/i)).toHaveCount(0);
  await expect(page.locator('.personal-archives__section-button')).toHaveCount(3);

  await page.getByRole('button', { name: 'Back to Character Directory' }).click();
  await page.getByRole('button', { name: 'A Very Long Synthetic Character Ω' }).click();
  await expect(page.getByRole('heading', { name: 'A Very Long Synthetic Character Ω' })).toBeVisible();
  await expect(page.locator('.personal-archives__section-button')).toHaveCount(1);
  await expect(page.getByText('WITHHELD', { exact: true })).toHaveCount(0);
  await expect(page.getByText('UNKNOWN', { exact: true }).first()).toBeVisible();
});

test('DP-035-101 dossier renders complete and alternate records responsively', async ({ page }, testInfo) => {
  test.skip(!['Desktop Chromium', 'Mobile Chromium', 'Desktop WebKit', 'Mobile WebKit'].includes(testInfo.project.name), 'Representative dossier viewport scenario');
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await routeFixture(page, '**/data/characters/ember-test.json', 'tests/fixtures/personal-archives/dp034-ember-test.json');
  await routeFixture(page, '**/data/characters/archive-alpha.json', 'tests/fixtures/personal-archives/dp034-archive-alpha.json');

  await openArchives(page);
  await openSyntheticRecord(page);
  await expect(page.getByRole('img', { name: 'Ember Test portrait unavailable' })).toBeVisible();
  await expect(page.getByText(/Ember, The Quiet Signal/)).toBeVisible();
  await expect(page.getByText(/April 2096 — DATA INCOMPLETE/)).toBeVisible();
  await expect(page.getByText('180 cm', { exact: true })).toBeVisible();
  await expect(page.getByText('Synthetic fixture only.', { exact: true })).toBeVisible();
  await expect(page.getByText('DATA INCOMPLETE', { exact: true })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  const portrait = await page.locator('.personal-dossier__portrait').boundingBox();
  const fields = await page.locator('.personal-dossier__fields').boundingBox();
  expect(portrait).not.toBeNull();
  expect(fields).not.toBeNull();
  expect(fields.y).toBeGreaterThan(portrait.y);
  expect(await page.locator('.personal-archives__content').evaluate((element) => (
    element.scrollWidth <= element.clientWidth
  ))).toBe(true);

  await page.getByRole('button', { name: 'Back to Character Directory' }).click();
  await openSyntheticRecord(page, 'A Very Long Synthetic Character Ω');
  await expect(page.getByText('November 8 2085', { exact: true })).toBeVisible();
  await expect(page.getByText('NOT APPLICABLE', { exact: true })).toBeVisible();
});

test('DP-035-102 broken portrait falls back without horizontal overflow', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Representative portrait fallback scenario');
  await routeFixture(page, '**/data/characters.json', directoryFixture);
  await routeFixture(page, '**/data/characters/ember-test.json', 'tests/fixtures/personal-archives/dp034-ember-test.json');
  await page.route('**/assets/datapad/characters/ember-test/portrait.webp', (route) => route.fulfill({
    status: 404,
    body: ''
  }));

  await openArchives(page);
  await openSyntheticRecord(page);
  await page.evaluate(() => {
    const record = document.querySelector('[data-character-id]');
    const portrait = record?.querySelector('.personal-dossier__portrait');
    if (portrait) portrait.dataset.brokenPortraitTest = 'ready';
  });
  await expect(page.getByRole('img', { name: 'Ember Test portrait unavailable' })).toBeVisible();
  expect(await page.locator('.personal-archives__section-content').evaluate((element) => (
    element.scrollWidth <= element.clientWidth
  ))).toBe(true);
});

test('DP035-R1-002 shared Datapad scrollbar tokens and scroll regions remain reusable', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Deterministic native CSS token scenario');
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(page, '**/data/characters/mara-kestrel.json', 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json');

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');

  const scrollStyles = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const content = getComputedStyle(document.querySelector('.personal-archives__section-content'));
    return {
      track: root.getPropertyValue('--datapad-scrollbar-track').trim(),
      thumb: root.getPropertyValue('--datapad-scrollbar-thumb').trim(),
      width: root.getPropertyValue('--datapad-scrollbar-width').trim(),
      overflowX: content.overflowX,
      overflowY: content.overflowY,
      keyboardFocusable: document.querySelector('.personal-archives__section-content').tabIndex === 0
    };
  });
  expect(scrollStyles.track).toBe('#02070d');
  expect(scrollStyles.thumb).toBe('#4f91a1');
  expect(scrollStyles.width).toBe('0.5rem');
  expect(scrollStyles.overflowX).not.toBe('hidden');
  expect(scrollStyles.overflowY).toBe('auto');
  expect(scrollStyles.keyboardFocusable).toBe(true);

  await page.locator('.personal-archives__section-content').evaluate((element) => {
    for (let index = 0; index < 20; index += 1) {
      const line = document.createElement('p');
      line.textContent = `DP035-R1 scrollbar review line ${index + 1}`;
      element.append(line);
    }
  });
  await page.locator('.personal-archives__section-content').press('PageDown');
  await expect(page.locator('.personal-archives__section-content')).toBeFocused();
});

test('DP035-R2-002 dossier typography, portrait size and collection lists remain contained', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Deterministic desktop dossier refinement scenario');
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(page, '**/data/characters/mara-kestrel.json', 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json');

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');

  const styles = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const portrait = getComputedStyle(document.querySelector('.personal-dossier__portrait'));
    const label = getComputedStyle(document.querySelector('.personal-dossier__field-label'));
    const value = getComputedStyle(document.querySelector('.personal-dossier__field-value'));
    const summaryTitle = getComputedStyle(document.querySelector('.personal-dossier__summary h5'));
    const summaryBody = getComputedStyle(document.querySelector('.personal-dossier__summary p'));
    return {
      labelSize: label.fontSize,
      valueSize: value.fontSize,
      summaryTitleSize: summaryTitle.fontSize,
      summaryBodySize: summaryBody.fontSize,
      labelLineHeight: label.lineHeight,
      valueLineHeight: value.lineHeight,
      portraitWidth: portrait.width,
      portraitTarget: root.getPropertyValue('--dossier-field-label-size').trim()
    };
  });
  expect(parseFloat(styles.labelSize)).toBeCloseTo(12, 1);
  expect(parseFloat(styles.valueSize)).toBeCloseTo(14, 1);
  expect(parseFloat(styles.summaryTitleSize)).toBeCloseTo(12, 1);
  expect(parseFloat(styles.summaryBodySize)).toBeCloseTo(14, 1);
  expect(parseFloat(styles.portraitWidth)).toBeGreaterThanOrEqual(191);
  expect(parseFloat(styles.portraitWidth)).toBeLessThanOrEqual(192);

  await expectStructuredLists(page);

  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const containment = await page.locator('.personal-archives__section-content').evaluate((element) => {
    const offenders = Array.from(element.querySelectorAll('*'))
      .filter((candidate) => candidate.getBoundingClientRect().right > element.getBoundingClientRect().right + 1)
      .map((candidate) => ({
        className: candidate.className,
        width: candidate.getBoundingClientRect().width,
        right: candidate.getBoundingClientRect().right
      }))
      .slice(0, 8);
    return {
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
      offenders
    };
  });
  expect(containment.offenders, JSON.stringify(containment)).toHaveLength(0);
});

test('DP035-R2.1 structured-list presentation remains accessible on mobile portrait', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Mobile portrait structured-list scenario');
  await routeFixture(page, '**/data/characters.json', 'tests/fixtures/personal-archives/dp035-r1-directory.json');
  await routeFixture(page, '**/data/characters/mara-kestrel.json', 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json');

  await openArchives(page);
  await openSyntheticRecord(page, 'Mara Kestrel');
  await expectStructuredLists(page);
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

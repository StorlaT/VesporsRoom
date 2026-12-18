import { test } from '@playwright/test';

const output = process.env.VISUAL_CANDIDATE_OUTPUT;

if (!output) {
  throw new Error('Visual candidate output must be set by the explicit visual:capture command');
}

for (const [name, width, height] of [
  ['standard-desktop', 1920, 1080],
  ['ultrawide-desktop', 3440, 1440],
  ['mobile-portrait', 390, 844],
  ['mobile-landscape', 844, 390]
]) {
  test(`visual candidate: ${name}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'Desktop Chromium' && !(name.startsWith('mobile') && testInfo.project.name === 'Mobile Chromium'), 'Candidate generated once per representative Chromium project');
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.locator('.room__background').waitFor({ state: 'visible' });
    await page.screenshot({ path: `${output}/${name}.png`, fullPage: true });
  });
}

test('visual candidate: expanded desktop navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  await page.locator('.mobile-header__menu-toggle').click();
  await page.screenshot({ path: `${output}/expanded-desktop-navigation.png`, fullPage: true });
});

test('visual candidate: expanded mobile navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.mobile-header__menu-toggle').click();
  await page.screenshot({ path: `${output}/expanded-mobile-navigation.png`, fullPage: true });
});

test('visual candidate: open object viewer', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="scrapbook"]').click();
  await page.getByRole('dialog').waitFor({ state: 'visible' });
  await page.screenshot({ path: `${output}/open-object-viewer.png`, fullPage: true });
});

test('visual candidate: desktop debug mode', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/?debug=true');
  await page.screenshot({ path: `${output}/desktop-debug-mode.png`, fullPage: true });
});

test('visual candidate: standard desktop opening spread', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="scrapbook"]').click();
  await page.locator('.scrapbook').waitFor({ state: 'visible' });
  await page.screenshot({ path: `${output}/scrapbook-opening-desktop.png`, fullPage: true });
});

test('visual candidate: standard desktop memory spread', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="scrapbook"]').click();
  await page.locator('.scrapbook').waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Next scrapbook spread or page' }).click();
  await page.screenshot({ path: `${output}/scrapbook-memory-desktop.png`, fullPage: true });
});

test('visual candidate: mobile portrait title page', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.mobile-header__menu-toggle').click();
  await page.locator('#mobile-navigation').getByRole('button', { name: 'Scrapbook' }).click();
  await page.locator('.scrapbook').waitFor({ state: 'visible' });
  await page.screenshot({ path: `${output}/scrapbook-title-mobile-portrait.png`, fullPage: true });
});

test('visual candidate: physical desktop opening spread', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="scrapbook"]').click();
  await page.locator('.scrapbook__book').waitFor({ state: 'visible' });
  await page.screenshot({ path: `${output}/phase42-opening-desktop.png`, fullPage: true });
});

test('visual candidate: physical desktop memory spread', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="scrapbook"]').click();
  await page.locator('.scrapbook__book').waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Turn to next scrapbook spread or page' }).click();
  await page.screenshot({ path: `${output}/phase42-memory-desktop.png`, fullPage: true });
});

test('visual candidate: physical mobile title page', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.mobile-header__menu-toggle').click();
  await page.locator('#mobile-navigation').getByRole('button', { name: 'Scrapbook' }).click();
  await page.locator('.scrapbook__book').waitFor({ state: 'visible' });
  await page.screenshot({ path: `${output}/phase42-title-mobile.png`, fullPage: true });
});

test('visual candidate: Phase 4.2.1 desktop enlarged photograph', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  await page.locator('[data-hotspot-id="scrapbook"]').click();
  await page.locator('.scrapbook__book').waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Turn to next scrapbook spread or page' }).click();
  await page.getByRole('button', { name: 'Enlarge photograph: A Rare Quiet Moment' }).click();
  await page.locator('.scrapbook-photo-viewer').waitFor({ state: 'visible' });
  await page.screenshot({ path: `${output}/phase421-desktop-enlarged-photo.png`, fullPage: true });
});

test('visual candidate: Phase 4.2.1 mobile memory photograph', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('.mobile-header__menu-toggle').click();
  await page.locator('#mobile-navigation').getByRole('button', { name: 'Scrapbook' }).click();
  await page.getByRole('button', { name: 'Turn to next scrapbook spread or page' }).click();
  await page.locator('.scrapbook__book').waitFor({ state: 'visible' });
  await page.screenshot({ path: `${output}/phase421-mobile-memory.png`, fullPage: true });
});

async function openDp035Candidate(page, viewport, characterName = 'Ember Test') {
  await page.setViewportSize(viewport);
  await page.route('**/data/characters.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp034-review-directory.json',
    contentType: 'application/json'
  }));
  await page.route('**/data/characters/*.json', (route) => {
    const id = new URL(route.request().url()).pathname.split('/').pop().replace(/\.json$/, '');
    const fixtures = {
      'ember-test': 'dp034-ember-test.json',
      'archive-alpha': 'dp034-archive-alpha.json',
      'broken-mark': 'dp034-broken-mark.json'
    };
    return route.fulfill({
      path: `tests/fixtures/personal-archives/${fixtures[id] || 'dp034-ember-test.json'}`,
      contentType: 'application/json'
    });
  });
  await page.route('**/assets/datapad/characters/ember-test/portrait.webp', (route) => route.fulfill({
    status: 404,
    body: ''
  }));
  await page.goto('/');
  const journeyLite = await page.evaluate(() => window.innerWidth < 1024 || window.innerHeight < 600);
  if (journeyLite) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await page.getByRole('button', { name: characterName }).click();
  await page.getByRole('heading', { name: 'Personal Dossier' }).waitFor({ state: 'visible' });
}

test('DP-035 visual candidate: complete desktop dossier', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035Candidate(page, { width: 1920, height: 1080 });
  await page.screenshot({ path: `${output}/dp035-vr-001-desktop-dossier.png`, fullPage: true });
});

test('DP-035 visual candidate: desktop portrait and fields', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-dossier__portrait').screenshot({ path: `${output}/dp035-vr-002-desktop-portrait-fields.png` });
});

test('DP-035 visual candidate: desktop profile summary', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035Candidate(page, { width: 1920, height: 1080 });
  await page.locator('.personal-dossier__summary').screenshot({ path: `${output}/dp035-vr-003-desktop-profile-summary.png` });
});

test('DP-035 visual candidate: mobile portrait dossier', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035Candidate(page, { width: 390, height: 844 });
  await page.screenshot({ path: `${output}/dp035-vr-004-mobile-portrait-dossier.png`, fullPage: true });
});

test('DP-035 visual candidate: mobile landscape dossier', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035Candidate(page, { width: 844, height: 390 });
  await page.screenshot({ path: `${output}/dp035-vr-005-mobile-landscape-dossier.png`, fullPage: true });
});

test('DP-035 visual candidate: long Unicode values', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035Candidate(page, { width: 1920, height: 1080 }, 'A Very Long Synthetic Character Ω');
  await page.screenshot({ path: `${output}/dp035-vr-006-long-unicode-values.png`, fullPage: true });
});

test('DP-035 visual candidate: data status presentation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035Candidate(page, { width: 1366, height: 768 });
  await page.screenshot({ path: `${output}/dp035-vr-007-data-status-presentation.png`, fullPage: true });
});

test('DP-035 visual candidate: missing and broken portrait fallback', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035Candidate(page, { width: 1366, height: 768 });
  await page.screenshot({ path: `${output}/dp035-vr-008-missing-broken-portrait.png`, fullPage: true });
});

test('DP-035 visual candidate: 200 percent text scaling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035Candidate(page, { width: 390, height: 844 });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.screenshot({ path: `${output}/dp035-vr-009-text-scale-200.png`, fullPage: true });
});

test('DP-035 visual candidate: alternate synthetic character', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035Candidate(page, { width: 390, height: 844 }, 'A Very Long Synthetic Character Ω');
  await page.screenshot({ path: `${output}/dp035-vr-010-alternate-character.png`, fullPage: true });
});

async function openDp035R1Candidate(page, viewport, characterName = 'Mara Kestrel') {
  await page.setViewportSize(viewport);
  await page.route('**/data/characters.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp035-r1-directory.json',
    contentType: 'application/json'
  }));
  await page.route('**/data/characters/*.json', (route) => {
    const id = new URL(route.request().url()).pathname.split('/').pop().replace(/\.json$/, '');
    const fixture = id === 'mara-kestrel'
      ? 'dp035-r1-mara-kestrel.json'
      : id === 'broken-mark'
        ? 'dp034-broken-mark.json'
        : id === 'archive-alpha'
          ? 'dp034-archive-alpha.json'
          : 'dp034-ember-test.json';
    return route.fulfill({
      path: `tests/fixtures/personal-archives/${fixture}`,
      contentType: 'application/json'
    });
  });
  await page.goto('/');
  const journeyLite = await page.evaluate(() => window.innerWidth < 1024 || window.innerHeight < 600);
  if (journeyLite) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await page.getByRole('button', { name: characterName }).click();
  await page.getByRole('heading', { name: 'Personal Dossier' }).waitFor({ state: 'visible' });
}

test('DP035-R1 visual candidate: complete desktop dossier', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1920, height: 1080 });
  await page.screenshot({ path: `${output}/dp035-r1-vr-001-desktop-dossier.png`, fullPage: true });
});

test('DP035-R1 visual candidate: desktop portrait and fields', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-dossier__primary').screenshot({ path: `${output}/dp035-r1-vr-002-desktop-portrait-fields.png` });
});

test('DP035-R1 visual candidate: realistic profile summary', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1920, height: 1080 });
  await page.locator('.personal-dossier__summary').screenshot({ path: `${output}/dp035-r1-vr-003-profile-summary.png` });
});

test('DP035-R1 visual candidate: mobile portrait dossier', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 390, height: 844 });
  await page.screenshot({ path: `${output}/dp035-r1-vr-004-mobile-portrait-dossier.png`, fullPage: true });
});

test('DP035-R1 visual candidate: mobile landscape dossier', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 844, height: 390 });
  await page.screenshot({ path: `${output}/dp035-r1-vr-005-mobile-landscape-dossier.png`, fullPage: true });
});

test('DP035-R1 visual candidate: long multiple values', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.screenshot({ path: `${output}/dp035-r1-vr-006-long-values.png`, fullPage: true });
});

test('DP035-R1 visual candidate: data status presentation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.screenshot({ path: `${output}/dp035-r1-vr-007-data-status.png`, fullPage: true });
});

test('DP035-R1 visual candidate: neutral portrait fallback', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 }, 'Broken Mark Fixture');
  await page.locator('.personal-dossier__portrait-fallback').screenshot({ path: `${output}/dp035-r1-vr-008-neutral-fallback.png` });
});

test('DP035-R1 visual candidate: Character Directory scrollbar', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.getByRole('button', { name: 'Back to Character Directory' }).click();
  await page.screenshot({ path: `${output}/dp035-r1-vr-009-directory-scrollbar.png`, fullPage: true });
});

test('DP035-R1 visual candidate: Personal File navigation scrollbar', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-archives__section-navigation').screenshot({ path: `${output}/dp035-r1-vr-010-navigation-scrollbar.png` });
});

test('DP035-R1 visual candidate: dossier content scrollbar', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-archives__section-content').evaluate((element) => {
    for (let index = 0; index < 12; index += 1) {
      const line = document.createElement('p');
      line.textContent = `DP035-R1 scrollbar review line ${index + 1}`;
      element.append(line);
    }
  });
  await page.locator('.personal-archives__section-content').screenshot({ path: `${output}/dp035-r1-vr-011-dossier-scrollbar.png` });
});

test('DP035-R1 visual candidate: 200 percent text scaling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 390, height: 844 });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.screenshot({ path: `${output}/dp035-r1-vr-012-text-scale-200.png`, fullPage: true });
});

test('DP035-R1 visual candidate: alternate synthetic character', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 390, height: 844 }, 'Ember Test');
  await page.screenshot({ path: `${output}/dp035-r1-vr-013-alternate-character.png`, fullPage: true });
});

test('DP035-R2 visual candidate: complete desktop dossier', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1920, height: 1080 });
  await page.screenshot({ path: `${output}/dp035-r2-vr-001-desktop-dossier.png`, fullPage: true });
});

test('DP035-R2 visual candidate: enlarged desktop portrait', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-dossier__portrait').screenshot({ path: `${output}/dp035-r2-vr-002-enlarged-portrait.png` });
});

test('DP035-R2 visual candidate: refined field typography', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-dossier__fields').screenshot({ path: `${output}/dp035-r2-vr-003-refined-field-typography.png` });
});

test('DP035-R2 visual candidate: specializations and affiliations', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-dossier__field-value').filter({ hasText: 'Dead-drop navigation' }).screenshot({
    path: `${output}/dp035-r2-vr-004-specializations-affiliations.png`
  });
});

test('DP035-R2.1 visual candidate: desktop structured-list markers', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-dossier__field').filter({ hasText: 'Specializations' }).screenshot({
    path: `${output}/dp035-r2.1-vr-001-desktop-specializations.png`
  });
  await page.locator('.personal-dossier__field').filter({ hasText: 'Affiliations' }).screenshot({
    path: `${output}/dp035-r2.1-vr-002-desktop-affiliations.png`
  });
});

test('DP035-R2.1 visual candidate: mobile portrait structured-list markers', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 390, height: 844 });
  await page.locator('.personal-dossier__field').filter({ hasText: 'Specializations' }).screenshot({
    path: `${output}/dp035-r2.1-vr-003-mobile-specializations.png`
  });
  await page.locator('.personal-dossier__field').filter({ hasText: 'Affiliations' }).screenshot({
    path: `${output}/dp035-r2.1-vr-004-mobile-affiliations.png`
  });
});

test('DP035-R2 visual candidate: profile summary', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1920, height: 1080 });
  await page.locator('.personal-dossier__summary').screenshot({ path: `${output}/dp035-r2-vr-005-profile-summary.png` });
});

test('DP035-R2 visual candidate: mobile portrait', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 390, height: 844 });
  await page.screenshot({ path: `${output}/dp035-r2-vr-006-mobile-portrait.png`, fullPage: true });
});

test('DP035-R2 visual candidate: mobile landscape', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 844, height: 390 });
  await page.screenshot({ path: `${output}/dp035-r2-vr-007-mobile-landscape.png`, fullPage: true });
});

test('DP035-R2 visual candidate: long Unicode values', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 }, 'A Very Long Synthetic Character Ω');
  await page.screenshot({ path: `${output}/dp035-r2-vr-008-long-unicode-values.png`, fullPage: true });
});

test('DP035-R2 visual candidate: data status presentation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.screenshot({ path: `${output}/dp035-r2-vr-009-data-status.png`, fullPage: true });
});

test('DP035-R2 visual candidate: portrait fallbacks', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 }, 'Broken Mark Fixture');
  await page.screenshot({ path: `${output}/dp035-r2-vr-010-portrait-fallbacks.png`, fullPage: true });
});

test('DP035-R2 visual candidate: desktop 200 percent text scaling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp035R1Candidate(page, { width: 1366, height: 768 });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.screenshot({ path: `${output}/dp035-r2-vr-011-desktop-text-200.png`, fullPage: true });
});

test('DP035-R2 visual candidate: mobile 200 percent text scaling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 390, height: 844 });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.screenshot({ path: `${output}/dp035-r2-vr-012-mobile-text-200.png`, fullPage: true });
});

test('DP035-R2 visual candidate: alternate synthetic character', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp035R1Candidate(page, { width: 390, height: 844 }, 'Ember Test');
  await page.screenshot({ path: `${output}/dp035-r2-vr-013-alternate-character.png`, fullPage: true });
});

async function openDp361Candidate(page, viewport) {
  await page.setViewportSize(viewport);
  await page.route('**/data/characters.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp035-r1-directory.json',
    contentType: 'application/json'
  }));
  await page.route('**/data/characters/mara-kestrel.json', (route) => route.fulfill({
    path: 'tests/fixtures/personal-archives/dp035-r1-mara-kestrel.json',
    contentType: 'application/json'
  }));
  await page.goto('/');
  const journeyLite = await page.evaluate(() => window.innerWidth < 1024 || window.innerHeight < 600);
  if (journeyLite) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await page.getByRole('button', { name: 'Mara Kestrel' }).click();
  await page.locator('[data-section-control]').first().waitFor({ state: 'attached' });
  if (viewport.width <= 1023 && viewport.height >= 600) {
    await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  } else {
    await page.getByRole('button', { name: 'Personal History' }).click();
  }
  await page.locator('.personal-history').waitFor({ state: 'visible' });
  await page.locator('.personal-archives__section-content').evaluate((element) => {
    element.scrollTop = 0;
  });
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    document.querySelector('.skip-link')?.blur();
  });
}

test('DP0361 visual candidate: desktop populated Personal History', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1920, height: 1080 });
  await page.screenshot({ path: `${output}/dp0361-vr-001-desktop-populated.png`, fullPage: true });
});

test('DP0361 visual candidate: mobile portrait populated Personal History', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 390, height: 844 });
  await page.screenshot({ path: `${output}/dp0361-vr-002-mobile-portrait.png`, fullPage: true });
});

test('DP0361 visual candidate: mobile landscape functional compatibility', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 844, height: 390 });
  await page.screenshot({ path: `${output}/dp0361-vr-003-mobile-landscape.png`, fullPage: true });
});

test('DP0361 visual candidate: multiple historical records', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__records').screenshot({ path: `${output}/dp0361-vr-004-multiple-records.png` });
});

test('DP0361 visual candidate: long narrative content', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__biography').screenshot({ path: `${output}/dp0361-vr-005-long-narrative.png` });
});

test('DP0361 visual candidate: partial and unknown dates', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__records').screenshot({ path: `${output}/dp0361-vr-006-partial-unknown-dates.png` });
});

test('DP0361 visual candidate: inline event photography', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__event-media').first().screenshot({ path: `${output}/dp0361-vr-007-inline-photography.png` });
});

test('DP0361 visual candidate: missing or broken media', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.route('**/assets/scrapbook/photos/meet-and-greet-original.webp', (route) => route.fulfill({ status: 404, body: '' }));
  await page.reload();
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__event-media-fallback').first().waitFor({ state: 'visible' });
  await page.locator('.personal-history__records').screenshot({ path: `${output}/dp0361-vr-008-broken-media.png` });
});

test('DP0361 visual candidate: incomplete information', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history').evaluate((element) => {
    const status = document.createElement('p');
    status.className = 'personal-history__status';
    status.textContent = 'DATA INCOMPLETE';
    element.append(status);
  });
  await page.locator('.personal-history').screenshot({ path: `${output}/dp0361-vr-009-incomplete-information.png` });
});

test('DP0361 visual candidate: 200 percent text scaling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 390, height: 844 });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.screenshot({ path: `${output}/dp0361-vr-010-text-scale-200.png`, fullPage: true });
});

test('DP0361-R1 visual candidate: desktop historical record thumbnails', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__event').first().scrollIntoViewIfNeeded();
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-001-desktop-thumbnails.png` });
});

test('DP0361-R1 visual candidate: desktop enlarged photograph', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.locator('.datapad-media-viewer').waitFor({ state: 'visible' });
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-002-desktop-enlarged.png` });
});

test('DP0361-R1 visual candidate: mobile portrait thumbnails', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 390, height: 844 });
  await page.locator('.personal-history__event').first().scrollIntoViewIfNeeded();
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-003-mobile-thumbnails.png` });
});

test('DP0361-R1 visual candidate: mobile portrait enlarged photograph', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 390, height: 844 });
  await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.locator('.datapad-media-viewer').waitFor({ state: 'visible' });
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-004-mobile-enlarged.png` });
});

test('DP0361-R1 visual candidate: mobile landscape enlarged photograph', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 844, height: 390 });
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.locator('.datapad-media-viewer').waitFor({ state: 'visible' });
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-005-mobile-landscape-enlarged.png` });
});

test('DP0361-R1 visual candidate: landscape photograph containment', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.locator('.datapad-media-viewer__image').waitFor({ state: 'visible' });
  await page.locator('.datapad-media-viewer').screenshot({ path: `${output}/dp0361-r1-vr-006-landscape-containment.png` });
});

test('DP0361-R1 visual candidate: portrait photograph containment', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 390, height: 844 });
  await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.locator('.datapad-media-viewer__image').waitFor({ state: 'visible' });
  await page.locator('.datapad-media-viewer').screenshot({ path: `${output}/dp0361-r1-vr-007-portrait-containment.png` });
});

test('DP0361-R1 visual candidate: broken media fallback', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.route('**/assets/scrapbook/photos/meet-and-greet-original.webp', (route) => route.fulfill({ status: 404, body: '' }));
  await page.reload();
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__event').first().scrollIntoViewIfNeeded();
  await page.locator('.personal-history__event-media-fallback').first().waitFor({ state: 'visible' });
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-008-broken-media.png` });
});

test('DP0361-R1 visual candidate: restored historical record after close', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Desktop Chromium', 'Candidate uses Desktop Chromium');
  await openDp361Candidate(page, { width: 1366, height: 768 });
  await page.locator('.personal-history__event').first().scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.getByRole('button', { name: 'Close enlarged photograph' }).click();
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-009-restored-record.png` });
});

test('DP0361-R1 visual candidate: 200 percent viewer scaling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'Mobile Chromium', 'Candidate uses Mobile Chromium');
  await openDp361Candidate(page, { width: 390, height: 844 });
  await page.getByRole('combobox', { name: 'Personal File section' }).selectOption('personal-history');
  await page.getByRole('button', { name: 'Enlarge photograph: Arrival in the Meridian Ward' }).click();
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.locator('.datapad').screenshot({ path: `${output}/dp0361-r1-vr-010-viewer-text-scale-200.png` });
});

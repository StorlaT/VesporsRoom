const path = require('path');
const fs = require('fs');
const { chromium } = require('@playwright/test');

const baseURL = process.env.DP034_REVIEW_URL || 'http://127.0.0.1:4175/';
const outputDirectory = path.resolve(__dirname, '..', 'visual-candidates', 'dp034-personal-file', 'candidates');
const recordNames = {
  ember: 'Ember Test',
  longName: 'A Very Long Synthetic Character Ω',
  brokenMark: 'Broken Mark Fixture',
  unavailable: 'Unavailable Fixture'
};

async function openPersonalFile(browser, viewport, characterName = recordNames.ember) {
  const page = await browser.newPage({ viewport });
  await page.goto(baseURL);
  if (viewport.width < 1024) {
    await page.locator('.mobile-header__menu-toggle').click();
    await page.locator('#mobile-navigation').getByRole('button', { name: 'Datapad' }).click();
  } else {
    await page.locator('[data-hotspot-id="datapad"]').click();
  }
  await page.locator('.datapad__control').click();
  await page.getByRole('button', { name: 'Personal Archives' }).click();
  await page.getByRole('button', { name: characterName }).click();
  return page;
}

async function capture(browser, filename, viewport, characterName = recordNames.ember, prepare = async () => {}) {
  const page = await openPersonalFile(browser, viewport, characterName);
  if (characterName === recordNames.unavailable) {
    await page.getByRole('heading', { name: 'PERSONAL FILE UNAVAILABLE' }).waitFor();
  } else {
    await page.getByRole('heading', { name: characterName }).waitFor();
  }
  await prepare(page);
  await page.screenshot({
    path: path.join(outputDirectory, filename),
    animations: 'disabled'
  });
  await page.close();
}

async function main() {
  fs.mkdirSync(outputDirectory, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    await capture(browser, 'desktop-personal-file.png', { width: 1280, height: 720 });
    await capture(browser, 'desktop-section-selection.png', { width: 1280, height: 720 }, recordNames.ember, async (page) => {
      await page.getByRole('button', { name: 'Personal History' }).click();
      await page.getByRole('heading', { name: 'Personal History' }).waitFor();
    });
    await capture(browser, 'desktop-independent-scroll.png', { width: 1280, height: 720 }, recordNames.ember, async (page) => {
      await page.locator('.personal-archives__section-content').evaluate((content) => {
        for (let index = 0; index < 18; index += 1) {
          const sample = document.createElement('p');
          sample.textContent = `Temporary DP-03.4 layout sample ${index + 1}; no character data.`;
          content.append(sample);
        }
        content.scrollTop = content.scrollHeight;
      });
      await page.locator('.personal-archives__section-navigation').evaluate((navigation) => {
        navigation.scrollTop = navigation.scrollHeight;
      });
    });
    await capture(browser, 'mobile-portrait-personal-file.png', { width: 390, height: 844 });
    await capture(browser, 'mobile-portrait-section-selector.png', { width: 390, height: 844 }, recordNames.ember, async (page) => {
      const selector = page.getByRole('combobox', { name: 'Personal File section' });
      await selector.selectOption('equipment');
      await page.getByRole('heading', { name: 'Equipment' }).waitFor();
    });
    await capture(browser, 'mobile-landscape-personal-file.png', { width: 844, height: 390 });
    await capture(browser, 'long-character-name.png', { width: 1280, height: 720 }, recordNames.longName);
    await capture(browser, 'missing-identity-mark.png', { width: 1280, height: 720 }, recordNames.brokenMark, async (page) => {
      await page.getByRole('img', { name: 'Broken Mark Fixture Identity Mark fallback' }).waitFor();
    });
    await capture(browser, 'retrieval-error.png', { width: 1280, height: 720 }, recordNames.unavailable);
    await capture(browser, 'text-scale-200.png', { width: 390, height: 844 }, recordNames.ember, async (page) => {
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    });
    await capture(browser, 'text-scale-200-section.png', { width: 390, height: 844 }, recordNames.ember, async (page) => {
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await page.waitForFunction(() => {
        const header = document.querySelector('.personal-archives__header');
        const status = document.querySelector('.datapad-system-status');
        const separator = parseFloat(getComputedStyle(document.documentElement)
          .getPropertyValue('--datapad-portrait-status-separator-gap')) || 0;
        return Math.abs(parseFloat(getComputedStyle(header).paddingBottom) -
          status.getBoundingClientRect().height - separator) < 1;
      });
      await page.getByRole('combobox', { name: 'Personal File section' }).scrollIntoViewIfNeeded();
      await page.getByRole('heading', { name: 'Personal Dossier' }).scrollIntoViewIfNeeded();
    });
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error('DP-03.4 visual candidate capture failed:', error);
  process.exitCode = 1;
});

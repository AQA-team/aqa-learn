import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/main.page.js';
import { qase } from 'playwright-qase-reporter';

test.describe('Food menu images UI tests', { tag: ['@ui', '@images'] }, () => {
  test('Food menu images load properly without HTTP errors', async ({
    page,
  }) => {
    qase.id(20);
    const mainPage = new MainPage(page);
    const imageResponses = new Map();

    page.on('response', (response) => {
      if (response.request().resourceType() === 'image') {
        imageResponses.set(response.url(), response.status());
      }
    });

    await mainPage.openPage();

    await test.step('Scroll down to the food menu section', async () => {
      await mainPage.menuButtons.first().scrollIntoViewIfNeeded();
      await expect(mainPage.menuButtons.first()).toBeVisible();
    });

    await test.step('Check HTTP status code for the image requests in Network', async () => {
      const count = await mainPage.menuButtons.count();
      expect(count).toBeGreaterThan(0);

      for (let i = 0; i < count; i++) {
        const button = mainPage.menuButtons.nth(i);

        const bgImage = await button.evaluate(
          (el) => getComputedStyle(el).backgroundImage
        );

        const match = bgImage.match(/url\(["']?(.*?)["']?\)/);
        expect(match).not.toBeNull();
        const imageUrl = match[1];

        await expect
          .poll(() => imageResponses.get(imageUrl), {
            message: `Expected image ${imageUrl} to return 200 OK`,
          })
          .toBe(200);
      }
    });
  });
});

import { test, expect } from '@playwright/test';
import { AboutUsPage } from '../pages/aboutUs.page.js';
import { qase } from 'playwright-qase-reporter';

test.describe(
  'About Us page navigation tests',
  { tag: ['@ui', '@aboutUs'] },
  () => {
    let aboutUsPage;

    test.beforeEach(async ({ page }) => {
      aboutUsPage = new AboutUsPage(page);
      await aboutUsPage.openAboutUsPage();
    });

    test('Navigation to the Menu from the "About Us" Page', async ({
      page,
    }) => {
      qase.id(22);

      await test.step('Locate the "View Menu" button/link (href="burgers.php")', async () => {
        await expect(aboutUsPage.viewMenuBtn).toBeVisible();
        await expect(aboutUsPage.viewMenuBtn).toBeEnabled();
      });

      await test.step('Click the "View Menu" button and verify menu page opens with 200 OK', async () => {
        const [response] = await Promise.all([
          page.waitForResponse((res) => res.url().includes('burgers.php')),
          aboutUsPage.clickViewMenu(),
        ]);

        expect(response.status()).toBe(200);
        await expect(aboutUsPage.notFoundHeading).toBeHidden();
        await expect(aboutUsPage.productList.first()).toBeVisible();
      });
    });
  }
);

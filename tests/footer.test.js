import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/main.page.js';
import { qase } from 'playwright-qase-reporter';

test.describe('Footer UI tests', { tag: ['@ui', '@footer'] }, () => {
  let mainPage;

  test.beforeEach(async ({ page }) => {
    mainPage = new MainPage(page);
    await mainPage.openPage();
  });

  test('Footer social media icons redirect to external social media pages', async ({
    page,
  }) => {
    qase.id(16);
    const footer = mainPage.footerComponent;

    await test.step('Scroll down to the footer', async () => {
      await footer.scrollToFooter();
      await expect(footer.footerSection).toBeVisible();
      await expect(footer.socialIcons).toBeVisible();
    });

    await test.step('Click the Facebook icon and verify new window opens', async () => {
      const [newPage] = await Promise.all([
        page.waitForEvent('popup', { timeout: 5000 }).catch(() => null),
        footer.clickFacebook(),
      ]);

      expect(
        newPage,
        'Ожидалось открытие новой вкладки Facebook, но окно не появилось'
      ).not.toBeNull();
      await expect(newPage).toHaveURL(/facebook\.com/);
    });
  });
});

import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/main.page';
import { MenuPlannerPage } from '../pages/menuPlanner.page';
import { qase } from 'playwright-qase-reporter';

test.describe('Menu Planner tests for authorised user', () => {
  let mainPage;

  test.beforeEach('Authorization', async ({ page }) => {
    mainPage = new MainPage(page);
    await mainPage.openPage();
    await mainPage.headerComponent.startRegister();
    await mainPage.registerComponent.registration();
    await expect(mainPage.registerComponent.registerStatus).toHaveText(
      'Registration successful!'
    );
    await mainPage.loginComponent.login();
  });

  test(
    'Add meal to Monday in the Menu Planner for a logged-in user',
    { tag: ['@WeeklyMenuPlanner'] },
    async ({ page }) => {
      qase.id(12);
      mainPage = new MainPage(page);
      const cart = mainPage.cartComponent;

      const { name, calories } = await mainPage.addItemToTheCart(0);

      const item = cart.getItemDetails();

      await expect(item.name).toHaveText(name);
      await expect(item.calories).toContainText(`${calories}`);

      let dialogs = cart.handleDialogs('Monday');
      await cart.clickAddToPlanner();

      await expect
        .poll(() => dialogs)
        .toEqual([
          { type: 'prompt', message: 'Enter day (Monday-Sunday)' },
          { type: 'alert', message: 'Added to Monday!' },
        ]);

      await mainPage.headerComponent.openMenuPlanner();
      await expect(page).toHaveURL('/pages/planner.php');

      const planner = new MenuPlannerPage(page);
      const mondayItem = planner.plannerItem('Monday');

      await expect(mondayItem).toContainText(name);
      await expect(mondayItem.locator('.calorie-badge')).toHaveText(
        `${calories} kcal`
      );
    }
  );
});

import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/main.page';
import { MenuPlannerPage } from '../pages/menuPlanner.page';
import { qase } from 'playwright-qase-reporter';
import { UserFactory } from './factories/user.factory.js';
import { WeightLossPlanBuilder } from './builders/weightLossPlanBuilder.js';

test.describe('Menu Planner tests for authorised user', () => {
  let mainPage;

  test.beforeEach('Register and log in', async ({ page }) => {
    const user = UserFactory.createUser();

    mainPage = new MainPage(page);
    await mainPage.openPage();
    await mainPage.headerComponent.startRegister();
    await mainPage.registerComponent.registration(user);
    await expect(mainPage.registerComponent.registerStatus).toHaveText(
      'Registration successful!'
    );
    await mainPage.loginComponent.login(user.email, user.password);
    await expect(mainPage.userName).toBeVisible();
  });

  test(
    'Add meal to Monday in the Menu Planner for a logged-in user',
    { tag: ['@WeeklyMenuPlanner'] },
    async ({ page }) => {
      qase.id(12);
      const cart = mainPage.cartComponent;
      let name;
      let calories;
      let dialogs;

      await test.step('Click the "Add to the cart" button on the first product card. Record its name and calories', async () => {
        ({ name, calories } = await mainPage.addItemToTheCart(0));

        const item = cart.getItemDetails();
        await expect(item.name).toHaveText(name);
        await expect(item.calories).toContainText(`${calories}`);
      });

      await test.step('Click "Add to Planner" button in the cart', async () => {
        dialogs = await cart.handleDialogs('Monday');
        await cart.clickAddToPlanner();

        await expect
          .poll(() => dialogs[0])
          .toEqual({
            type: 'prompt',
            message: 'Enter day (Monday-Sunday)',
          });
      });

      await test.step('Enter "Monday" in the prompt dialog and click "OK". Click "OK" in the confirmation dialog', async () => {
        await expect
          .poll(() => dialogs[1])
          .toEqual({
            type: 'alert',
            message: 'Added to Monday!',
          });
      });

      await test.step('Click the "Menu Planner" link in the header navigation menu', async () => {
        await mainPage.headerComponent.openMenuPlanner();
        await expect(page).toHaveURL('/pages/planner.php');
      });

      await test.step('Scroll down to "Weekly Menu Planner" and check the Monday card', async () => {
        const planner = new MenuPlannerPage(page);
        const mondayItem = planner.plannerItem('Monday');

        await expect(mondayItem).toContainText(name);
        await expect(mondayItem.locator('.calorie-badge')).toHaveText(
          `${calories} kcal`
        );
      });
    }
  );

  test.describe('Menu Planner tests for unauthorised user', () => {
    let mainPage;

    test.beforeEach('Open MenuPlanner', async ({ page }) => {
      mainPage = new MainPage(page);
      await mainPage.openPage();
      await mainPage.headerComponent.openMenuPlanner();
      await expect(page).toHaveURL('/pages/planner.php');
    });

    test(
      'Calculate a weight-loss calorie plan using valid inputs',
      { tag: ['@weight-loss'] },
      async ({ page }) => {
        qase.id(13);
        const menuPlannerPage = new MenuPlannerPage(page);
        const data = new WeightLossPlanBuilder()
          .withWeight(60)
          .withTarget(55)
          .withHeight(177)
          .withAge(20)
          .female()
          .withActivity('light')
          .withSpeed(0.5)
          .build();

        await test.step('Enter a value in the “Current Weight (kg)” field', async () => {
          await menuPlannerPage.setCurrentWeight(data.weight);
          await expect(menuPlannerPage.currentWeightFld).toHaveValue(
            String(data.weight)
          );
        });

        await test.step('Enter a value in the “Target Weight (kg)” field', async () => {
          await menuPlannerPage.setTargetWeight(data.target);
          await expect(menuPlannerPage.targetWeightFld).toHaveValue(
            String(data.target)
          );
        });

        await test.step('Enter a value in the “Height (cm)” field', async () => {
          await menuPlannerPage.setHeight(data.height);
          await expect(menuPlannerPage.heightFld).toHaveValue(
            String(data.height)
          );
        });

        await test.step('Enter a value in the “Age” field', async () => {
          await menuPlannerPage.setAge(data.age);
          await expect(menuPlannerPage.ageFld).toHaveValue(String(data.age));
        });

        await test.step('Select “Female” from the “Gender” dropdown', async () => {
          await menuPlannerPage.selectGender(data.gender);
          await expect(menuPlannerPage.genderSelect).toHaveValue(data.gender);
        });

        await test.step('Select “Lightly active (light exercise/sports 1–3 days/week)” from the “Activity Level” dropdown', async () => {
          await menuPlannerPage.selectActivityLevel(data.activity);
          await expect(menuPlannerPage.activityLvlSelect).toHaveValue(
            menuPlannerPage.getActivityValue(data.activity)
          );
        });

        await test.step('Enter a value in the “Weight Loss Speed (kg/week)” field', async () => {
          await menuPlannerPage.setWeightLossSpeed(data.speed);
          await expect(menuPlannerPage.weightLossSpeedFld).toHaveValue(
            String(data.speed)
          );
        });

        const { tdee, calories } =
          menuPlannerPage.calculateWeightLossCalories(data);
        const timeToGoal = (data.weight - data.target) / data.speed;

        await test.step('Click “Calculate My Calorie Needs”', async () => {
          await menuPlannerPage.clickCalcNeedsBtn();

          await expect(menuPlannerPage.caloriePlan).toBeVisible();
          await expect(menuPlannerPage.calorieMsg).toHaveText(
            'This target should help you reach your goal safely.'
          );
        });

        await test.step('Check the calculations', async () => {
          await expect(menuPlannerPage.maintenanceCalories).toHaveText(
            String(Math.round(tdee))
          );
          await expect(menuPlannerPage.weightLossCalories).toHaveText(
            String(Math.round(calories))
          );
          await expect(menuPlannerPage.projectedLoss).toHaveText(
            String(data.speed)
          );
          await expect(menuPlannerPage.timeToGoal).toHaveText(
            String(timeToGoal)
          );
        });
      }
    );
  });
});

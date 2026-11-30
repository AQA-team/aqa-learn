import { BasePage } from './base.page.js';

export const ACTIVITY = {
  sedentary: '1.2',
  light: '1.375',
  moderate: '1.55',
  veryActive: '1.725',
  extra: '1.9',
};

export class MenuPlannerPage extends BasePage {
  constructor(page) {
    super(page);
    this.planner = page.locator('.weekly-planner');
    this.calculateBtn = this.planner.getByRole('button', {
      name: 'Calculate Weekly Calories',
    });
    this.clearBtn = this.planner.getByRole('button', { name: 'Clear Planner' });
    this.addRandomBtn = this.planner.getByRole('button', {
      name: 'Add Random Meals (Demo)',
    });

    this.calculator = page.locator('.calorie-calculator');
    this.currentWeightFld = this.calculator.locator('#current-weight');
    this.ageFld = this.calculator.locator('#age');
    this.targetWeightFld = this.calculator.locator('#target-weight');
    this.heightFld = this.calculator.locator('#height');
    this.weightLossSpeedFld = this.calculator.locator('#weight-loss-speed');
    this.activityLvlSelect = this.calculator.locator('#activity-level');
    this.calcNeedsBtn = this.calculator.getByRole('button', {
      name: 'Calculate My Calorie Needs',
    });
    this.genderSelect = this.calculator.locator('#gender');

    this.caloriePlan = this.calculator.locator('#calorie-result');
    this.maintenanceCalories = this.caloriePlan.locator(
      '#maintenance-calories'
    );
    this.weightLossCalories = this.caloriePlan.locator('#weight-loss-calories');
    this.projectedLoss = this.caloriePlan.locator('#projected-loss');
    this.timeToGoal = this.caloriePlan.locator('#time-to-goal');
    this.calorieMsg = this.caloriePlan.locator('#calorie-message');
  }

  plannerItem(day, index = 0) {
    return this.planner
      .locator(`#${day.toLowerCase()}-items .planner-item`)
      .nth(index);
  }

  getActivityValue(level) {
    return String(ACTIVITY[level]);
  }

  async selectGender(value) {
    await this.genderSelect.selectOption(value.toLowerCase());
  }

  async setCurrentWeight(value) {
    await this.currentWeightFld.fill(String(value));
  }

  async setTargetWeight(value) {
    await this.targetWeightFld.fill(String(value));
  }

  async setHeight(value) {
    await this.heightFld.fill(String(value));
  }

  async setAge(value) {
    await this.ageFld.fill(String(value));
  }

  async setWeightLossSpeed(value) {
    await this.weightLossSpeedFld.fill(String(value));
  }

  async selectActivityLevel(level) {
    await this.activityLvlSelect.selectOption(String(ACTIVITY[level]));
  }

  async clickCalcNeedsBtn() {
    await this.calcNeedsBtn.click();
  }

  calculateBMR({ gender, weight, height, age }) {
    if (gender === 'male') {
      return 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
    }
    if (gender === 'female') {
      return 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
    }
  }

  calculateTDEE(bmr, activityCoefficient) {
    return bmr * activityCoefficient;
  }

  calculateCalorieDeficit(weightLossSpeed) {
    return (weightLossSpeed * 7000) / 7;
  }

  calculateWeightLossCalories({
    gender,
    weight,
    height,
    age,
    activity,
    speed,
  }) {
    const bmr = this.calculateBMR({ gender, weight, height, age });
    const tdee = this.calculateTDEE(bmr, ACTIVITY[activity]);
    const deficit = this.calculateCalorieDeficit(speed);
    return { bmr, tdee, deficit, calories: tdee - deficit };
  }
}

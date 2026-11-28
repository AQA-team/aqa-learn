import { BasePage } from './base.page.js';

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
  }

  plannerItem(day, index = 0) {
    return this.planner
      .locator(`#${day.toLowerCase()}-items .planner-item`)
      .nth(index);
  }
}

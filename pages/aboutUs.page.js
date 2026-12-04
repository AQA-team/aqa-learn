import { BasePage } from './base.page.js';

export class AboutUsPage extends BasePage {
  constructor(page) {
    super(page);
    this.viewMenuBtn = page.locator('a[href="burgers.php"]');
    this.notFoundHeading = page.getByRole('heading', { name: /not found/i });
    this.productList = page.locator(
      'div.container.products-container > .row > .col-md-4'
    );
  }

  async openAboutUsPage() {
    await this.openPage('/pages/about_us.php');
  }

  async clickViewMenu() {
    await this.viewMenuBtn.click();
  }
}

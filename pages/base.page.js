import { CartComponent } from './components/cart.component.js';
import { LoginComponent } from './components/login.component.js';
import { RegisterComponent } from './components/register.component.js';
import { HeaderComponent } from './components/header.component.js';
import { FooterComponent } from './components/footer.component.js';

export class BasePage {
  constructor(page) {
    this.page = page;
    this.userName = page.locator('#user-display-name');
    this.loginComponent = new LoginComponent(page);
    this.registerComponent = new RegisterComponent(page);
    this.cartComponent = new CartComponent(page);
    this.headerComponent = new HeaderComponent(page);
    this.footerComponent = new FooterComponent(page);
  }

  async openPage(path = '/') {
    await this.page.goto(path);
  }
}

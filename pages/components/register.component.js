export class RegisterComponent {
  constructor(page) {
    this.page = page;
    this.fullNameField = page.locator('//*[@id="register-name"]');
    this.emailField = page.locator('//*[@id="register-email"]');
    this.passwordField = page.locator('//*[@id="register-password"]');
    this.registerSubmit = page.locator('//*[@id="register-submit"]');
    this.registerStatus = page.locator('//*[@id="register-success"]');
    this.statusMsg = page.locator('#register-status');
  }

  async fillFullName(value) {
    await this.fullNameField.fill(value);
  }

  async fillEmail(value) {
    await this.emailField.fill(value);
  }

  async fillPassword(value) {
    await this.passwordField.fill(value);
  }

  async submit() {
    await this.registerSubmit.click();
  }

  async registration(user) {
    await this.fullNameField.fill(user.fullName);
    await this.emailField.fill(user.email);
    await this.passwordField.fill(user.password);
    await this.registerSubmit.click();
  }
}

export class FooterComponent {
  constructor(page) {
    this.page = page;
    this.footerSection = page.locator('footer');
    this.socialIcons = page.locator('footer .social-icons');
    this.facebookLink = this.socialIcons.locator('a:has(.fa-facebook)');
  }
  async scrollToFooter() {
    await this.footerSection.scrollIntoViewIfNeeded();
  }
  async clickFacebook() {
    await this.facebookLink.click();
  }
}

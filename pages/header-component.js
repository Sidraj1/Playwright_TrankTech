export class HeaderComponent {
  constructor(page) {
    this.page = page;
    this.root = page.getByRole('banner');
  }

  link(name, options) {
    return this.root.getByRole('link', { name, ...options });
  }

  async navigateTo(name, options) {
    await this.link(name, options).click();
  }

  async openTechnologies() {
    await this.navigateTo('Technologies', { exact: true });
  }
}

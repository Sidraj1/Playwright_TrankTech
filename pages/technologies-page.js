export class TechnologiesPage {
  constructor(page, header) {
    this.page = page;
    this.header = header;
  }

  async openMenu() {
    await this.header.openTechnologies();
  }

  link(name) {
    return this.page.getByRole('link', { name });
  }

  async openTechnology(name) {
    await this.link(name).click();
  }
}

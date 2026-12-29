export class BlogPage {
  constructor(page) {
    this.page = page;
  }

  articleLink(name) {
    return this.page.getByRole('link', { name, exact: true });
  }

  async openArticle(name) {
    const link = this.articleLink(name);
    await link.waitFor({ state: 'visible' });
    await Promise.all([
      this.page.waitForURL(/\/blog\/[^/]+\/$/, { waitUntil: 'domcontentloaded' }),
      link.click(),
    ]);
  }

  async openAllPosts() {
    const link = this.page.getByRole('link', { name: /^View All/ });
    await link.waitFor({ state: 'visible' });
    await Promise.all([
      this.page.waitForURL(/\/blog\/$/, { waitUntil: 'domcontentloaded' }),
      link.click(),
    ]);
  }
}

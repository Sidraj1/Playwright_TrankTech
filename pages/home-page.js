import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.heroHeading = page.getByRole('heading', {
      name: 'We Build Smart IT & AI Software Solutions for Future Ideas',
    });
  }

  async goto() {
    await this.page.goto('/');
  }

  heading(name, options) {
    return this.page.getByRole('heading', { name, ...options });
  }

  async expectLoaded() {
    await expect(this.heroHeading).toBeVisible();
    await expect(this.page.getByRole('banner')).toBeVisible();
    await expect(this.page.getByRole('contentinfo')).toBeVisible();
  }
}

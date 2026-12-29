import { test as base, expect } from '@playwright/test';
import { BlogPage } from '../../pages/blog-page.js';
import { FooterComponent } from '../../pages/footer-component.js';
import { HeaderComponent } from '../../pages/header-component.js';
import { HomePage } from '../../pages/home-page.js';
import { TechnologiesPage } from '../../pages/technologies-page.js';

export const test = base.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
  footer: async ({ page }, use) => {
    await use(new FooterComponent(page));
  },
  technologiesPage: async ({ page, header }, use) => {
    await use(new TechnologiesPage(page, header));
  },
  blogPage: async ({ page }, use) => {
    await use(new BlogPage(page));
  },
});

export { expect };

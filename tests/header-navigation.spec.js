// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Header and Primary Navigation', { tag: ['@smoke', '@regression'] }, () => {
  test('Verify standard header links', async ({ page, homePage, header }) => {
    // 1. From the homepage, click "About us".
    await homePage.goto();
    await header.navigateTo('About us');
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();

    // 2. Return home and click "Blog".
    await homePage.goto();
    await header.navigateTo('Blog');
    await expect(page).toHaveURL(/\/blog\/$/);
    await expect(page.locator('article, .blog-card').first()).toBeVisible();

    // 3. Return home and click "Contact us".
    await homePage.goto();
    await header.navigateTo('Contact us');
    await expect(page).toHaveURL(/\/contact-us$/);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();

    // 4. Return home and click "Portfolio".
    await homePage.goto();
    await header.navigateTo('Portfolio');
    await expect(page).toHaveURL(/\/portfolio$/);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();

    // 5. Use the Trank Technologies logo link.
    await page.locator('header').getByRole('link').filter({ has: page.getByRole('img', { name: 'Trank Technologies' }) }).click();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  });
});

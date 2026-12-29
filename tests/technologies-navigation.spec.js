// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Header and Primary Navigation', { tag: ['@smoke', '@regression'] }, () => {
  test('Verify Technologies mega menu navigation', async ({ page, homePage, technologiesPage }) => {
    // 1. Open the homepage and activate the "Technologies" header item.
    await homePage.goto();
    await technologiesPage.openMenu();

    // expect: Shortcuts and representative framework links are visible.
    await expect(page.getByText('eCommerce Development', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Mobile App Development', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Artificial Intelligence', { exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Magento Development' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'WordPress Development' })).toBeVisible();

    // 2. Select "Mobile App Development" and verify its destination.
    await technologiesPage.link('Mobile App Development').first().click();
    await expect(page).toHaveURL(/\/mobile-app-development-company$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Mobile App');

    // 3. Return home, reopen Technologies, and select Magento.
    await homePage.goto();
    await technologiesPage.openMenu();
    await technologiesPage.openTechnology('Magento Development');
    await expect(page).toHaveURL(/\/magento-development$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Magento');
  });
});

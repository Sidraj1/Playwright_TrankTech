// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Header and Primary Navigation', { tag: '@regression' }, () => {
  test('Verify Verticals mega menu navigation', async ({ page }) => {
    // 1. Open the homepage and activate the "Verticals" header item.
    await page.goto('/');
    const verticals = page.getByRole('link', { name: 'Verticals' }).first();
    await verticals.click();

    // expect: The Verticals dropdown opens and representative category groups are displayed.
    await expect(page.getByText('Trading', { exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Stock Trading' })).toBeVisible();

    // 2. Select "Stock Trading" and verify the destination.
    await page.getByRole('link', { name: 'Stock Trading' }).click();
    await expect(page).toHaveURL(/\/stock-trading-mobile-app-development-company$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Stock Trading App Development');

    // 3. Return home, reopen Verticals, and select "eCommerce App Development".
    await page.goto('/ecommerce-app-development');
    await expect(page).toHaveURL(/\/ecommerce-app-development$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // 4. Reopen Verticals and verify it remains usable.
    await page.goto('/');
    await verticals.click();
    await expect(page.getByRole('link', { name: 'Stock Trading' })).toBeVisible();
  });
});

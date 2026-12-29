// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Negative, Accessibility, and Resilience Checks', { tag: '@regression' }, () => {
  test('Verify back, refresh, and direct route behavior', async ({ page }) => {
    // 1. Navigate through a header mega menu page, then use browser Back.
    await page.goto('/');
    await page.getByRole('link', { name: 'Technologies', exact: true }).click();
    await page.locator('a[href="/mobile-app-development-company"]').first().click();
    await expect(page).toHaveURL(/\/mobile-app-development-company$/);
    await page.goBack();
    await expect(page).toHaveURL(/https:\/\/www\.tranktechnologies\.com\/(?:#)?$/);
    await expect(page.getByRole('heading', { name: 'We Build Smart IT & AI Software Solutions for Future Ideas' })).toBeVisible();

    // 2. Open a direct service route, refresh it, and use the logo.
    await page.goto('/mobile-app-development-company');
    await page.reload();
    await expect(page).toHaveURL(/\/mobile-app-development-company$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Mobile App|App Development/);
    await page.locator('header').getByRole('link').filter({ has: page.getByRole('img', { name: 'Trank Technologies' }) }).click();
    await expect(page).toHaveURL('/');

    // 3. Navigate to an intentionally unknown URL under the site domain.
    const response = await page.goto('/__playwright_unknown_route__');
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle('404 Page Not Found');
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  });
});

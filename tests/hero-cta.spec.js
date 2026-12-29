// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Homepage CTAs and Interactive Sections', { tag: '@regression' }, () => {
  test('Verify hero and Explore Solutions CTA', async ({ page }) => {
    // 1. Verify the AI hero section is visible.
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 }).first()).toContainText('We Build Smart IT & AI Software Solutions');
    await expect(page.getByRole('heading', { name: 'AI Automation' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Data Intelligence' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Digital Products' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'AI Powered Innovation' })).toBeVisible();

    // 2. Click "Explore Solutions".
    await page.getByRole('link', { name: 'Explore Solutions' }).click();
    await expect(page).toHaveURL(/\/web-development-company$/);
    await expect(page.getByRole('heading', { level: 1 }).first()).toContainText('Web');

    // 3. Return home and verify the mobile app development content link.
    await page.goto('/');
    const mobileAppLink = page.getByRole('link', { name: 'mobile app development', exact: true });
    await expect(mobileAppLink).toBeVisible();
    await mobileAppLink.click();
    await expect(page).toHaveURL(/\/mobile-app-development-company$/);
  });
});

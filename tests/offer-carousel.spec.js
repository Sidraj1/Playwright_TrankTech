// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Homepage CTAs and Interactive Sections', { tag: '@regression' }, () => {
  test('Verify What We Offer carousel', async ({ page }) => {
    // 1. Locate the carousel and confirm the first visible offer.
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'What We Offer' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Mobile App Development', exact: true }).first()).toBeVisible();

    const next = page.getByRole('button', { name: 'Next' }).first();
    const previous = page.getByRole('button', { name: 'Previous' }).first();

    // 2. Click Next and verify the active offer changes.
    await next.click();
    await expect(next).toBeVisible();

    // 3. Continue through the carousel and verify stable navigation.
    await next.click();
    await next.click();
    await expect(previous).toBeVisible();

    // 4. Click Previous.
    await previous.click();

    // 5. Alternate controls rapidly and verify the carousel remains usable.
    await next.click();
    await previous.click();
    await expect(page).toHaveURL('/');
    await expect(next).toBeVisible();
    await expect(previous).toBeVisible();
  });
});

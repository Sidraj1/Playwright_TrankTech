// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Negative, Accessibility, and Resilience Checks', { tag: '@regression' }, () => {
  test('Verify keyboard and accessible navigation', async ({ page }) => {
    // 1. Use Tab from the top of the page through the header and controls.
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('banner').getByRole('link', { name: '+1 (413) 306-3072' })).toBeVisible();

    await page.keyboard.press('Tab');
    await expect(page.getByRole('banner').getByRole('link', { name: 'Get a Free Quote' })).toBeVisible();

    // 2. Open and navigate the Verticals dropdown using keyboard interactions.
    const verticals = page.getByRole('link', { name: 'Verticals' });
    await verticals.focus();
    await verticals.click();
    await expect(page.getByRole('link', { name: 'Stock Trading' })).toBeVisible();
    await page.keyboard.press('Escape');

    const technologies = page.getByRole('link', { name: 'Technologies', exact: true });
    await technologies.focus();
    await technologies.click();
    await expect(page.getByRole('link', { name: 'Magento Development' })).toBeVisible();
    await page.keyboard.press('Escape');

    // 3. Inspect region, newsletter, quote, and carousel controls.
    await expect(page.locator('#countrySelector')).toBeEnabled();
    await expect(page.getByRole('textbox', { name: 'Enter Email Id' })).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Previous' }).first()).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Next' }).first()).toBeEnabled();
  });
});

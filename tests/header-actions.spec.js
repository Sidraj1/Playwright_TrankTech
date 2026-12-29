// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Header and Primary Navigation', { tag: '@regression' }, () => {
  test('Verify regional selector and quote entry points', async ({ page }) => {
    // 1. Select India, USA, and UAE from the regional combobox.
    await page.goto('/');
    const region = page.locator('#countrySelector');
    await region.selectOption({ label: 'India' });

    await page.goto('/');
    await region.selectOption({ label: 'USA' });
    await expect(page).toHaveURL(/\/usa$/);

    await page.goto('/');
    await region.selectOption({ label: 'UAE' });
    await expect(page).toHaveURL(/\/uae$/);

    // 2. Click "Get a Free Quote" in the header.
    await page.goto('/');
    await page.getByRole('banner').getByRole('link', { name: 'Get a Free Quote' }).click();
    await expect(page.getByRole('heading', { name: 'GET IN TOUCH' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Your Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Your Mail' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Your Phone' })).toBeVisible();

    // 3. Click the footer "Get a Free Quote" entry point.
    await page.goto('/');
    await page.getByRole('contentinfo').getByRole('link', { name: 'Get a Free Quote' }).click();
    await expect(page.getByRole('heading', { name: 'GET IN TOUCH' })).toBeVisible();

    // 4. Verify the US phone number link destination.
    await page.goto('/');
    const usPhone = page.getByRole('banner').getByRole('link', { name: '+1 (413) 306-3072' });
    await expect(usPhone).toHaveAttribute('href', 'tel:+14133063072');
  });
});

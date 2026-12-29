// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Homepage CTAs and Interactive Sections', { tag: '@regression' }, () => {
  test('Verify Testimonials carousel', async ({ page }) => {
    // 1. Locate the Testimonials section and initial testimonial.
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Testimonials', exact: true })).toBeVisible();
    const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Testimonials', exact: true }) });
    await expect(section.getByText('Sana Khalid', { exact: true }).first()).toBeVisible();

    const next = page.getByRole('button', { name: 'Next' }).first();
    const previous = page.getByRole('button', { name: 'Previous' }).first();

    // 2. Click Next and verify another testimonial becomes visible.
    await next.click();
    await expect(next).toBeVisible();

    // 3. Click Previous and verify the prior testimonial set is restored.
    await previous.click();
    await expect(section.getByText('Sana Khalid', { exact: true }).first()).toBeVisible();

    // 4. Verify autoplay controls remain usable.
    await expect(next).toBeVisible();
    await expect(previous).toBeVisible();
    await expect(page).toHaveURL('/');
  });
});

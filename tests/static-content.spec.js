// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Homepage CTAs and Interactive Sections', { tag: '@regression' }, () => {
  test('Verify informational sections and working process', async ({ page }) => {
    // 1. Review informational sections and company statistics.
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Bringing Ideas & Excellence Together' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ethics that Account for Our Credibility' })).toBeVisible();
    await expect(page.getByText('14+ years', { exact: true })).toBeVisible();
    await expect(page.getByText('100+', { exact: true })).toBeVisible();
    await expect(page.getByText('650+', { exact: true })).toBeVisible();
    await expect(page.getByText('99%', { exact: true })).toBeVisible();
    await expect(page.getByText('700+', { exact: true })).toBeVisible();

    // 2. Verify the four working process stages.
    await expect(page.getByText('Step-01', { exact: true })).toBeVisible();
    await expect(page.getByText('Step-02', { exact: true })).toBeVisible();
    await expect(page.getByText('Step-03', { exact: true })).toBeVisible();
    await expect(page.getByText('Step-04', { exact: true })).toBeVisible();
    await expect(page.getByText('Idea & Conceptualization', { exact: true })).toBeVisible();
    await expect(page.getByText('Technology Assessment', { exact: true })).toBeVisible();
    await expect(page.getByText('Development', { exact: true })).toBeVisible();
    await expect(page.getByText('Deployment & Support', { exact: true })).toBeVisible();

    // 3. Click "Know More" in the team callout.
    await page.getByRole('link', { name: 'Know More' }).first().click();
    await expect(page).toHaveURL(/\/about$/);

    // 4. Return home and click "Get in Touch".
    await page.goto('/');
    await page.getByRole('link', { name: 'Get in Touch' }).click();
    await expect(page).toHaveURL(/\/contact-us$/);

    // 5. Return home and verify the technology section remains available.
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Technologies We Use' })).toBeVisible();
  });
});

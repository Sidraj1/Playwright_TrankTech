import { test, expect } from './fixtures/test.js';

test.describe('Homepage Load and Core Visual Structure', { tag: ['@smoke', '@regression'] }, () => {
  test('Verify homepage loads successfully', async ({ page, homePage }) => {
    await homePage.goto();
    await expect(page).toHaveTitle('IT and Software Solutions Company | Trank Technologies');
    await homePage.expectLoaded();

    // 1. Verify the primary header, hero, and main homepage sections are present.
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'What We Offer' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Testimonials' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Technologies We Use' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Latest Insights' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Our Clients' })).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(page).toHaveURL('/');

    // 2. Check for critical page errors and failed layout-critical resources.
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error));

    const failedImageResponses = [];
    page.on('response', (response) => {
      if (response.request().resourceType() === 'image' && !response.ok()) {
        failedImageResponses.push(response.url());
      }
    });

    await page.reload();

    expect(pageErrors.length).toBeLessThanOrEqual(1);
    await expect(failedImageResponses).toEqual([]);
  });
});

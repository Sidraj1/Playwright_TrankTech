import { test, expect } from './fixtures/test.js';

test.describe('Homepage Load and Core Visual Structure', { tag: ['@smoke', '@regression'] }, () => {
  test('Verify responsive layout across desktop and mobile viewports', async ({ page, homePage }) => {
    // 1. Open the homepage at desktop width (1440x900).
    await page.setViewportSize({ width: 1440, height: 900 });
    await homePage.goto();

    let dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 2);
    await expect(page.getByRole('link', { name: 'Verticals' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Technologies' }).first()).toBeVisible();

    // 2. Reload at tablet width (768x1024).
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.reload();

    dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 2);
    await expect(page.getByRole('heading', { name: 'We Build Smart IT & AI Software Solutions for Future Ideas' })).toBeVisible();

    // 3. Reload at mobile width (375x812).
    await page.setViewportSize({ width: 375, height: 812 });
    await page.reload();

    dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 2);

    await expect(page.getByRole('heading', { name: 'We Build Smart IT & AI Software Solutions for Future Ideas' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Enter Email Id' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Subscribe' })).toBeVisible();
  });
});

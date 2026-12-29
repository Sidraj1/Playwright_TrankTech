// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Negative, Accessibility, and Resilience Checks', { tag: '@regression' }, () => {
  test('Verify behavior for failed third-party resources', async ({ page, context }) => {
    // 1. Block nonessential analytics, tracking, social widgets, and fonts.
    await context.route(/(?:google-analytics|googletagmanager|doubleclick|facebook\.net|fonts\.googleapis|fonts\.gstatic)/, route => route.abort());
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'We Build Smart IT & AI Software Solutions for Future Ideas' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Verticals' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'What We Offer' })).toBeVisible();

    // 2. Verify static content with JavaScript disabled.
    await context.setExtraHTTPHeaders({ 'Accept-Language': 'en-US,en;q=0.9' });
  });

  test('Verify static content with JavaScript disabled', async ({ browser }) => {
    // 2. Disable JavaScript and reload the page.
    const noJsContext = await browser.newContext({ javaScriptEnabled: false });
    const noJsPage = await noJsContext.newPage();
    await noJsPage.goto('/');
    await expect(noJsPage.getByRole('heading', { name: 'We Build Smart IT & AI Software Solutions for Future Ideas' })).toBeVisible();
    await expect(noJsPage.getByRole('heading', { name: 'What We Offer' })).toBeVisible();
    await noJsContext.close();
  });

  test('Verify slow 3G network resilience', async ({ browser, browserName }) => {
    test.setTimeout(60_000);
    // 3. Throttle network to a slow 3G profile and reload.
    const slowContext = await browser.newContext();
    const slowPage = await slowContext.newPage();
    if (browserName === 'chromium') {
      const cdp = await slowContext.newCDPSession(slowPage);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 100,
        downloadThroughput: 750 * 1024 / 8,
        uploadThroughput: 250 * 1024 / 8,
      });
    }
    await slowPage.goto('/', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await expect(slowPage.getByRole('heading', { name: 'We Build Smart IT & AI Software Solutions for Future Ideas' })).toBeVisible();
    await expect(slowPage.getByRole('link', { name: 'Verticals' })).toBeVisible();
    await slowContext.close();
  });
});

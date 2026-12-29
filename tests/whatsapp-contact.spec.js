// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Content and Newsletter Interactions', { tag: '@regression' }, () => {
  test('Verify fixed WhatsApp entry point', async ({ page }) => {
    // 1. Scroll to the bottom and inspect the floating WhatsApp control.
    await page.goto('/');
    await page.locator('footer').scrollIntoViewIfNeeded();
    const whatsapp = page.locator('a[href*="api.whatsapp.com/send/"][href*="16469806873"]');
    await expect(whatsapp.last()).toHaveAttribute('href', /phone=16469806873/);

    // 2. Verify the WhatsApp control target without opening an external handoff.
    await expect(whatsapp.last()).toHaveAttribute('href', /https:\/\/api\.whatsapp\.com\/send\/.*16469806873/);
  });
});

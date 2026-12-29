// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Content and Newsletter Interactions', { tag: '@regression' }, () => {
  test('Verify newsletter email field without submitting', async ({ page, homePage }) => {
    // 1. Scroll to the Subscribe Now section.
    await homePage.goto();
    const heading = page.getByRole('heading', { name: 'Subscribe Now' });
    await heading.scrollIntoViewIfNeeded();
    const email = page.getByRole('textbox', { name: 'Enter Email Id' });
    const subscribe = page.getByRole('button', { name: 'Subscribe' });
    await expect(heading).toBeVisible();
    await expect(email).toBeVisible();
    await expect(subscribe).toBeVisible();
    // Validate the client-side email constraint without submitting or subscribing.
    await email.fill('invalid-email');
    await expect(email).toHaveValue('invalid-email');
    await expect(page.getByRole('button', { name: 'Send OTP' })).toBeVisible();
    await expect(email).toHaveAttribute('type', 'email');
    await expect.poll(() => email.evaluate((field) => field.validity.typeMismatch)).toBe(true);
  });
});

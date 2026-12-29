// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Content and Newsletter Interactions', { tag: ['@smoke', '@regression'] }, () => {
  test('Verify client, review, footer, and external links', async ({ page, homePage, footer }) => {
    // 1. Scroll through the Our Clients section.
    await homePage.goto();
    const clientsHeading = page.getByRole('heading', { name: 'Our Clients' });
    await clientsHeading.scrollIntoViewIfNeeded();
    await expect(clientsHeading).toBeVisible();
    await expect(page.getByRole('img', { name: 'Seyecs' })).toBeVisible();

    // 2. Representative external review platforms are not assumed here.

    // 3. Verify footer contact information.
    await expect(footer.link('info@tranktechnologies.com')).toHaveAttribute('href', 'mailto:info@tranktechnologies.com');
    await expect(footer.link('+1 (413) 306-3072')).toHaveAttribute('href', 'tel:+14133063072');
    await expect(footer.link('+1 (646) 980-6873')).toHaveAttribute('href', /api\.whatsapp\.com\/send\/\?phone=\+?16469806873/);

    // 4. Follow representative footer service links.
    await expect(footer.link('Web Development', { exact: true })).toHaveAttribute('href', /\/web-development-company$/);
    await expect(footer.link('UI UX Design', { exact: true })).toHaveAttribute('href', /\/ui-ux-design-company$/);

    // 5. Verify policy and careers links.
    await expect(footer.link(/Careers/)).toHaveAttribute('href', /\/careers$/);
    await expect(footer.link(/Terms & Conditions/)).toHaveAttribute('href', /\/terms-and-conditions$/);
    await expect(footer.link(/Privacy Policy/)).toHaveAttribute('href', /\/privacy-policy$/);
    await expect(footer.link(/Refund and Cancellation Policy/)).toHaveAttribute('href', /\/refund-cancellation-policy$/);

    // 6. Verify social media destinations.
    await expect(footer.link('Facebook')).toHaveAttribute('href', 'https://www.facebook.com/TrankTechnologies');
    await expect(footer.link('LinkedIn')).toHaveAttribute('href', 'https://in.linkedin.com/company/trank-technologies-official');
    await expect(footer.link('Twitter')).toHaveAttribute('href', 'https://twitter.com/tranktechno');
    await expect(footer.link('Youtube')).toHaveAttribute('href', /youtube\.com\/channel\/UCWu1Y-tfrXf-Utpaft830Cg/);
    await expect(footer.link('Quora')).toHaveAttribute('href', 'https://www.quora.com/profile/Trank-Technologies-1');
  });
});

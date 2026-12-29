// spec: specs/trank-technologies-homepage.plan.md
// seed: tests/seed.spec.js

import { test, expect } from './fixtures/test.js';

test.describe('Content and Newsletter Interactions', { tag: ['@smoke', '@regression'] }, () => {
  test('Verify latest insights and blog navigation', async ({ page, homePage, blogPage }) => {
    // 1. Locate the Latest Insights section.
    await homePage.goto();
    await expect(page.getByRole('heading', { name: 'Latest Insights' })).toBeVisible();
    const featuredArticles = [
      'UI UX Design Cost: Budgeting & Key Factors',
      '10 Ways to Drive Organic Traffic to an eCommerce Website',
    ];
    for (const articleTitle of featuredArticles) {
      await expect(blogPage.articleLink(articleTitle)).toBeVisible();
    }

    // 2. Open a representative article title.
    await blogPage.openArticle(featuredArticles[0]);
    await expect(page).toHaveURL(/\/blog\/ui-ux-design-cost-budgeting-key-factors\/$/);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();

    // 3. Return home and click View All.
    await homePage.goto();
    await blogPage.openAllPosts();
    await expect(page).toHaveURL(/\/blog\/$/);
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();

    // 4. Verify representative insight links remain internal.
    await homePage.goto();
    const articleLink = blogPage.articleLink(featuredArticles[0]);
    await expect(articleLink).toHaveAttribute('href', /\/blog\/ui-ux-design-cost-budgeting-key-factors\/$/);
  });
});

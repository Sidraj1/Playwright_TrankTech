# Playwright MCP Workflow

Use the Playwright MCP server in VS Code to inspect and test the live website without changing production data.

## Suggested workflow

1. Run a focused existing test or `npm run test:smoke` to open the site in the configured browser context.
2. Inspect the page's accessible structure and discover locators from accessible roles and names.
3. Use generated locators as a starting point, then prefer stable `getByRole`, `getByLabel`, and `getByText` selectors in the page objects and specs.
4. Run the focused spec in Chromium, then run the relevant smoke/regression tag across all configured browser projects.
5. Review test output, browser console errors, and the trace/report when behavior differs from expectations.
6. Document any newly covered scenario in `specs/qa-strategy.md`.

The Playwright MCP browser snapshot and locator tools require an initialized test/browser context. If they report that setup is missing, initialize a test through the MCP test runner before requesting browser inspection. Tests use the config's `BASE_URL` and should not hard-code the production origin.

## Safety guardrails

- Do not submit forms, request verification codes, or subscribe to newsletters.
- Do not click external phone, email, WhatsApp, or social links; assert their destinations instead.
- Avoid mutating content or account data on the live site.
- Do not use `networkidle`; wait for a specific page element or route.
- Keep evidence in Playwright's ignored `test-results/` and `playwright-report/` folders.

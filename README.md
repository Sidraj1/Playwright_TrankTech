# Trank Technologies Playwright QA

JavaScript end-to-end tests for the public Trank Technologies website. The suite focuses on the homepage, navigation, technologies menu, blog, footer, and responsive layouts, with additional interaction, accessibility, and resilience coverage.

## Requirements

- Node.js 20 or newer
- npm
- Playwright browser binaries for Chromium, Firefox, and WebKit

## Quick start

```bash
npm ci
npx playwright install
npm test
```

Set `BASE_URL` to test another deployment; by default the suite targets `https://www.tranktechnologies.com`.

```powershell
$env:BASE_URL = "https://staging.example.com"
npm run test:smoke
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm test` | Run the full cross-browser suite |
| `npm run test:smoke` | Run tests tagged `@smoke` |
| `npm run test:regression` | Run tests tagged `@regression` |
| `npm run test:chromium` | Run the suite in Chromium |
| `npm run report` | Open the most recent HTML report |

The Playwright configuration uses the centralized base URL, three desktop browser projects, and failure-only screenshots, traces, and videos. HTML and list reports are enabled. Results are written to `playwright-report/` and `test-results/`.

## Project layout

```text
pages/                    JavaScript page objects and shared page components
tests/
  fixtures/test.js        Custom Playwright fixtures
  *.spec.js               JavaScript test specs
specs/                    QA strategy and scenario documentation
docs/                     Playwright MCP workflow
.github/workflows/        GitHub Actions CI
playwright.config.js      Browser projects, baseURL, artifacts, and reporting
```

Tests use semantic roles and accessible names where available. POM classes provide reusable navigation and page operations; tests keep assertions explicit about expected content, destinations, and page state.

## Safe test boundaries

Tests inspect forms and their client-side attributes only. They do not submit quote/contact forms, request newsletter OTPs, subscribe, or activate external contact handoffs. External phone, email, and social links are checked through their `href` attributes instead of being opened.

## QA documentation

- [QA strategy and test scenarios](specs/qa-strategy.md)
- [Detailed homepage test plan](specs/trank-technologies-homepage.plan.md)
- [Playwright MCP workflow](docs/mcp-workflow.md)

## GitHub Actions

Pushes and pull requests to `main` or `master` run `npm test` across Chromium, Firefox, and WebKit. The workflow uploads the HTML report and test artifacts for review. To publish this project, create an empty GitHub repository, then from this project directory run:

```bash
git init
git add .
git commit -m "Add Trank Technologies Playwright QA suite"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPOSITORY>.git
git push -u origin main
```

If Git is already initialized, skip `git init`. Review the staged files before committing and do not upload local `.env` files, dependencies, reports, or test results.

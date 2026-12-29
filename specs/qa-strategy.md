# QA Strategy and Test Scenarios

## Scope

Validate the public website's critical content and user navigation without changing production data. The suite prioritizes homepage availability, semantic header navigation, technologies-menu destinations, blog article navigation, footer links, and desktop-to-mobile layout behavior. Regression coverage also exercises CTAs, carousels, contact entry points, accessibility basics, and resilience.

## Test approach

- **Automation:** Playwright Test with JavaScript ES modules and shared page-object fixtures.
- **Browsers:** Desktop Chromium, Firefox, and WebKit; responsive checks use desktop, tablet, and mobile viewport sizes in each project.
- **Locators:** Prefer roles, accessible names, and labels. Use CSS selectors only for non-semantic layout or an explicitly identified element.
- **Assertions:** Verify meaningful page titles, visible headings, route destinations, link targets, and viewport overflow.
- **Test data:** Keep repeated article names and other input cases in small data sets and exercise each case consistently.
- **Isolation:** Each Playwright test receives its own browser context and starts from the relevant page.
- **Evidence:** Keep screenshots, traces, and videos on failure; generate the HTML report after each run.
- **Tags:** `@smoke` covers the core homepage/navigation/content paths; `@regression` includes broader interactions and resilience.
- **Safety:** Do not submit production forms, request OTPs, subscribe, or open external contact handoffs.

## Priority scenarios

| Priority | Scenario | Spec |
| --- | --- | --- |
| P0 | Homepage title, hero, primary sections, header, and footer render | `tests/homepage-load.spec.js` |
| P0 | Primary header navigation reaches About, Blog, Contact, Portfolio, and home | `tests/header-navigation.spec.js` |
| P0 | Technologies menu exposes key options and reaches technology pages | `tests/technologies-navigation.spec.js` |
| P0 | Featured blog articles and View All reach expected destinations | `tests/blog-navigation.spec.js` |
| P0 | Footer contact, policy, service, and social links have expected targets | `tests/footer-links.spec.js` |
| P0 | Layout has no horizontal overflow at desktop, tablet, or mobile widths | `tests/responsive-layout.spec.js` |
| P1 | Region selector and quote entry points are visible and navigate correctly | `tests/header-actions.spec.js` |
| P1 | Verticals menu navigation and service routes work | `tests/verticals-navigation.spec.js` |
| P1 | Homepage CTAs, informational sections, and carousels remain usable | `tests/hero-cta.spec.js`, `tests/static-content.spec.js`, `tests/offer-carousel.spec.js`, `tests/testimonials-carousel.spec.js` |
| P1 | Newsletter input is inspected without sending or subscribing | `tests/newsletter.spec.js` |
| P2 | Keyboard access, blocked third-party resources, no-JavaScript content, and route recovery | `tests/accessibility.spec.js`, `tests/resilience.spec.js`, `tests/navigation-resilience.spec.js` |
| P2 | WhatsApp destination is asserted without opening an external handoff | `tests/whatsapp-contact.spec.js` |

## Execution and triage

The GitHub Actions workflow runs the full cross-browser suite on pushes and pull requests. Use the smoke command for fast local feedback and the full suite before release. Investigate failures using the HTML report and attached trace/video/screenshot. Distinguish application regressions from external website availability or third-party service failures; do not make a failing test pass by weakening its intended assertion.

## Current live-site observations

The explored site emitted an integrity-hash error for `lazy-load.min.js` and a `TypeError` in the animation code in `main.js`. These are application-side console errors and are not changed by this test-only project. One Firefox blog-navigation run also failed while the same test passed on an isolated rerun; monitor that route for intermittent live-site behavior.

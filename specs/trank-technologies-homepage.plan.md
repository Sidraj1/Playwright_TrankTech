# Trank Technologies Homepage Test Plan

## Application Overview

Comprehensive Playwright test plan for the Trank Technologies public homepage at https://www.tranktechnologies.com/. Coverage includes initial load and console/network health, primary and mega navigation, quote and regional controls, homepage content and carousels, newsletter validation, internal route navigation, social/phone/email actions, and responsive behavior. Each test starts from a fresh browser state.

## Test Scenarios

### 1. Homepage Load and Core Visual Structure

**Seed:** `tests/seed.spec.js`

#### 1.1. Verify homepage loads successfully

**File:** `tests/homepage-load.spec.js`

**Steps:**
  1. Start from a blank browser state and open https://www.tranktechnologies.com/.
    - expect: The page title is "IT and Software Solutions Company | Trank Technologies".
    - expect: The main H1 text "We Build Smart IT & AI Software Solutions for Future Ideas" is visible.
    - expect: The primary header, hero, What We Offer, Testimonials, Technology, Insights, Clients, and footer sections are present.
    - expect: The document URL remains on the Trank Technologies domain.
  2. Check the page for failed image resources and critical browser console errors.
    - expect: No core images or layout-critical resources fail to load.
    - expect: No JavaScript exception prevents sections or navigation from rendering.
    - expect: Third-party or analytics console warnings do not produce false functional failures.

#### 1.2. Verify responsive layout across desktop and mobile viewports

**File:** `tests/responsive-layout.spec.js`

**Steps:**
  1. Open the homepage at desktop width (1440x900).
    - expect: Desktop header links, dropdown controls, and main content fit without horizontal overflow.
    - expect: Footer columns and content sections are arranged in desktop layout.
  2. Reload at tablet width (768x1024).
    - expect: No horizontal overflow is present.
    - expect: Header and content adapt without clipped text or overlapping controls.
  3. Reload at mobile width (375x812).
    - expect: No horizontal overflow is present.
    - expect: Mobile navigation is usable.
    - expect: Primary CTAs, newsletter fields, and footer links remain accessible without content overlap.

### 2. Header and Primary Navigation

**Seed:** `tests/seed.spec.js`

#### 2.1. Verify Verticals mega menu navigation

**File:** `tests/verticals-navigation.spec.js`

**Steps:**
  1. Open the homepage and activate the "Verticals" header item.
    - expect: The Verticals dropdown opens.
    - expect: Trading, eCommerce, health, POS/crypto, enterprise, education, travel, real estate, and other category groups are displayed.
  2. Select a representative link such as "Stock Trading".
    - expect: The browser navigates to a valid stock trading page.
    - expect: The new page loads with HTTP success and a relevant H1 or page title.
  3. Return to the homepage and open Verticals, then activate another representative link such as "eCommerce App Development".
    - expect: The browser navigates to the corresponding eCommerce app page.
    - expect: No broken route or 404 page is shown.
  4. Open Verticals and move focus or pointer away to dismiss it.
    - expect: The mega menu closes or remains consistent with the implemented hover/click behavior.
    - expect: It does not leave overlapping content or a stuck open state.

#### 2.2. Verify Technologies mega menu navigation

**File:** `tests/technologies-navigation.spec.js`

**Steps:**
  1. Open the homepage and activate the "Technologies" header item.
    - expect: The Technologies dropdown opens.
    - expect: eCommerce Development, Mobile App Development, and Artificial Intelligence shortcuts are visible.
    - expect: Technology framework links such as Magento, WordPress, React JS, Flutter, Laravel, and Shopify are available.
  2. Select "Mobile App Development" or another representative shortcut.
    - expect: The browser navigates to the selected internal service page.
    - expect: The destination title and primary heading correspond to mobile app development.
  3. Return to the homepage, reopen Technologies, and select a framework or CMS link.
    - expect: The selected technology route loads successfully.
    - expect: No 404 or application error is shown.

#### 2.3. Verify standard header links

**File:** `tests/header-navigation.spec.js`

**Steps:**
  1. From the homepage, click "About us".
    - expect: The URL navigates to /about.
    - expect: The About page renders successfully.
  2. Return home, click "Blog".
    - expect: The URL navigates to /blog/.
    - expect: The blog listing page renders with article links.
  3. Return home, click "Contact us".
    - expect: The URL navigates to /contact-us.
    - expect: The contact page renders successfully.
  4. Return home, click "Portfolio".
    - expect: The URL navigates to /portfolio.
    - expect: The portfolio page renders successfully.
  5. Use the Trank Technologies logo link.
    - expect: The browser returns to the homepage.
    - expect: The homepage H1 is visible.

#### 2.4. Verify regional selector and quote entry points

**File:** `tests/header-actions.spec.js`

**Steps:**
  1. Select India, USA, and UAE from the regional combobox, one at a time.
    - expect: The displayed option changes for each selection.
    - expect: The page remains usable and no JavaScript error occurs.
    - expect: If a region-specific redirect or content update is implemented, the URL and content update consistently.
  2. Click "Get a Free Quote" in the header.
    - expect: The quote action opens the expected form, modal, or route.
    - expect: The quote UI contains usable contact and service fields and remains accessible to close or submit.
  3. Click the footer "Get a Free Quote" entry point.
    - expect: It opens the same quote flow or route as the header entry point.
    - expect: The quote destination is reachable and not a dead link.
  4. Click the US phone number in the header.
    - expect: The phone link is the configured tel:+14133063072 destination.
    - expect: The browser invokes or offers the system phone handler without navigating to a web 404.

### 3. Homepage CTAs and Interactive Sections

**Seed:** `tests/seed.spec.js`

#### 3.1. Verify hero and Explore Solutions CTA

**File:** `tests/hero-cta.spec.js`

**Steps:**
  1. Verify the AI hero section is visible.
    - expect: The H1, introductory text, AI Automation, Data Intelligence, and Digital Products cards are present.
    - expect: The top application badge and AI Powered Innovation content are visible.
  2. Click "Explore Solutions".
    - expect: The browser navigates to /web-development-company.
    - expect: The destination page loads and presents web development content.
  3. Return home and verify the mobile app development content link in the idea section.
    - expect: The "mobile app development" text link is visible and clickable.
    - expect: It navigates to /mobile-app-development-company.

#### 3.2. Verify What We Offer carousel

**File:** `tests/offer-carousel.spec.js`

**Steps:**
  1. Locate the What We Offer carousel and confirm the first visible offer.
    - expect: Mobile App Development content is visible and its description is complete.
  2. Click the Next button.
    - expect: The carousel advances to another offer such as E-Commerce Development.
    - expect: The active slide content changes and no page-level navigation occurs.
  3. Continue clicking Next until the carousel cycle returns.
    - expect: Carousel navigation remains stable, with no blank or duplicated slide state.
    - expect: Any loop behavior is consistent and usable.
  4. Click Previous.
    - expect: The carousel moves backward by one offer.
    - expect: The visible content matches the previous slide.
  5. Rapidly alternate Next and Previous while waiting for carousel transitions.
    - expect: The final displayed slide matches the last successful control action.
    - expect: The controls do not become stuck or throw errors.

#### 3.3. Verify Testimonials carousel

**File:** `tests/testimonials-carousel.spec.js`

**Steps:**
  1. Locate the Testimonials section and the initial visible testimonials.
    - expect: The Testimonials heading is visible.
    - expect: At least one testimonial quote and author name are displayed.
  2. Click the Next carousel control.
    - expect: The testimonial set advances and a different testimonial becomes visible.
    - expect: No page navigation occurs.
  3. Click Previous.
    - expect: The prior testimonial set is restored.
    - expect: No blank panel or malformed author content appears.
  4. Allow several carousel transitions to occur automatically, if autoplay is enabled.
    - expect: Content changes at a consistent interval and remains readable.
    - expect: Controls remain usable during and after autoplay.

#### 3.4. Verify informational sections and working process

**File:** `tests/static-content.spec.js`

**Steps:**
  1. Review "Bringing Ideas & Excellence Together", "Ethics that Account for Our Credibility", and the company statistics.
    - expect: All section headings and associated descriptions are present.
    - expect: Statistics such as 14+ years, 100+ team members, 650+ happy clients, 99% retention, and 700+ projects are visible.
  2. Verify the four working process stages.
    - expect: Idea & Conceptualization, Technology Assessment, Development, and Deployment & Support are visible in order.
    - expect: Each step label Step-01 through Step-04 is associated with the correct stage.
  3. Click "Know More" in the team callout.
    - expect: The browser navigates to /about.
    - expect: The About page loads successfully.
  4. Click "Get in Touch" in the project callout.
    - expect: The browser navigates to /contact-us.
    - expect: The Contact page loads successfully.
  5. Activate the "See more" technology control.
    - expect: Additional technology items are revealed or the control behaves consistently with the UI implementation.
    - expect: No layout clipping or navigation error occurs.

### 4. Content and Newsletter Interactions

**Seed:** `tests/seed.spec.js`

#### 4.1. Inspect newsletter validation without submitting

**File:** `tests/newsletter.spec.js`

**Steps:**
  1. Scroll to the Subscribe Now section.
    - expect: A required email field and Subscribe button are visible.
    - expect: Placeholder text reads "Enter Email Id".
  2. Inspect the input type and native validation state with an invalid email.
    - expect: Email format validation marks the value invalid.
    - expect: The Send OTP control is visible.
  3. Do not click Subscribe or Send OTP, or enter a real email address.

#### 4.2. Verify latest insights and blog navigation

**File:** `tests/blog-navigation.spec.js`

**Steps:**
  1. Locate the Latest Insights section.
    - expect: The heading and at least two article cards are visible.
    - expect: The UI UX Design and eCommerce organic traffic article titles are readable.
  2. Open one article card title or Read More link.
    - expect: The browser navigates to the corresponding /blog/... article URL.
    - expect: The article page renders with a heading and article content.
  3. Return home and click "View All".
    - expect: The browser navigates to /blog/.
    - expect: The blog index loads successfully.
  4. Check the newsletter and insight links for missing targets.
    - expect: No card or link resolves to a 404.
    - expect: Internal article URLs remain on the Trank Technologies domain.

#### 4.3. Verify client, review, footer, and external links

**File:** `tests/footer-links.spec.js`

**Steps:**
  1. Scroll through the Our Clients section.
    - expect: Client logo images are visible or have accessible descriptions.
    - expect: No critical client logo resource fails without a fallback.
  2. Activate representative review-platform links.
    - expect: Each link targets the expected external review site and opens safely.
    - expect: External navigation is to a valid URL and does not break the homepage.
  3. Verify footer contact information.
    - expect: Email info@tranktechnologies.com is a mailto link.
    - expect: WhatsApp opens an expected API URL.
    - expect: US phone and footer WhatsApp use the displayed numbers.
  4. Follow representative footer service links.
    - expect: Web Development, CMS, eCommerce, UI/UX, App Development, Graphic Design, and associated sub-service links navigate to valid internal routes.
    - expect: No footer link targets the homepage or JavaScript void state unexpectedly.
  5. Verify policy and careers links.
    - expect: Careers, Terms & Conditions, Privacy Policy, and Refund and Cancellation Policy each navigate to a valid destination.
  6. Verify social media icons.
    - expect: Facebook, LinkedIn, Instagram, Pinterest, Twitter, YouTube, and Quora links point to the appropriate external platform.
    - expect: External links open safely and do not expose broken or placeholder URLs.

#### 4.4. Verify fixed WhatsApp entry point

**File:** `tests/whatsapp-contact.spec.js`

**Steps:**
  1. Scroll to the bottom of the homepage and inspect the floating WhatsApp control.
    - expect: The WhatsApp icon remains visible and fixed or readily accessible.
    - expect: The link points to the WhatsApp API for phone 16469806873.
  2. Activate the WhatsApp control.
    - expect: A WhatsApp web/app handoff opens without a 404.
    - expect: The preconfigured destination number is preserved.

### 5. Negative, Accessibility, and Resilience Checks

**Seed:** `tests/seed.spec.js`

#### 5.1. Verify keyboard and accessible navigation

**File:** `tests/accessibility.spec.js`

**Steps:**
  1. Use Tab from the top of the page through the header, hero, forms, carousels, and footer.
    - expect: Interactive elements receive a visible focus indication.
    - expect: Tab order follows the visual flow and is not trapped unexpectedly.
    - expect: Links and buttons have accessible names.
  2. Open and navigate the Verticals and Technologies dropdowns using keyboard interactions.
    - expect: Dropdown controls can be opened and links reached with the keyboard.
    - expect: Pressing Escape or moving focus away closes or returns them appropriately.
  3. Inspect the region combobox, newsletter field, quote controls, and carousel buttons.
    - expect: Forms and controls expose usable labels or accessible names.
    - expect: No control is missing keyboard access or has an inaccessible empty name.

#### 5.2. Verify behavior for failed third-party resources

**File:** `tests/resilience.spec.js`

**Steps:**
  1. Block nonessential analytics, tracking, social widget, or font resources, then reload the homepage.
    - expect: Core navigation and content remain usable.
    - expect: The homepage does not fail due to third-party resource timeouts.
  2. Disable JavaScript and reload the page, if the test environment supports it.
    - expect: Static content remains visible according to server rendering.
    - expect: Any expected interactive controls are clearly unavailable or gracefully degrade instead of appearing functional.
  3. Throttle network to a slow 3G profile and reload.
    - expect: Critical text and navigation render or provide a usable loading state.
    - expect: The user can eventually access the homepage without permanent overlap or blank sections.

#### 5.3. Verify back, refresh, and direct route behavior

**File:** `tests/navigation-resilience.spec.js`

**Steps:**
  1. Navigate through one header mega menu page, then use browser Back.
    - expect: The homepage or previous page restores correctly.
    - expect: Carousel and menu state do not produce stale or duplicated content.
  2. Open a direct service route, refresh it, and use the logo to return home.
    - expect: The direct route remains valid after refresh.
    - expect: The logo returns to the homepage.
  3. Navigate to an intentionally unknown URL under the site domain.
    - expect: The site returns a recognizable 404 or fallback page.
    - expect: The user can use home/navigation links to recover.

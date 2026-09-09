# Header Navigation Tabs Test Plan

## Application Overview

Comprehensive Playwright test plan for the portfolio header navigation on desktop and mobile. The plan verifies that every header tab navigates to the correct in-page section, updates the URL hash, exposes the expected section heading, and remains usable through the responsive mobile menu. Tests assume a fresh page load at http://127.0.0.1:3000 with no prior interaction. Existing content and routes are treated as the source of truth; no new content is invented.

## Test Scenarios

### 1. Header navigation tabs

**Seed:** `tests/home.spec.ts`

#### 1.1. Navigate to the page top with the header brand link

**File:** `specs/header-tabs/brand-home.spec.ts`

**Steps:**
  1. Open the portfolio homepage at http://127.0.0.1:3000 and confirm the header is visible.
    - expect: The header navigation is visible.
    - expect: The brand link is named "QA / YOUR NAME" and points to #top.
  2. Click the "QA / YOUR NAME" brand link.
    - expect: The URL hash changes to #top.
    - expect: The page scrolls to the top anchor.
    - expect: The hero/top content is visible and the page does not navigate away from the homepage.

#### 1.2. Navigate to the About section

**File:** `specs/header-tabs/about.spec.ts`

**Steps:**
  1. Load the homepage in a fresh browser context and locate the header "About" link.
    - expect: The About link is visible, keyboard reachable, and points to #about.
  2. Click the "About" header tab.
    - expect: The URL hash is #about.
    - expect: The About section is aligned into view.
    - expect: The section heading "A tester who thinks in systems, not just screens." is visible.
    - expect: No full-page navigation or console error is introduced by the click.

#### 1.3. Navigate to the Skills section

**File:** `specs/header-tabs/skills.spec.ts`

**Steps:**
  1. Load the homepage in a fresh browser context and locate the header "Skills" link.
    - expect: The Skills link is visible, keyboard reachable, and points to #skills.
  2. Click the "Skills" header tab.
    - expect: The URL hash is #skills.
    - expect: The Skills section is aligned into view.
    - expect: The section heading "The stack behind the confidence." is visible.
    - expect: The section remains readable without horizontal overflow.

#### 1.4. Navigate to the Experience section

**File:** `specs/header-tabs/experience.spec.ts`

**Steps:**
  1. Load the homepage in a fresh browser context and locate the header "Experience" link.
    - expect: The Experience link is visible, keyboard reachable, and points to #experience.
  2. Click the "Experience" header tab.
    - expect: The URL hash is #experience.
    - expect: The Experience section is aligned into view.
    - expect: The section heading "Your next chapter, documented honestly." is visible.
    - expect: Navigation remains available after scrolling to the section.

#### 1.5. Navigate to the Projects section

**File:** `specs/header-tabs/projects.spec.ts`

**Steps:**
  1. Load the homepage in a fresh browser context and locate the header "Projects" link.
    - expect: The Projects link is visible, keyboard reachable, and points to #projects.
  2. Click the "Projects" header tab.
    - expect: The URL hash is #projects.
    - expect: The Projects section is aligned into view.
    - expect: The section heading "Proof beats promises." is visible.
    - expect: Project filter controls remain usable after navigation.

#### 1.6. Navigate to the QA Lab section

**File:** `specs/header-tabs/qa-lab.spec.ts`

**Steps:**
  1. Load the homepage in a fresh browser context and locate the header "QA Lab" link.
    - expect: The QA Lab link is visible, keyboard reachable, and points to #qa-lab.
  2. Click the "QA Lab" header tab.
    - expect: The URL hash is #qa-lab.
    - expect: The QA Lab section is aligned into view.
    - expect: The section heading "Not just talk. Small experiments, real signals." is visible.
    - expect: QA Lab visual modules are rendered without clipping or horizontal overflow.

#### 1.7. Navigate to the Contact section from the header

**File:** `specs/header-tabs/contact.spec.ts`

**Steps:**
  1. Load the homepage in a fresh browser context and locate the header "Contact" link.
    - expect: The Contact link is visible, keyboard reachable, and points to #contact.
  2. Click the "Contact" header tab.
    - expect: The URL hash is #contact.
    - expect: The Contact section is aligned into view.
    - expect: The section heading "Let's build quality into every release." is visible.
    - expect: Contact actions and links are visible and remain keyboard accessible.

#### 1.8. Use every header tab through the mobile menu

**File:** `specs/header-tabs/mobile-menu.spec.ts`

**Steps:**
  1. Load the homepage at a 390px-wide viewport.
    - expect: The desktop header tabs are replaced by an accessible mobile menu control.
    - expect: The control is named "Open menu" and is keyboard reachable.
  2. Activate the "Open menu" button.
    - expect: The button changes to "Close menu" and exposes expanded state.
    - expect: The mobile menu displays About, Skills, Experience, Projects, QA Lab, and Contact links.
  3. Activate each mobile menu link one at a time in fresh page states: About, Skills, Experience, Projects, QA Lab, and Contact.
    - expect: Each selected link updates the URL to its matching hash: #about, #skills, #experience, #projects, #qa-lab, or #contact.
    - expect: The matching section heading is visible after navigation.
    - expect: The mobile menu closes after selection or is no longer obstructive.
    - expect: No horizontal overflow is present at the 390px viewport width.
  4. Reopen the mobile menu and press Escape.
    - expect: The menu closes.
    - expect: Focus and page interaction are restored.
    - expect: No unexpected navigation occurs.

#### 1.9. Verify supporting header controls alongside the tabs

**File:** `specs/header-tabs/header-controls.spec.ts`

**Steps:**
  1. Load the homepage in a fresh browser context and inspect the header controls.
    - expect: The theme control is present with an accessible name of "Toggle color theme".
    - expect: The "Let's talk" action points to #contact.
  2. Activate the "Let's talk" header action.
    - expect: The URL hash is #contact.
    - expect: The Contact section is aligned into view.
  3. Activate the "Toggle color theme" control.
    - expect: The color theme changes without changing the current route or selected section.
    - expect: Header text and controls remain readable with sufficient contrast.
    - expect: The navigation tabs remain available and functional after the theme change.

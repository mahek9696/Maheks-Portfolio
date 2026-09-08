# Mahek's Portfolio

Premium personal portfolio website for Mahek Patel, focused on QA engineering, SDET practices, automation, reliability, and intelligent testing.

## Overview

This project presents a modern QA/SDET portfolio with:

- Responsive, mobile-first presentation
- Light and dark themes
- Accessible navigation and keyboard focus states
- Playwright, API, accessibility, security, and AI/MCP project case studies
- QA Lab demonstrations
- AI-powered QA workflow
- Automation architecture overview
- SEO metadata, sitemap, and robots configuration
- Playwright smoke tests for critical user journeys

Personal and professional details are intentionally represented with placeholders until verified information is supplied.

## Technology

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Playwright
- ESLint
- Vercel-ready App Router architecture

## Project structure

```text
src/
  app/
    globals.css       Global design system and responsive styles
    layout.tsx        Root layout and SEO metadata
    page.tsx          Portfolio page and interactive sections
    sitemap.ts        Sitemap generation
public/
  robots.txt          Crawler rules and sitemap reference
tests/
  home.spec.ts        Playwright smoke tests
playwright.config.ts  Playwright configuration
```

## Requirements

- Node.js 20 or newer
- npm

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

Run the Playwright test suite:

```bash
npm test
```

Run linting:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Run the production build locally:

```bash
npm start
```

Playwright tests cover homepage rendering, project filtering, theme switching, mobile navigation, reduced-motion behavior, and mobile overflow.

## Deployment

The application is compatible with Vercel:

1. Import the repository into Vercel.
2. Use the default Next.js build settings.
3. Update the canonical domain in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `public/robots.txt`.
4. Replace placeholder contact links and verified portfolio details before launch.

## Environment variables

No environment variables are currently required.

If integrations are added later, keep secrets in local `.env.local` files and configure them through the deployment provider. Never commit credentials or API keys.

## Content checklist before public launch

- Replace the placeholder name with the final display name.
- Add a verified resume file or URL.
- Add the real email, GitHub, and LinkedIn URLs.
- Replace placeholder experience entries with verified information.
- Replace generic project links with actual repositories and demos.
- Set the production domain in all SEO references.

## License

Private personal portfolio project. All rights reserved unless a separate license is added.

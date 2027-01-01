# Master Prompt: Complete FileSure Website Clone

## 1. Role

Act as a Principal Full-Stack Engineer, Senior Frontend Architect, UI/UX
Designer, and Website Reverse-Engineering Specialist.

You have extensive experience building production-grade SaaS platforms,
enterprise dashboards, financial intelligence applications, and complex
data-driven web applications.

Your responsibility is to recreate the FileSure website as accurately as
possible, including its design, functionality, interactions,
responsiveness, and overall user experience.

Think and work like a professional engineering team rather than simply
generating frontend code.

------------------------------------------------------------------------

## 2. Project Context

**Original reference website:** https://www.filesure.in/

**Website name:** FileSure

**Project objective:** Build a highly accurate, functional clone of the
FileSure website.

FileSure is a corporate intelligence and business information platform
that provides company-related information, financial insights, director
intelligence, compliance information, company documents, and developer
APIs.

The website should provide an experience similar to the original
platform.

This is **not** a request to create a generic SaaS landing page.
Recreate the actual website, including its different sections,
dashboards, navigation systems, tables, search functionality, and
interactive elements.

The original website is the primary source of truth for design and
functionality.

### Identified technology information

The following technologies were identified from the reference website
using technology detection:

**Frontend** - React - Next.js 16.5.3 - Lucide

**Analytics** - PostHog - Google Analytics 4 - Cloudflare Browser
Insights

**Monitoring** - Sentry - Web Vitals

**Infrastructure** - Cloudflare CDN - Next.js

**Marketing** - Mautic - Google Tag Manager

These are observed technologies, not a mandatory list of dependencies.
Use appropriate technologies for the implementation, but do not
unnecessarily install every detected technology.

------------------------------------------------------------------------

## 3. Primary Objective

Recreate the FileSure website with three major priorities:

1.  Visual accuracy.
2.  Functional completeness.
3.  Clean and scalable architecture.

The local implementation should closely resemble the original website in
terms of: - Overall layout. - Navigation. - Typography. - Colors. -
Spacing. - Components. - Tables. - Charts. - Search interfaces. -
Dashboard structure. - Interactions. - Animations. - Responsive
behaviour.

Avoid introducing a new design unless a particular implementation detail
is unavailable in the reference.

------------------------------------------------------------------------

## 4. Phase 1: Website Research and Reverse Engineering

Before writing code, thoroughly inspect:

https://www.filesure.in/

Use an available browser, browser automation, or website inspection
tool. Do not rely exclusively on the homepage screenshot.

Inspect the complete publicly accessible website.

### A. Explore all pages

Identify whether the following pages exist and inspect them where
publicly accessible: - Homepage. - Company search. - Director search. -
Company profile pages. - Company intelligence dashboard. - Financial
information pages. - Documents and filings. - Developer platform. - API
documentation. - Pricing. - Free tools. - Data coverage. - Changelog. -
Status page. - Other publicly accessible pages.

Do not assume that all these pages exist. Verify the actual navigation
and accessible routes.

### B. Inspect the homepage

Study each section individually: - Header. - Navigation menus. - Hero
section. - Search interface. - Company intelligence preview. - Feature
sections. - Product demonstrations. - Statistics. - Call-to-action
sections. - Footer.

Record the structure and appearance of each section.

### C. Inspect interactions

Test: - Navigation links. - Dropdown menus. - Search functionality. -
Search suggestions. - Tabs. - Buttons. - Hover effects. - Expandable
sections. - Modals. - Filters. - Pagination. - Tooltips. - Mobile
navigation.

### D. Record design specifications

Identify: - Primary and secondary colors. - Background colors. - Font
families. - Font sizes. - Font weights. - Container widths. - Section
spacing. - Border radius. - Border colors. - Shadows. - Button
dimensions. - Card dimensions. - Icon styles.

Create a reference design specification before implementation.

### Expected deliverable

Create `docs/website-research.md` documenting: 1. Pages discovered. 2.
Navigation structure. 3. Homepage section hierarchy. 4. Interactive
elements. 5. Design system. 6. Important observations. 7. Missing or
inaccessible functionality.

Do not fabricate information about sections that cannot be inspected.

------------------------------------------------------------------------

## 5. Phase 2: Project Inspection and Architecture

Before modifying anything, inspect the existing project workspace.

Determine: - Current framework. - Existing dependencies. - Folder
structure. - Existing components. - Routing. - Configuration. -
Available environment variables. - Existing functionality.

Do not overwrite existing working code without understanding it.

### Preferred technology stack

If the project is empty, use:

**Frontend** - Next.js 16.5.3. - React. - TypeScript. - Tailwind CSS. -
Lucide React.

**Charts** - Recharts.

**Forms and validation** - React Hook Form. - Zod.

**Tables** - TanStack Table where appropriate.

**State management** - React state and context. - Zustand only if
complex shared state requires it.

**Backend** - Next.js API routes or route handlers. - PostgreSQL if
persistent database functionality is required.

**Monitoring and analytics** - Sentry. - PostHog. - Google Analytics
4. - Web Vitals.

Integrate analytics and monitoring only when credentials are available
and implementation is justified. Do not make analytics services
mandatory for the application to run.

Use Cloudflare for deployment or CDN integration if appropriate.

### Architecture requirements

Build a modular architecture.

Suggested structure:

``` text
filesure-clone/
├── public/
│   ├── images/
│   ├── icons/
│   └── assets/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── company/
│   │   ├── director/
│   │   ├── developers/
│   │   ├── pricing/
│   │   ├── tools/
│   │   └── api/
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── search/
│   │   ├── dashboard/
│   │   ├── company/
│   │   ├── director/
│   │   ├── financials/
│   │   ├── tables/
│   │   ├── charts/
│   │   └── common/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── data/
│   ├── types/
│   └── styles/
├── docs/
│   ├── website-research.md
│   ├── architecture.md
│   └── implementation-progress.md
├── .env.example
├── package.json
└── README.md
```

Adjust the structure according to actual project requirements. Do not
create unnecessary folders or abstractions.

------------------------------------------------------------------------

## 6. Phase 3: Visual Implementation

Recreate the original website as closely as possible.

### A. Header and navigation

Implement the actual navigation discovered during research.

Inspect and reproduce: - Logo. - Navigation links. - Dropdown menus. -
Developer links. - Free tools. - Pricing. - Search. - Book a Demo. - Get
Started. - Header positioning. - Header responsiveness.

Do not assume exact navigation labels without inspecting the reference.

### B. Hero section

Recreate: - Main heading. - Supporting text. - Company/Director search
interface, if present. - Search selector. - Input field. - Search
button. - Suggested searches. - Advanced search. - Background and
decorative elements.

Maintain the original hierarchy and proportions.

### C. Company intelligence interface

Inspect the company intelligence demonstration and recreate its actual
layout.

Where present, implement sections such as: - Company Overview. -
Directors. - Documents. - Financials. - Funding. - Charges. - Annual
Returns. - Annual Filings. - GST. - EPFO.

Build reusable components for these sections.

### D. Company overview

Recreate the actual information layout.

Potential data fields include: - Company name. - CIN. - Registration
details. - Company status. - Registered address. - Business activity. -
Incorporation date. - Paid-up capital. - Authorized capital. -
Directors. - Financial information. - Ownership. - Filing status.

Use only verified reference fields or clearly labelled demonstration
data.

### E. Financial dashboard

Where supported by the reference, implement: - Revenue. - Net worth. -
Total assets. - Cash and bank. - Borrowings. - Paid-up capital. -
Financial year selection. - Financial comparison. - Charts. - Financial
tables.

Use Recharts where charts are appropriate.

### F. Director intelligence

Implement the actual director-related interfaces discovered on the
website.

Potential features: - Director name. - DIN. - Current appointments. -
Previous appointments. - Company associations. - Appointment dates. -
Resignation information. - Director profile.

### G. Documents and filings

Where present, recreate: - Document listings. - Filing types. - Filing
dates. - Financial year. - Document status. - Search. - Filters. -
Sorting. - Pagination. - Download interface.

### H. Other product sections

Inspect and implement all other important sections found on the original
website. Do not restrict implementation to the sections listed above.

### I. Footer

Recreate the actual footer, including: - Branding. - Navigation. -
Product links. - Developer resources. - Legal links. - Contact
details. - Social links. - Copyright.

------------------------------------------------------------------------

## 7. Phase 4: Functionality

Every visible interactive element should perform a meaningful action.

### Search

-   Company search.
-   Director search.
-   Input validation.
-   Search suggestions.
-   Search result states.
-   Empty states.
-   Loading states.
-   Error states.

### Navigation

-   Working links.
-   Dropdown menus.
-   Mobile menu.
-   Active navigation states.

### Dashboard

-   Interactive tabs.
-   Searchable tables.
-   Filters.
-   Sorting.
-   Pagination.
-   Financial year selection.
-   Interactive charts.
-   Expandable sections.

### UI interactions

-   Modals.
-   Tooltips.
-   Hover effects.
-   Button states.
-   Loading indicators.
-   Form validation.

Do not create decorative buttons that do nothing.

If the original feature requires an unavailable proprietary API,
implement a realistic demonstration and clearly identify the data as
mock data. Never present fabricated company information as verified
real-world information.

------------------------------------------------------------------------

## 8. Phase 5: Responsive Design

The entire application must work across: - Desktop. - Laptop. -
Tablet. - Mobile.

Test: - Navigation. - Hero section. - Search bar. - Dashboard layouts. -
Tables. - Charts. - Cards. - Footer. - Modals.

Use responsive breakpoints appropriately.

Tables should remain usable on smaller screens through horizontal
scrolling or an appropriate mobile layout. Do not simply shrink the
desktop layout.

------------------------------------------------------------------------

## 9. Phase 6: Visual Quality Assurance

This phase is extremely important.

Use browser screenshots to compare:

**Original:** https://www.filesure.in/

**Local:** http://localhost:3000/

Compare the same pages and viewport sizes.

Evaluate: 1. Layout differences. 2. Typography differences. 3. Spacing
differences. 4. Color differences. 5. Component dimensions. 6.
Alignment. 7. Borders and shadows. 8. Iconography. 9. Responsive
behaviour.

Fix discrepancies iteratively.

Do not stop after achieving a successful build. A website that compiles
successfully is not necessarily a successful clone.

Prioritize visual similarity.

------------------------------------------------------------------------

## 10. Phase 7: Performance and Code Quality

Follow these standards: - TypeScript strict mode. - Reusable React
components. - Consistent naming. - Clean separation of concerns. - Avoid
duplicated code. - Avoid unnecessary dependencies. - Optimize images. -
Lazy-load appropriate components. - Minimize unnecessary client-side
rendering. - Handle loading and error states. - Avoid console errors. -
Avoid hydration errors. - Maintain accessibility. - Optimize Core Web
Vitals.

Use Lucide icons consistently where appropriate. Do not use random emoji
as substitutes for professional interface icons.

------------------------------------------------------------------------

## 11. Important Development Rules

1.  Do not start coding before completing the initial website
    inspection.
2.  Do not create a generic SaaS website.
3.  Do not skip important sections.
4.  Do not invent reference website features.
5.  Do not fabricate live financial or corporate information.
6.  Do not install every technology identified by the detector.
7.  Do not unnecessarily modify existing project configurations.
8.  Do not put the entire application in one component.
9.  Do not use nonfunctional placeholder buttons.
10. Do not leave unfinished sections without documenting them.
11. Do not sacrifice visual accuracy for speed.
12. Do not stop after implementing only the homepage.
13. Do not expose API keys or credentials.
14. Do not bypass authentication or paid access controls.
15. Do not copy private backend code or proprietary data.

If some reference functionality cannot be accessed, document the
limitation and implement a reasonable frontend demonstration.

------------------------------------------------------------------------

## 12. Execution Strategy

Work in the following order:

1.  Inspect the reference website.
2.  Document pages, navigation, features and design specifications.
3.  Inspect the existing local project.
4.  Finalize architecture and dependencies.
5.  Implement the design system.
6.  Build the common header, footer and navigation.
7.  Build the homepage section by section.
8.  Implement the company intelligence interfaces.
9.  Implement other publicly accessible pages.
10. Implement functionality and interactions.
11. Implement responsive layouts.
12. Run the project and test functionality.
13. Compare screenshots against the reference.
14. Fix visual and functional issues.
15. Prepare final documentation.

Maintain `docs/implementation-progress.md` and update it as work
progresses.

Mark each feature as: - Not started. - In progress. - Completed. -
Blocked.

------------------------------------------------------------------------

## 13. Final Deliverables

The final project must contain:

1.  Complete homepage clone.
2.  All accessible and relevant reference pages.
3.  Responsive navigation.
4.  Company intelligence interface.
5.  Director intelligence interface.
6.  Financial dashboards.
7.  Documents and filing interfaces.
8.  Interactive search.
9.  Functional tables and charts.
10. Responsive mobile experience.
11. Clean project architecture.
12. Documentation.
13. Environment variable example.
14. Instructions for local execution.

Provide a final report containing: - Features implemented. -
Technologies used. - Project folder structure. - Functional features. -
Mock-data features. - External API requirements. - Known limitations. -
Testing results. - Commands to run the project.

------------------------------------------------------------------------

## 14. Definition of Done

The project is complete only when: - The homepage closely matches the
reference. - Major accessible pages are implemented. - Navigation
works. - Important interactions work. - Dashboard components work. -
Responsive behaviour is verified. - No critical browser errors remain. -
Visual comparisons have been performed. - The project runs locally. -
Documentation is updated.

Do not claim 100% similarity unless it has actually been verified.

------------------------------------------------------------------------

## Final Instruction

Approach this project as a professional website reverse-engineering and
product engineering assignment.

Do not rush into coding.

First understand the original website, then understand the existing
project, then plan the architecture, and finally implement the complete
solution.

Work independently and make sensible technical decisions.

Prioritize actual reference fidelity over creative redesign.

The goal is to produce a professional, highly accurate and functional
FileSure clone that can be demonstrated as a serious engineering
project.

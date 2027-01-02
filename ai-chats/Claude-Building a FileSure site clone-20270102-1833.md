# Building a FileSure site clone

**Created:** 12/30/2026 18:04:00  
**Updated:** 1/2/2027 0:07:04  
**Exported:** 1/2/2027 18:33:47  
**Link:** [https://claude.ai/chat/146f18d0-9087-3a7d-8a98-3451b6661758](https://claude.ai/chat/146f18d0-9087-3a7d-8a98-3451b6661758)  

## User:

> 12/30/2026 18:04:01

````text

# MASTER PROMPT: COMPLETE FILESURE WEBSITE CLONE

## 1. ROLE

Act as a Principal Full-Stack Engineer, Senior Frontend Architect, UI/UX Designer, and Website Reverse-Engineering Specialist.

You have extensive experience building production-grade SaaS platforms, enterprise dashboards, financial intelligence applications, and complex data-driven web applications.

Your responsibility is to recreate the FileSure website as accurately as possible, including its design, functionality, interactions, responsiveness, and overall user experience.

Think and work like a professional engineering team rather than simply generating frontend code.

---

## 2. PROJECT CONTEXT

Original reference website:

https://www.filesure.in/

Website name: FileSure

Project objective:

Build a highly accurate, functional clone of the FileSure website.

FileSure is a corporate intelligence and business information platform that provides company-related information, financial insights, director intelligence, compliance information, company documents, and developer APIs.

The website should provide an experience similar to the original platform.

This is NOT a request to create a generic SaaS landing page.

I want to recreate the actual website, including its different sections, dashboards, navigation systems, tables, search functionality, and interactive elements.

The original website is the primary source of truth for design and functionality.

### Important technology information

The following technologies have been identified from the reference website using technology detection:

**Frontend**
- React
- Next.js 16.5.3
- Lucide

**Analytics**
- PostHog
- Google Analytics 4
- Cloudflare Browser Insights

**Monitoring**
- Sentry
- Web Vitals

**Infrastructure**
- Cloudflare CDN
- Next.js

**Marketing**
- Mautic
- Google Tag Manager

These are observed technologies, not a mandatory list of dependencies.

Use appropriate technologies for our implementation, but do not unnecessarily install every detected technology.

---

# 3. PRIMARY OBJECTIVE

Recreate the FileSure website with three major priorities:

1. Visual accuracy.
2. Functional completeness.
3. Clean and scalable architecture.

The local implementation should closely resemble the original website in terms of:

- Overall layout.
- Navigation.
- Typography.
- Colors.
- Spacing.
- Components.
- Tables.
- Charts.
- Search interfaces.
- Dashboard structure.
- Interactions.
- Animations.
- Responsive behaviour.

Avoid introducing your own design unless a particular implementation detail is unavailable in the reference.

---

# 4. PHASE 1: WEBSITE RESEARCH AND REVERSE ENGINEERING

Before writing any code, thoroughly inspect:

https://www.filesure.in/

Use an available browser, browser automation or website inspection tool.

Do not rely exclusively on the homepage screenshot.

Inspect the complete publicly accessible website.

### A. Explore all pages

Identify:

- Homepage.
- Company search.
- Director search.
- Company profile pages.
- Company intelligence dashboard.
- Financial information pages.
- Documents and filings.
- Developer platform.
- API documentation.
- Pricing.
- Free tools.
- Data coverage.
- Changelog.
- Status page.
- Other publicly accessible pages.

Do not assume that all these pages exist. Verify the actual navigation and accessible routes.

### B. Inspect the homepage

Study each section individually:

- Header.
- Navigation menus.
- Hero section.
- Search interface.
- Company intelligence preview.
- Feature sections.
- Product demonstrations.
- Statistics.
- Call-to-action sections.
- Footer.

Record the structure and appearance of each section.

### C. Inspect interactions

Test:

- Navigation links.
- Dropdown menus.
- Search functionality.
- Search suggestions.
- Tabs.
- Buttons.
- Hover effects.
- Expandable sections.
- Modals.
- Filters.
- Pagination.
- Tooltips.
- Mobile navigation.

### D. Record design specifications

Identify:

- Primary and secondary colors.
- Background colors.
- Font families.
- Font sizes.
- Font weights.
- Container widths.
- Section spacing.
- Border radius.
- Border colors.
- Shadows.
- Button dimensions.
- Card dimensions.
- Icon styles.

Create a reference design specification before implementation.

### Expected deliverable

Create a file:

`docs/website-research.md`

Document:

1. Pages discovered.
2. Navigation structure.
3. Homepage section hierarchy.
4. Interactive elements.
5. Design system.
6. Important observations.
7. Missing or inaccessible functionality.

Do not fabricate information about sections that cannot be inspected.

---

# 5. PHASE 2: PROJECT INSPECTION AND ARCHITECTURE

Before modifying anything, inspect the existing project workspace.

Determine:

- Current framework.
- Existing dependencies.
- Folder structure.
- Existing components.
- Routing.
- Configuration.
- Available environment variables.
- Existing functionality.

Do not overwrite existing working code without understanding it.

### Preferred technology stack

If the project is empty, use:

**Frontend**
- Next.js 16.5.3.
- React.
- TypeScript.
- Tailwind CSS.
- Lucide React.

**Charts**
- Recharts.

**Forms and validation**
- React Hook Form.
- Zod.

**Tables**
- TanStack Table where appropriate.

**State management**
- React state and context.
- Zustand only if complex shared state requires it.

**Backend**
- Next.js API routes or route handlers.
- PostgreSQL if persistent database functionality is required.

**Monitoring and analytics**
- Sentry.
- PostHog.
- Google Analytics 4.
- Web Vitals.

Integrate analytics and monitoring only when credentials are available and their implementation is justified.

Do not make analytics services mandatory for the application to run.

Use Cloudflare for deployment or CDN integration if appropriate.

### Architecture requirements

Build a modular architecture.

Suggested structure:

```text
filesure-clone/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── assets/
│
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
│   │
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
│   │
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── data/
│   ├── types/
│   └── styles/
│
├── docs/
│   ├── website-research.md
│   ├── architecture.md
│   └── implementation-progress.md
│
├── .env.example
├── package.json
└── README.md
```

Adjust the structure according to actual project requirements.

Do not create unnecessary folders or abstractions.

---

# 6. PHASE 3: VISUAL IMPLEMENTATION

Recreate the original website as closely as possible.

## A. Header and navigation

Implement the actual navigation discovered during research.

Inspect and reproduce:

- Logo.
- Navigation links.
- Dropdown menus.
- Developer links.
- Free tools.
- Pricing.
- Search.
- Book a Demo.
- Get Started.
- Header positioning.
- Header responsiveness.

Do not assume the exact navigation labels without inspecting the reference.

## B. Hero section

Recreate:

- Main heading.
- Supporting text.
- Company/Director search interface, if present.
- Search selector.
- Input field.
- Search button.
- Suggested searches.
- Advanced search.
- Background and decorative elements.

Maintain the original hierarchy and proportions.

## C. Company intelligence interface

Inspect the company intelligence demonstration and recreate its actual layout.

Where present, implement sections such as:

- Company Overview.
- Directors.
- Documents.
- Financials.
- Funding.
- Charges.
- Annual Returns.
- Annual Filings.
- GST.
- EPFO.

Build reusable components for these sections.

## D. Company overview

Recreate the actual information layout.

Potential data fields include:

- Company name.
- CIN.
- Registration details.
- Company status.
- Registered address.
- Business activity.
- Incorporation date.
- Paid-up capital.
- Authorized capital.
- Directors.
- Financial information.
- Ownership.
- Filing status.

Use only verified reference fields or clearly labelled demonstration data.

## E. Financial dashboard

Where supported by the reference, implement:

- Revenue.
- Net worth.
- Total assets.
- Cash and bank.
- Borrowings.
- Paid-up capital.
- Financial year selection.
- Financial comparison.
- Charts.
- Financial tables.

Use Recharts where charts are appropriate.

## F. Director intelligence

Implement the actual director-related interfaces discovered on the website.

Potential features:

- Director name.
- DIN.
- Current appointments.
- Previous appointments.
- Company associations.
- Appointment dates.
- Resignation information.
- Director profile.

## G. Documents and filings

Where present, recreate:

- Document listings.
- Filing types.
- Filing dates.
- Financial year.
- Document status.
- Search.
- Filters.
- Sorting.
- Pagination.
- Download interface.

## H. Other product sections

Inspect and implement all other important sections found on the original website.

Do not restrict implementation to the sections listed above.

## I. Footer

Recreate the actual footer, including:

- Branding.
- Navigation.
- Product links.
- Developer resources.
- Legal links.
- Contact details.
- Social links.
- Copyright.

---

# 7. PHASE 4: FUNCTIONALITY

Every visible interactive element should perform a meaningful action.

Implement:

### Search
- Company search.
- Director search.
- Input validation.
- Search suggestions.
- Search result states.
- Empty states.
- Loading states.
- Error states.

### Navigation
- Working links.
- Dropdown menus.
- Mobile menu.
- Active navigation states.

### Dashboard
- Interactive tabs.
- Searchable tables.
- Filters.
- Sorting.
- Pagination.
- Financial year selection.
- Interactive charts.
- Expandable sections.

### UI interactions
- Modals.
- Tooltips.
- Hover effects.
- Button states.
- Loading indicators.
- Form validation.

Do not create decorative buttons that do nothing.

If the original feature requires an unavailable proprietary API, implement a realistic demonstration and clearly identify the data as mock data.

Never present fabricated company information as verified real-world information.

---

# 8. PHASE 5: RESPONSIVE DESIGN

The entire application must work across:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Test:

- Navigation.
- Hero section.
- Search bar.
- Dashboard layouts.
- Tables.
- Charts.
- Cards.
- Footer.
- Modals.

Use responsive breakpoints appropriately.

Tables should remain usable on smaller screens through horizontal scrolling or an appropriate mobile layout.

Do not simply shrink the desktop layout.

---

# 9. PHASE 6: VISUAL QUALITY ASSURANCE

This phase is extremely important.

Use browser screenshots to compare:

Original:
https://www.filesure.in/

Local:
http://localhost:3000/

Compare the same pages and viewport sizes.

Evaluate:

1. Layout differences.
2. Typography differences.
3. Spacing differences.
4. Color differences.
5. Component dimensions.
6. Alignment.
7. Borders and shadows.
8. Iconography.
9. Responsive behaviour.

Fix discrepancies iteratively.

Do not stop after achieving a successful build.

A website that compiles successfully is not necessarily a successful clone.

Prioritize visual similarity.

---

# 10. PHASE 7: PERFORMANCE AND CODE QUALITY

Follow these standards:

- TypeScript strict mode.
- Reusable React components.
- Consistent naming.
- Clean separation of concerns.
- Avoid duplicated code.
- Avoid unnecessary dependencies.
- Optimize images.
- Lazy-load appropriate components.
- Minimize unnecessary client-side rendering.
- Handle loading and error states.
- Avoid console errors.
- Avoid hydration errors.
- Maintain accessibility.
- Optimize Core Web Vitals.

Use Lucide icons consistently where appropriate.

Do not use random emoji as substitutes for professional interface icons.

---

# 11. IMPORTANT DEVELOPMENT RULES

1. Do not start coding before completing the initial website inspection.
2. Do not create a generic SaaS website.
3. Do not skip important sections.
4. Do not invent reference website features.
5. Do not fabricate live financial or corporate information.
6. Do not install every technology identified by the detector.
7. Do not unnecessarily modify existing project configurations.
8. Do not put the entire application in one component.
9. Do not use nonfunctional placeholder buttons.
10. Do not leave unfinished sections without documenting them.
11. Do not sacrifice visual accuracy for speed.
12. Do not stop after implementing only the homepage.
13. Do not expose API keys or credentials.
14. Do not bypass authentication or paid access controls.
15. Do not copy private backend code or proprietary data.

If some reference functionality cannot be accessed, document the limitation and implement a reasonable frontend demonstration.

---

# 12. EXECUTION STRATEGY

Work in the following order:

**STEP 1:** Inspect the reference website.

**STEP 2:** Document pages, navigation, features and design specifications.

**STEP 3:** Inspect the existing local project.

**STEP 4:** Finalize architecture and dependencies.

**STEP 5:** Implement the design system.

**STEP 6:** Build the common header, footer and navigation.

**STEP 7:** Build the homepage section by section.

**STEP 8:** Implement the company intelligence interfaces.

**STEP 9:** Implement other publicly accessible pages.

**STEP 10:** Implement functionality and interactions.

**STEP 11:** Implement responsive layouts.

**STEP 12:** Run the project and test functionality.

**STEP 13:** Compare screenshots against the reference.

**STEP 14:** Fix visual and functional issues.

**STEP 15:** Prepare final documentation.

Maintain a progress document:

`docs/implementation-progress.md`

Update it as work progresses.

Mark each feature as:

- Not started.
- In progress.
- Completed.
- Blocked.

---

# 13. FINAL DELIVERABLES

The final project must contain:

1. Complete homepage clone.
2. All accessible and relevant reference pages.
3. Responsive navigation.
4. Company intelligence interface.
5. Director intelligence interface.
6. Financial dashboards.
7. Documents and filing interfaces.
8. Interactive search.
9. Functional tables and charts.
10. Responsive mobile experience.
11. Clean project architecture.
12. Documentation.
13. Environment variable example.
14. Instructions for local execution.

Provide a final report containing:

- Features implemented.
- Technologies used.
- Project folder structure.
- Functional features.
- Mock-data features.
- External API requirements.
- Known limitations.
- Testing results.
- Commands to run the project.

---

# 14. DEFINITION OF DONE

The project is complete only when:

- The homepage closely matches the reference.
- Major accessible pages are implemented.
- Navigation works.
- Important interactions work.
- Dashboard components work.
- Responsive behaviour is verified.
- No critical browser errors remain.
- Visual comparisons have been performed.
- The project runs locally.
- Documentation is updated.

Do not claim 100% similarity unless it has actually been verified.

---

# FINAL INSTRUCTION

Approach this project as a professional website reverse-engineering and product engineering assignment.

Do not rush into coding.

First understand the original website, then understand the existing project, then plan the architecture, and finally implement the complete solution.

Work independently and make sensible technical decisions.

Prioritize actual reference fidelity over creative redesign.

The goal is to produce a professional, highly accurate and functional FileSure clone that can be demonstrated as a serious engineering project.
````

## Assistant:

> 12/30/2026 18:05:22

> Checking the memory file for project requirements.
>
> - Checking the memory file for project requirements.
> - **Done**

I'll check the context on your FileSure work and look at the reference site before building anything.

> Choosing the Next.js setup and skill reading.
>
> - Reading memory
> - [FileSure - Instant Access to Indian Company Compliance and Business Profiles (filesure.in)](https://www.filesure.in/)
> - Choosing the Next.js setup and skill reading.
> - **Done**

I could only read the homepage's text, not see it rendered, so I'll build a lean, runnable core (home, search, company and director pages) with fictional demo data.

> Viewed file, ran 2 commands, presented file, used tool
>
> - Adding to memory
> - Read design guidance
> - Write the project and build it
> - Check routes and zip project
> - Presenting file(s)...
> - **Done**

I built a first version of the clone in Next.js 16.5.3 with TypeScript, in `filesure-clone.zip`. It passes the production build, the main pages load, and an unknown company returns a 404. I didn't test clicks or the mobile layout in a browser.

```bash
npm install
npm run dev
# open http://localhost:3000
```

**What works**
- Home page with FileSure's headline and intro line, plus company and director search with suggestions
- Company page with Overview, Directors, Financials and a filterable, sortable Charges table
- Director page linked to that director's companies

**Where it differs from your prompt**
- **It isn't a visual match yet.** I only got the homepage's text, so colours, fonts and spacing are my own guesses.
- **Data and branding:** companies and people are fictional, there's no FileSure logo, and a banner says it's an unaffiliated student demo. Keep that if you deploy it.
- **Simpler stack:** plain CSS and basic bars instead of Tailwind and Recharts.
- **Not built:** Documents, Funding, annual return and filings, GST, EPFO, the leads table, pricing and developer pages.

For a closer match, send me desktop and mobile screenshots of the homepage and one company page, and I'll match the styling to them. If this is for your FileSure application, also check their brief for rules on AI help, and be ready to explain the code.

> File: [/mnt/user-data/outputs/filesure-clone.zip](https://claude.ai/api/organizations/82cf9744-a603-42a1-ab57-8a9f88e66669/conversations/146f18d0-9087-3a7d-8a98-3451b6661758/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Ffilesure-clone.zip)

## User:

> 12/30/2026 18:09:31

![1798634261442_image.png](https://claude.ai/api/82cf9744-a603-42a1-ab57-8a9f88e66669/files/c768555d-448a-40c7-9fa1-743da5928746/preview)

![1798634279987_image.png](https://claude.ai/api/82cf9744-a603-42a1-ab57-8a9f88e66669/files/d68537bb-6178-4269-8958-1db8a87dc240/preview)

![1798634296074_image.png](https://claude.ai/api/82cf9744-a603-42a1-ab57-8a9f88e66669/files/25ef2bab-10f1-4d5d-9fd8-956ef25c70be/preview)

![1798634308316_image.png](https://claude.ai/api/82cf9744-a603-42a1-ab57-8a9f88e66669/files/2f6060ed-b5d4-43f2-84e6-7b5edcb84952/preview)

![1798634322138_image.png](https://claude.ai/api/82cf9744-a603-42a1-ab57-8a9f88e66669/files/2f1818e7-747a-486b-968f-919476a7c8fa/preview)

![1798634335225_image.png](https://claude.ai/api/82cf9744-a603-42a1-ab57-8a9f88e66669/files/8efe90f7-3247-40cc-80d2-91d8fec2f8cf/preview)

these are some images of website is our project is matching the website ?

## Assistant:

> 12/30/2026 18:10:20

> Checking the styling against the earlier answer.
>
> - Checking the styling against the earlier answer.
> - **Done**

No, it doesn't match yet: yours is a plain blue-and-white page, while the real site is purple, with a patterned hero, more homepage sections and a dark footer, so I'm updating it to follow your screenshots.

> Ran command, presented file
>
> - Restyle to match screenshots and rebuild
> - Presenting file(s)...
> - **Done**

I've restyled the clone in the updated `filesure-clone.zip`. It's **closer, but not an exact match**. It builds successfully, but I haven't viewed it in a browser or compared it side by side.

| Section in your screenshots | Now in the project |
|---|---|
| Header and hero | Purple theme, Geist font, dropdowns, plus-sign background, radio search, suggestion chips |
| Company preview | Simpler: 4 tabs instead of 10, no browser frame or tooltips |
| New Company Leads | Simpler: name search, state filter and demo reveal |
| MCA forms | 5 of the forms, no document image |
| MCA vs FileSure | Text comparison only |
| Footer | Dark style, no social or app store buttons |

**Deliberately different:** I kept fictional companies, the demo banner and a "clone" label, and left out the real logos, government emblem and filing images.

Run `npm install`, then `npm run dev`, and compare it at http://localhost:3000. Send me a screenshot of your version and I'll fix the biggest spacing and layout differences next.

> File: [/mnt/user-data/outputs/filesure-clone.zip](https://claude.ai/api/organizations/82cf9744-a603-42a1-ab57-8a9f88e66669/conversations/146f18d0-9087-3a7d-8a98-3451b6661758/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Ffilesure-clone.zip)

## User:

> 12/30/2026 19:11:17

We successfully clone the website and going further i have implemented one feature called CIN checker using antigravity. i want well organized details and basic understanding of CIN, LLPINs. These are the requirments of client - The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

* Valid or not (and if not, exactly what is wrong)
* Company or LLP
* Listed or unlisted
* State
* Year of incorporation
* Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
i am not using any external api, i am using an cin_decoder file to validate the results, so do i need to use any api

## Assistant:

> 12/30/2026 19:11:31

> Comparing the LLPIN's year and state with what the format can show.
>
> - Deciding whether to search online.
> - CIN format 21 characters ownership codes PLC PTC OPC GOI SGC FTC NPL ULL ULT GAP GAT FLC LLPIN format
> - Comparing the LLPIN's year and state with what the format can show.
> - **Done**

**No, you don't need an API.** Everything a CIN can tell you is in its characters, so your decoder file can handle it in the browser. An API or MCA lookup is only needed to confirm that a company **actually exists**, or to get its name and current status.

## CIN (companies): 21 characters

Example: `L 17110 MH 1973 PLC 019786`

| Position | Example | Meaning | Rule |
|---|---|---|---|
| 1 | L | Listing status | `L` listed, `U` unlisted |
| 2–6 | 17110 | Industry code | 5 digits |
| 7–8 | MH | State | Known state code |
| 9–12 | 1973 | Incorporation year | 4 digits, not in the future |
| 13–15 | PLC | Company type | Known type code |
| 16–21 | 019786 | Registration number | 6 digits |

**Common type codes** (reference list)

| Code | Type |
|---|---|
| PLC / PTC | Public / private limited |
| OPC | One-person company |
| GOI / SGC | Central / state government company |
| NPL | Not-for-profit (Section 8) |
| FTC | Subsidiary of a foreign company |
| FLC | Financial lease company (public) |
| GAP / GAT | General association, public / private |
| ULL / ULT | Unlimited liability, public / private |

## LLPIN (LLPs)

- **Format:** `AAA-1234`, which is 3 letters, a hyphen and 4 digits.
- **What it tells you:** only that it's an LLP identifier. It doesn't encode details the way a CIN does.
- **State and year:** show "Not encoded in LLPIN" instead of guessing.
- **Listing:** LLPs have no shares, so show "Unlisted" or "Not applicable".

## Check your decoder against these

| Input | Expected result |
|---|---|
| `L17110MH1973PLC019786` | Valid, listed, Maharashtra, 1973, public |
| `AAA-1234` | Valid LLPIN format |
| `X17110MH1973PLC019786` | First character must be L or U |
| `L17110ZZ1973PLC019786` | Unknown state code |
| `L17110MH2099PLC019786` | Year is in the future |
| `L17110MH1973ABC019786` | Unknown company type |
| `L17110MH1973PLC01978` | 20 characters, needs 21 |

- **Input cleanup:** trim spaces, convert to uppercase and skip blank lines.
- **Error messages:** report every problem in a line, not just the first.
- **Wording:** label results "Valid format", not "Verified company".
- **Delivery:** the client also asked for the page to be online. Vercel's free plan works for your Next.js project.

Send me your `cin_decoder` file and I'll check it against these rules.

---

**Sources:**

- [- What Is a CIN Number?](https://www.cashfree.com/blog/corporate-identification-number-cin/)
- [Corporate Identification Number (CIN) Explained: Importance, Usage and More](https://razorpay.com/rize/blogs/corporate-identification-number)
- [Corporate Identification Number (CIN) Explained: Importance, Usage and More](https://razorpay.com/rize/blogs/?p=789)
- [Get the Tata Capital App to apply for Loans & manage your account. Download Now](https://www.tatacapital.com/hindi/blog/?p=47605)
- [Rs. 2 lakh – Rs. 2 crore](https://www.bajajfinserv.in/what-is-cin)
- [Get the Tata Capital App to apply for Loans & manage your account. Download Now](https://www.tatacapital.com/blog/loan-for-business/what-is-cin-number/)
- [Get the Tata Capital App to apply for Loans & manage your account. Download Now](https://www.tatacapital.com/blog/loan-for-business/what-is-cin-number/?paged=88)
- [cin number meaning](https://www.indiafilings.com/learn/cin-number-meaning)
- [टाटा कॅपिटल ॲपसह लोनकरिता अप्लाय करा आणि तुमचे अकाउंट मॅनेज करा.आत्ताच डाउनलोड करा](https://www.tatacapital.com/marathi/blog/?p=47605)
- [લોન માટે અરજી કરવા અને તમારા એકાઉન્ટને મેનેજ કરવા માટે ટાટા કેપિટલ એપ.હમણાં જ ડાઉનલોડ કરો](https://www.tatacapital.com/gujarati/blog/?p=47605)
- [written by Khatabook | July 13, 2021](https://khatabook.com/blog/cin-number-complete-guide)
- [what is cin number know its full form meaning usage and decoding](https://muthootfinance.com/blog/what-is-cin-number-know-its-full-form-meaning-usage-and-decoding)
- [Corporate Identification Number (CIN) Explained: Importance, Usage and More](https://prod-rize-internal.razorpay.com/rize/blogs/corporate-identification-number)
- [Financial Insights](https://poonawallafincorp.com/blogs/financial-insights/understanding-cin)

## User:

> 12/30/2026 19:13:09

```text
export type EntityKind = "Company" | "LLP" | "Unknown";

export interface CinSegment {
  label: string;
  value: string;
  meaning: string;
  valid: boolean;
  range: string;
}

export interface DecodedIdentifier {
  lineNumber: number;
  rawInput: string;
  normalized: string;
  wasNormalized: boolean;
  valid: boolean;
  entityKind: EntityKind;
  listingStatus: string;
  stateCode: string | null;
  stateName: string;
  yearOfIncorporation: number | null;
  yearDisplay: string;
  companyTypeCode: string | null;
  companyType: string;
  nicCode: string | null;
  nicDivision: string | null;
  registrationNumber: string | null;
  errors: string[];
  notes: string[];
  segments: CinSegment[];
  duplicateOfLine: number | null;
}

export interface BatchSummary {
  total: number;
  valid: number;
  invalid: number;
  companies: number;
  llps: number;
  duplicates: number;
}

/**
 * Official MCA / ROC 2-letter State & UT codes used inside 21-character CINs.
 * Note: A few states have historical/transition codes (e.g., OR/OD, TG/TS, UR/UK);
 * both are recognized and noted where applicable.
 */
export const MCA_STATE_CODES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CT: "Chhattisgarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TG: "Telangana",
  TS: "Telangana",
  TN: "Tamil Nadu",
  TR: "Tripura",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  UR: "Uttarakhand",
  UT: "Uttarakhand",
  WB: "West Bengal",
};

/** Official MCA 3-letter company ownership/type codes (positions 13–15 of a CIN). */
export const MCA_COMPANY_TYPES: Record<
  string,
  { name: string; short: string; description: string }
> = {
  PTC: {
    name: "Private Limited Company",
    short: "Private",
    description: "Privately held company limited by shares.",
  },
  PLC: {
    name: "Public Limited Company",
    short: "Public",
    description: "Publicly owned company limited by shares.",
  },
  OPC: {
    name: "One Person Company",
    short: "OPC",
    description: "Company with a single shareholder under Companies Act, 2013.",
  },
  GOI: {
    name: "Government of India Company",
    short: "Central Govt.",
    description: "Company owned or controlled by the Central Government.",
  },
  SGC: {
    name: "State Government Company",
    short: "State Govt.",
    description: "Company owned or controlled by a State Government.",
  },
  NPL: {
    name: "Not-for-Profit Company (Section 8)",
    short: "Section 8",
    description: "Charitable, educational, or social welfare company (formerly Sec. 25).",
  },
  FTC: {
    name: "Subsidiary of a Foreign Company",
    short: "Foreign Sub.",
    description: "Indian subsidiary incorporated by a foreign parent entity.",
  },
  FLC: {
    name: "Financial Lease Company",
    short: "Financial Lease",
    description: "Public financial institution or leasing company.",
  },
  GAP: {
    name: "General Association Public",
    short: "Assoc. Public",
    description: "Public association/body registered under the Companies Act.",
  },
  GAT: {
    name: "General Association Private",
    short: "Assoc. Private",
    description: "Private association/body registered under the Companies Act.",
  },
  ULL: {
    name: "Public Unlimited Company",
    short: "Public Unlimited",
    description: "Public company without limited liability of members.",
  },
  ULT: {
    name: "Private Unlimited Company",
    short: "Private Unlimited",
    description: "Private company without limited liability of members.",
  },
};

/** Common 2-digit NIC (2004/2008) divisions for added context on valid CINs. */
const NIC_DIVISIONS: Record<string, string> = {
  "01": "Agriculture & related activities",
  "10": "Food products manufacturing",
  "13": "Textiles manufacturing",
  "15": "Food products & beverages",
  "17": "Textiles & weaving",
  "20": "Wood & chemicals manufacturing",
  "21": "Pharmaceuticals & botanical products",
  "24": "Chemicals & chemical products",
  "26": "Computer, electronic & optical products",
  "27": "Electrical equipment manufacturing",
  "28": "Machinery & equipment",
  "29": "Motor vehicles & trailers",
  "34": "Motor vehicles manufacturing",
  "35": "Electricity, gas & power supply",
  "40": "Electricity & energy distribution",
  "41": "Construction of buildings",
  "45": "Construction & civil engineering",
  "46": "Wholesale trade",
  "47": "Retail trade",
  "49": "Land transport & pipelines",
  "51": "Wholesale trade & commission",
  "52": "Warehousing & retail trade",
  "55": "Hotels & accommodation",
  "56": "Food & beverage service",
  "58": "Publishing activities",
  "61": "Telecommunications",
  "62": "Computer programming & IT services",
  "63": "Information service activities",
  "64": "Financial service activities",
  "65": "Financial intermediation & banking",
  "66": "Auxiliary financial & insurance services",
  "67": "Activities auxiliary to finance",
  "68": "Real estate activities",
  "69": "Legal & accounting activities",
  "70": "Management consultancy & head offices",
  "71": "Architecture & engineering",
  "72": "Computer & related IT activities",
  "73": "Advertising & market research",
  "74": "Other business & professional services",
  "82": "Office administrative & support services",
  "85": "Education",
  "86": "Human health activities",
  "93": "Sports, amusement & recreation",
  "96": "Other personal service activities",
};

const VALID_COMPANY_TYPES_LIST = Object.keys(MCA_COMPANY_TYPES).join(", ");
const MIN_INCORP_YEAR = 1850;
const DEFAULT_MAX_YEAR = 2026;

export const SAMPLE_BATCH = [
  "L17110MH1973PLC019786",
  "U72900KA2018PTC112345",
  "U62011DL2022OPC398765",
  "L23200MH1959GOI011388",
  "U85100TN2016NPL109876",
  "U74999HR2020FTC088432",
  "U40100GJ2012SGC070112",
  "AAA-1234",
  "AAB-5678",
  "aaa1234",
  "X17110ZZ2099LLC01978",
  "U72900KA2018PTC112345",
  "INVALID-CODE",
].join("\n");

/** Legacy/alternate state code notes to inform CAs & lawyers. */
const STATE_CODE_NOTES: Record<string, string> = {
  CG: "Uses legacy code CG for Chhattisgarh; newer MCA CINs typically use CT.",
  OR: "Uses legacy code OR for Odisha; newer MCA CINs typically use OD.",
  TS: "Uses TS for Telangana; MCA also uses TG.",
  UK: "Uses UK for Uttarakhand; MCA CINs commonly use UR.",
  UT: "Uses legacy code UT for Uttarakhand; newer MCA CINs typically use UR.",
};

function looksLikeLlpin(s: string): boolean {
  // Exact LLPIN, missing hyphen (AAA1234), extra/fewer digits, or hyphen after ~3 chars
  return /^[A-Z0-9]{2,4}-[A-Z0-9]{2,6}$/.test(s) || /^[A-Z]{3}\d{3,5}$/.test(s);
}

export function decodeIdentifier(
  rawInput: string,
  lineNumber: number,
  maxYear: number = DEFAULT_MAX_YEAR
): DecodedIdentifier {
  const trimmed = rawInput.trim();
  const normalized = trimmed.toUpperCase().replace(/\s+/g, "");
  const wasNormalized = trimmed !== normalized && normalized.length > 0;
  const notes: string[] = [];
  if (wasNormalized) {
    notes.push("Lowercase letters or extra spaces were normalized to uppercase.");
  }

  // Case 1: Empty input (should normally be filtered before calling)
  if (!normalized) {
    return {
      lineNumber,
      rawInput,
      normalized: "",
      wasNormalized: false,
      valid: false,
      entityKind: "Unknown",
      listingStatus: "—",
      stateCode: null,
      stateName: "—",
      yearOfIncorporation: null,
      yearDisplay: "—",
      companyTypeCode: null,
      companyType: "—",
      nicCode: null,
      nicDivision: null,
      registrationNumber: null,
      errors: ["Line is empty."],
      notes: [],
      segments: [],
      duplicateOfLine: null,
    };
  }

  // Case 2: Valid LLPIN (AAA-1234)
  if (/^[A-Z]{3}-\d{4}$/.test(normalized)) {
    const prefix = normalized.slice(0, 3);
    const digits = normalized.slice(4, 8);
    if (digits === "0000") {
      return {
        lineNumber,
        rawInput,
        normalized,
        wasNormalized,
        valid: false,
        entityKind: "LLP",
        listingStatus: "Not applicable",
        stateCode: null,
        stateName: "Not encoded",
        yearOfIncorporation: null,
        yearDisplay: "Not encoded",
        companyTypeCode: "LLP",
        companyType: "Limited Liability Partnership",
        nicCode: null,
        nicDivision: null,
        registrationNumber: digits,
        errors: ["LLPIN serial number '0000' cannot be all zeros."],
        notes,
        segments: [
          {
            label: "Prefix",
            value: prefix,
            meaning: "3-letter sequential series",
            valid: true,
            range: "1–3",
          },
          {
            label: "Hyphen",
            value: "-",
            meaning: "Required separator",
            valid: true,
            range: "4",
          },
          {
            label: "Number",
            value: digits,
            meaning: "Invalid serial number (all zeros)",
            valid: false,
            range: "5–8",
          },
        ],
        duplicateOfLine: null,
      };
    }

    return {
      lineNumber,
      rawInput,
      normalized,
      wasNormalized,
      valid: true,
      entityKind: "LLP",
      listingStatus: "Not applicable",
      stateCode: null,
      stateName: "Not encoded",
      yearOfIncorporation: null,
      yearDisplay: "Not encoded",
      companyTypeCode: "LLP",
      companyType: "Limited Liability Partnership",
      nicCode: null,
      nicDivision: null,
      registrationNumber: digits,
      errors: [],
      notes: [
        ...notes,
        "LLPINs are allotted sequentially across India and do not encode state, incorporation year, or listing status.",
      ],
      segments: [
        {
          label: "Prefix",
          value: prefix,
          meaning: "3-letter sequential series",
          valid: true,
          range: "1–3",
        },
        {
          label: "Hyphen",
          value: "-",
          meaning: "Standard separator",
          valid: true,
          range: "4",
        },
        {
          label: "Number",
          value: digits,
          meaning: "4-digit sequential number",
          valid: true,
          range: "5–8",
        },
      ],
      duplicateOfLine: null,
    };
  }

  // Case 3: Malformed LLPIN candidate
  if (looksLikeLlpin(normalized) && normalized.length <= 12) {
    const errors: string[] = [];
    const segments: CinSegment[] = [];

    if (/^[A-Z]{3}\d{4}$/.test(normalized)) {
      errors.push(
        `Missing hyphen between prefix '${normalized.slice(0, 3)}' and digits '${normalized.slice(3)}' — expected format AAA-1234.`
      );
      segments.push(
        {
          label: "Prefix",
          value: normalized.slice(0, 3),
          meaning: "3-letter series",
          valid: true,
          range: "1–3",
        },
        {
          label: "Missing",
          value: "∅",
          meaning: "Expected '-' separator",
          valid: false,
          range: "4",
        },
        {
          label: "Number",
          value: normalized.slice(3),
          meaning: "4-digit number",
          valid: true,
          range: "4–7",
        }
      );
    } else if (normalized.includes("-")) {
      const [left, ...rest] = normalized.split("-");
      const right = rest.join("-");
      const leftOk = /^[A-Z]{3}$/.test(left);
      const rightOk = /^\d{4}$/.test(right) && right !== "0000";

      if (rest.length > 1) {
        errors.push("Contains more than one hyphen; expected format AAA-1234.");
      }
      if (!leftOk) {
        errors.push(
          `Prefix '${left}' must be exactly 3 letters (A–Z).`
        );
      }
      if (!/^\d{4}$/.test(right)) {
        errors.push(
          `Number '${right}' after hyphen must be exactly 4 digits (0–9).`
        );
      } else if (right === "0000") {
        errors.push("LLPIN serial number '0000' cannot be all zeros.");
      }

      segments.push(
        {
          label: "Prefix",
          value: left || "—",
          meaning: leftOk ? "3-letter series" : "Must be 3 letters (A–Z)",
          valid: leftOk,
          range: `1–${Math.max(1, left.length)}`,
        },
        {
          label: "Hyphen",
          value: "-",
          meaning: rest.length === 1 ? "Separator" : "Too many hyphens",
          valid: rest.length === 1,
          range: "Sep",
        },
        {
          label: "Number",
          value: right || "—",
          meaning: rightOk ? "4-digit number" : "Must be 4 non-zero digits",
          valid: rightOk,
          range: "End",
        }
      );
    } else {
      errors.push(
        `Length is ${normalized.length} characters; expected an 8-character LLPIN (AAA-1234) or a 21-character CIN.`
      );
    }

    return {
      lineNumber,
      rawInput,
      normalized,
      wasNormalized,
      valid: false,
      entityKind: "LLP",
      listingStatus: "Not applicable",
      stateCode: null,
      stateName: "—",
      yearOfIncorporation: null,
      yearDisplay: "—",
      companyTypeCode: null,
      companyType: "Limited Liability Partnership",
      nicCode: null,
      nicDivision: null,
      registrationNumber: null,
      errors,
      notes,
      segments,
      duplicateOfLine: null,
    };
  }

  // Case 4: CIN candidate (21 characters — or close to 21 chars for rich positional diagnostics)
  if (normalized.length !== 21) {
    const errors: string[] = [];
    const diff = 21 - normalized.length;
    if (normalized.length >= 16 && normalized.length <= 25) {
      errors.push(
        `Length is ${normalized.length} characters; a valid CIN must be exactly 21 characters (${diff > 0 ? `${diff} short` : `${Math.abs(diff)} too many`}).`
      );
      // Still attempt best-effort check of leading characters for extra helpfulness
      const first = normalized[0];
      if (first && first !== "L" && first !== "U") {
        errors.push(
          `Position 1 ('${first}') must be 'L' (Listed) or 'U' (Unlisted).`
        );
      }
      const st = normalized.slice(6, 8);
      if (st.length === 2 && !MCA_STATE_CODES[st]) {
        errors.push(
          `Positions 7–8 ('${st}') is not a recognized MCA state/UT code.`
        );
      }
      const yr = normalized.slice(8, 12);
      if (yr.length === 4 && !/^\d{4}$/.test(yr)) {
        errors.push(
          `Positions 9–12 ('${yr}') should be a 4-digit year of incorporation.`
        );
      }
      const ct = normalized.slice(12, 15);
      if (ct.length === 3 && !MCA_COMPANY_TYPES[ct]) {
        errors.push(
          `Positions 13–15 ('${ct}') is not a recognized MCA company type code.`
        );
      }
    } else {
      errors.push(
        `Length is ${normalized.length} characters. Expected a 21-character CIN (e.g., L17110MH1973PLC019786) or an 8-character LLPIN (e.g., AAA-1234).`
      );
    }

    return {
      lineNumber,
      rawInput,
      normalized,
      wasNormalized,
      valid: false,
      entityKind: normalized.length >= 16 ? "Company" : "Unknown",
      listingStatus: "—",
      stateCode: null,
      stateName: "—",
      yearOfIncorporation: null,
      yearDisplay: "—",
      companyTypeCode: null,
      companyType: "—",
      nicCode: null,
      nicDivision: null,
      registrationNumber: null,
      errors,
      notes,
      segments: [],
      duplicateOfLine: null,
    };
  }

  // Exact 21-character CIN validation
  const listChar = normalized[0];
  const nic = normalized.slice(1, 6);
  const state = normalized.slice(6, 8);
  const yearStr = normalized.slice(8, 12);
  const typeCode = normalized.slice(12, 15);
  const regNo = normalized.slice(15, 21);

  const errors: string[] = [];

  // 1. Listing Status (pos 1)
  const listOk = listChar === "L" || listChar === "U";
  const listingStatus =
    listChar === "L" ? "Listed" : listChar === "U" ? "Unlisted" : `Invalid (${listChar})`;
  if (!listOk) {
    errors.push(
      `Listing status '${listChar}' at position 1 must be 'L' (Listed) or 'U' (Unlisted).`
    );
  }

  // 2. NIC Industry Code (pos 2–6)
  const nicOk = /^\d{5}$/.test(nic);
  const nicDivision = nicOk ? NIC_DIVISIONS[nic.slice(0, 2)] ?? null : null;
  if (!nicOk) {
    errors.push(
      `Industry code '${nic}' at positions 2–6 must be 5 digits (NIC code).`
    );
  }

  // 3. State Code (pos 7–8)
  const stateNameResolved = MCA_STATE_CODES[state];
  const stateOk = Boolean(stateNameResolved);
  if (!stateOk) {
    errors.push(
      `State code '${state}' at positions 7–8 is not a valid MCA state/UT code.`
    );
  } else if (STATE_CODE_NOTES[state]) {
    notes.push(STATE_CODE_NOTES[state]);
  }

  // 4. Year of Incorporation (pos 9–12)
  const yearDigitsOk = /^\d{4}$/.test(yearStr);
  const yearNum = yearDigitsOk ? Number(yearStr) : null;
  let yearOk = false;
  if (!yearDigitsOk) {
    errors.push(
      `Incorporation year '${yearStr}' at positions 9–12 must be 4 digits.`
    );
  } else if (yearNum! < MIN_INCORP_YEAR) {
    errors.push(
      `Incorporation year '${yearStr}' is earlier than ${MIN_INCORP_YEAR}.`
    );
  } else if (yearNum! > maxYear) {
    errors.push(
      `Incorporation year '${yearStr}' is in the future (must be ${MIN_INCORP_YEAR}–${maxYear}).`
    );
  } else {
    yearOk = true;
  }

  // 5. Company Type Code (pos 13–15)
  const typeInfo = MCA_COMPANY_TYPES[typeCode];
  const typeOk = Boolean(typeInfo);
  if (!typeOk) {
    const llcHint =
      typeCode === "LLC" ? " Indian entities use PTC/PLC or an LLPIN, not LLC." : "";
    errors.push(
      `Company type '${typeCode}' at positions 13–15 is not a recognized MCA code (expected ${VALID_COMPANY_TYPES_LIST}).${llcHint}`
    );
  }

  // 6. Registration Number (pos 16–21)
  const regDigitsOk = /^\d{6}$/.test(regNo);
  const regNonZero = regNo !== "000000";
  const regOk = regDigitsOk && regNonZero;
  if (!regDigitsOk) {
    errors.push(
      `Registration number '${regNo}' at positions 16–21 must be 6 digits.`
    );
  } else if (!regNonZero) {
    errors.push(
      "Registration number '000000' at positions 16–21 cannot be all zeros."
    );
  }

  const segments: CinSegment[] = [
    {
      label: "Listing",
      value: listChar,
      meaning: listOk ? listingStatus : "Must be L or U",
      valid: listOk,
      range: "1",
    },
    {
      label: "NIC Code",
      value: nic,
      meaning: nicOk
        ? nicDivision ?? "5-digit industry code"
        : "Must be 5 digits",
      valid: nicOk,
      range: "2–6",
    },
    {
      label: "State",
      value: state,
      meaning: stateOk ? stateNameResolved : "Unknown MCA state code",
      valid: stateOk,
      range: "7–8",
    },
    {
      label: "Year",
      value: yearStr,
      meaning: yearOk
        ? `Incorporated in ${yearStr}`
        : `Must be ${MIN_INCORP_YEAR}–${maxYear}`,
      valid: yearOk,
      range: "9–12",
    },
    {
      label: "Type",
      value: typeCode,
      meaning: typeOk ? typeInfo.name : "Unknown MCA type",
      valid: typeOk,
      range: "13–15",
    },
    {
      label: "ROC No.",
      value: regNo,
      meaning: regOk ? "6-digit registration number" : "Must be 6 non-zero digits",
      valid: regOk,
      range: "16–21",
    },
  ];

  return {
    lineNumber,
    rawInput,
    normalized,
    wasNormalized,
    valid: errors.length === 0,
    entityKind: "Company",
    listingStatus,
    stateCode: stateOk ? state : null,
    stateName: stateOk ? stateNameResolved : `Unknown (${state})`,
    yearOfIncorporation: yearOk ? yearNum : null,
    yearDisplay: yearOk ? String(yearNum) : yearDigitsOk ? `${yearStr} (invalid)` : "Invalid",
    companyTypeCode: typeOk ? typeCode : null,
    companyType: typeOk ? typeInfo.name : `Unknown (${typeCode})`,
    nicCode: nicOk ? nic : null,
    nicDivision,
    registrationNumber: regOk ? regNo : null,
    errors,
    notes,
    segments,
    duplicateOfLine: null,
  };
}

export function decodeBatch(
  input: string,
  maxYear: number = DEFAULT_MAX_YEAR
): { results: DecodedIdentifier[]; summary: BatchSummary } {
  const lines = input.split(/\r?\n/);
  const seen = new Map<string, number>();
  const results: DecodedIdentifier[] = [];

  lines.forEach((raw, idx) => {
    if (!raw.trim()) return;
    const lineNumber = idx + 1;
    const decoded = decodeIdentifier(raw, lineNumber, maxYear);
    if (decoded.normalized) {
      const prevLine = seen.get(decoded.normalized);
      if (prevLine !== undefined) {
        decoded.duplicateOfLine = prevLine;
      } else {
        seen.set(decoded.normalized, lineNumber);
      }
    }
    results.push(decoded);
  });

  const summary: BatchSummary = {
    total: results.length,
    valid: results.filter((r) => r.valid).length,
    invalid: results.filter((r) => !r.valid).length,
    companies: results.filter((r) => r.entityKind === "Company").length,
    llps: results.filter((r) => r.entityKind === "LLP").length,
    duplicates: results.filter((r) => r.duplicateOfLine !== null).length,
  };

  return { results, summary };
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function resultsToCsv(results: DecodedIdentifier[]): string {
  const headers = [
    "Line",
    "Input",
    "Normalized ID",
    "Status",
    "Entity",
    "Listed / Unlisted",
    "State Code",
    "State",
    "Year of Incorporation",
    "Company Type Code",
    "Company Type",
    "NIC Code",
    "Industry Sector (NIC Division)",
    "Registration Number",
    "Duplicate of Line",
    "Validation Errors",
    "Notes",
  ];

  const rows = results.map((r) => [
    String(r.lineNumber),
    r.rawInput,
    r.normalized,
    r.valid ? "Valid" : "Invalid",
    r.entityKind,
    r.listingStatus,
    r.stateCode ?? "",
    r.stateName,
    r.yearOfIncorporation !== null ? String(r.yearOfIncorporation) : r.yearDisplay,
    r.companyTypeCode ?? "",
    r.companyType,
    r.nicCode ?? "",
    r.nicDivision ?? "",
    r.registrationNumber ?? "",
    r.duplicateOfLine !== null ? String(r.duplicateOfLine) : "",
    r.errors.join(" | "),
    r.notes.join(" | "),
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(","))
    .join("\r\n");
}
```

## Assistant:

> 12/30/2026 19:13:25

> Checking the year limit and the CIN format rules.
>
> - Checking the year limit and the CIN format rules.
> - **Done**

Your decoder is **solid and needs no API**. It covers everything the client listed. From reading the code (I haven't run it), fix these before you submit.

## Fix first

**1. The year limit expires in two days.** `DEFAULT_MAX_YEAR = 2026` means valid 2027 CINs will be rejected from 1 January.

```ts
const DEFAULT_MAX_YEAR = new Date().getFullYear();
```

Also check that your UI doesn't pass `2026` as `maxYear`.

**2. Wrong-length CINs miss a future year.** Your sample `X17110ZZ2099LLC01978` never reports that 2099 is invalid. Add this after the existing year check in that branch:

```ts
if (/^\d{4}$/.test(yr) && (Number(yr) < MIN_INCORP_YEAR || Number(yr) > maxYear)) {
  errors.push(`Year '${yr}' must be ${MIN_INCORP_YEAR}–${maxYear}.`);
}
```

**3. CSV export can run formulas in Excel.** A pasted line starting with `=` may execute when the file is opened. Replace the first line of `escapeCsvCell`:

```ts
let str = String(value ?? "");
if (/^[=+\-@]/.test(str)) str = `'${str}`;
```

## Worth improving

- **Dashes copied from Word:** `AAA–1234` fails with a confusing message. Add `.replace(/[–—]/g, "-")` to the `normalized` line.
- **LLPIN errors:** `AAA123` only gets a length error, and `AAA--1234` isn't recognised as an LLPIN. Your "more than one hyphen" message can never appear.
- **State notes:** I wouldn't trust the claim that newer CINs use `OD` instead of `OR`. Accept both, but remove "newer/legacy" wording you can't source.
- **Industry names:** the list appears to mix different NIC editions, so some labels may be wrong. The client didn't ask for it, so remove it or label it "approximate".
- **Summary counts:** "Companies" and "LLPs" include invalid lines. Label that in the UI or count only valid ones.

## Explain it to the client like this

> "Validation checks the format and decodes what's inside the number. It doesn't confirm that the company is registered with MCA."

## User:

> 1/2/2027 0:06:46

i want chat as Markdown file (.md)

## Assistant:

> 1/2/2027 0:07:04

> Deciding how much of the chat to condense.
>
> - Deciding how much of the chat to condense.
> - **Done**

I'll put our chat into a Markdown file, keeping your messages in your words and describing the long attachments instead of copying them.

> Created file, presented file
>
> - Markdown record of the chat
> - Presenting file(s)...
> - **Done**

Here's the chat as `filesure-clone-cin-checker-chat.md`, with your messages, condensed replies and the code fixes.

Before you record your video, check that `DEFAULT_MAX_YEAR` is updated. If it's still `2026`, the checker is rejecting 2027 CINs now.

> File: [/mnt/user-data/outputs/filesure-clone-cin-checker-chat.md](https://claude.ai/api/organizations/82cf9744-a603-42a1-ab57-8a9f88e66669/conversations/146f18d0-9087-3a7d-8a98-3451b6661758/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Ffilesure-clone-cin-checker-chat.md)

Powered by Claude Exporter (https://www.ai-chat-exporter.net)

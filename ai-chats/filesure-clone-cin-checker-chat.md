# FileSure Clone and CIN Checker: Chat Record

Messages from Hitansh are quoted as typed. Replies are condensed. Long attachments are described, not copied.

---

## 1. Building the clone

**Hitansh:** *(Attached: "MASTER PROMPT: COMPLETE FILESURE WEBSITE CLONE", covering research, architecture, design, features, responsiveness and QA.)*

**Claude:** Built a first version in Next.js 16.5.3 and TypeScript (`filesure-clone.zip`).

- Home page with company and director search
- Company page: Overview, Directors, Financials, Charges
- Director page
- Fictional data, no FileSure logo, and a "student demo" banner
- Not a visual match yet, as only the homepage text had been read

Run it:

```bash
npm install
npm run dev
# open http://localhost:3000
```

## 2. Matching the design

**Hitansh:** *(6 screenshots of filesure.in)* "these are some images of website is our project is matching the website ?"

**Claude:** Not at first, so the project was restyled. It became closer, but not exact, and was not checked in a browser.

| Section | In the project |
|---|---|
| Header and hero | Purple theme, Geist font, dropdowns, patterned background |
| Company preview | 4 tabs instead of 10 |
| New Company Leads | Name search, state filter, demo reveal |
| MCA forms | 5 forms, no document image |
| MCA vs FileSure | Text comparison only |
| Footer | Dark style, no social or app store buttons |

## 3. CIN checker

**Hitansh:** "We successfully clone the website and going further i have implemented one feature called CIN checker using antigravity. i want well organized details and basic understanding of CIN, LLPINs."

Client requirements, as shared:

> build a CIN checker. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means: Valid or not (and if not, exactly what is wrong), Company or LLP, Listed or unlisted, State, Year of incorporation, Company type. Research the CIN format yourself. Then put the page online on any free host.

"i am not using any external api, i am using an cin_decoder file to validate the results, so do i need to use any api"

**Claude:** No API is needed to decode the format. One is needed only to confirm that a company exists, or to get its name and status.

### CIN: 21 characters (`L17110MH1973PLC019786`)

| Position | Example | Meaning |
|---|---|---|
| 1 | L | Listed (`L`) or unlisted (`U`) |
| 2–6 | 17110 | Industry code |
| 7–8 | MH | State |
| 9–12 | 1973 | Year of incorporation |
| 13–15 | PLC | Company type |
| 16–21 | 019786 | Registration number |

**Type codes:** PLC public, PTC private, OPC one-person, GOI central government, SGC state government, NPL not-for-profit, FTC foreign subsidiary, FLC financial lease, GAP/GAT general association, ULL/ULT unlimited liability.

### LLPIN (`AAA-1234`)

- 3 letters, a hyphen and 4 digits
- Does not encode state or year
- LLPs have no shares, so listing is not applicable

## 4. Decoder review

**Hitansh:** *(Attached: the `cin_decoder` TypeScript file.)*

**Claude:** Solid, and no API needed. Reviewed by reading the code, not running it.

### Fix first

1. **Year limit:** `DEFAULT_MAX_YEAR = 2026` rejects 2027 CINs.

```ts
const DEFAULT_MAX_YEAR = new Date().getFullYear();
```

2. **Wrong-length CINs** do not report a future year. Add this in that branch:

```ts
if (/^\d{4}$/.test(yr) && (Number(yr) < MIN_INCORP_YEAR || Number(yr) > maxYear)) {
  errors.push(`Year '${yr}' must be ${MIN_INCORP_YEAR}–${maxYear}.`);
}
```

3. **CSV formula injection:** replace the first line of `escapeCsvCell`:

```ts
let str = String(value ?? "");
if (/^[=+\-@]/.test(str)) str = `'${str}`;
```

### Worth improving

- Convert en and em dashes to hyphens before checking
- Improve LLPIN errors for `AAA123` and `AAA--1234`
- Remove unsourced "newer/legacy" state code notes
- Remove industry names or label them approximate
- Label or fix the Company and LLP counts, which include invalid lines

### One line for the client

> Validation checks the format and decodes what's inside the number. It doesn't confirm that the company is registered with MCA.

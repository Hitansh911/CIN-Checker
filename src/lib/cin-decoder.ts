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
  maxYear: number = new Date().getFullYear()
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
      if (yr.length === 4) {
        if (!/^\d{4}$/.test(yr)) {
          errors.push(
            `Positions 9–12 ('${yr}') should be a 4-digit year of incorporation.`
          );
        } else {
          const yrNum = Number(yr);
          if (yrNum < MIN_INCORP_YEAR || yrNum > maxYear) {
            errors.push(
              `Incorporation year '${yr}' at positions 9–12 is out of range (must be ${MIN_INCORP_YEAR}–${maxYear}).`
            );
          }
        }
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
  maxYear: number = new Date().getFullYear()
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
  const raw = String(value ?? "");
  const str = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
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

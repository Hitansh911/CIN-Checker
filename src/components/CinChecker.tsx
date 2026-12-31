"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  decodeBatch,
  resultsToCsv,
  SAMPLE_BATCH,
  type DecodedIdentifier,
} from "@/lib/cin-decoder";

type FilterMode = "all" | "valid" | "invalid" | "company" | "llp";

export default function CinChecker() {
  const [input, setInput] = useState("");
  const [submittedInput, setSubmittedInput] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterMode>("all");
  const [query, setQuery] = useState("");
  const [expandedLines, setExpandedLines] = useState<Set<number>>(new Set());
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [loadingLabel, setLoadingLabel] = useState("Validating CINs & LLPINs…");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const lineCount = useMemo(
    () => input.split(/\r?\n/).filter((l) => l.trim().length > 0).length,
    [input]
  );

  const batch = useMemo(() => {
    if (submittedInput === null) return null;
    const currentYear = new Date().getFullYear();
    return decodeBatch(submittedInput, currentYear);
  }, [submittedInput]);

  const filteredResults = useMemo(() => {
    if (!batch) return [];
    const q = query.trim().toLowerCase();
    return batch.results.filter((r) => {
      if (filter === "valid" && !r.valid) return false;
      if (filter === "invalid" && r.valid) return false;
      if (filter === "company" && r.entityKind !== "Company") return false;
      if (filter === "llp" && r.entityKind !== "LLP") return false;
      if (!q) return true;
      const haystack = [
        r.normalized,
        r.rawInput,
        r.entityKind,
        r.listingStatus,
        r.stateName,
        r.stateCode ?? "",
        r.yearDisplay,
        r.companyType,
        r.companyTypeCode ?? "",
        r.nicDivision ?? "",
        ...r.errors,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [batch, filter, query]);

  function runCheck(
    text: string,
    label: string,
    initialExpanded: number[] = []
  ) {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLoadingLabel(label);
    setIsChecking(true);
    setFilter("all");
    setQuery("");
    setExpandedLines(new Set());

    timerRef.current = setTimeout(() => {
      setSubmittedInput(text);
      if (initialExpanded.length) {
        setExpandedLines(new Set(initialExpanded));
      }
      setIsChecking(false);
    }, 320);
  }

  function handleCheck(e?: React.FormEvent) {
    e?.preventDefault();
    if (!input.trim() || isChecking) return;
    runCheck(
      input,
      `Validating ${lineCount} identifier${lineCount === 1 ? "" : "s"}…`
    );
  }

  function handleLoadSample() {
    if (isChecking) return;
    setInput(SAMPLE_BATCH);
    runCheck(SAMPLE_BATCH, "Loading & validating sample batch…", [11]);
  }

  function handleClear() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsChecking(false);
    setInput("");
    setSubmittedInput(null);
    setFilter("all");
    setQuery("");
    setExpandedLines(new Set());
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoadingLabel(`Reading ${file.name}…`);
    setIsChecking(true);
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      const cleaned = text
        .split(/\r?\n/)
        .map((line) => line.split(",")[0].replace(/^"|"$/g, "").trim())
        .filter((line) => line.length > 0 && !/^(cin|llpin|id|identifier)$/i.test(line))
        .join("\n");
      setInput(cleaned);
      runCheck(cleaned, `Validating ${file.name}…`);
    };
    reader.onerror = () => {
      setIsChecking(false);
    };
    reader.readAsText(file);
  }

  function toggleRow(lineNumber: number) {
    setExpandedLines((prev) => {
      const next = new Set(prev);
      if (next.has(lineNumber)) next.delete(lineNumber);
      else next.add(lineNumber);
      return next;
    });
  }

  function handleDownloadCsv() {
    if (!batch || batch.results.length === 0) return;
    const csv = resultsToCsv(filteredResults.length ? filteredResults : batch.results);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "filesure-cin-llpin-report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async function handleCopyValid() {
    if (!batch) return;
    const validIds = batch.results.filter((r) => r.valid).map((r) => r.normalized);
    if (!validIds.length) return;
    try {
      await navigator.clipboard.writeText(validIds.join("\n"));
      setCopiedMsg(`Copied ${validIds.length} valid ID${validIds.length === 1 ? "" : "s"}`);
      setTimeout(() => setCopiedMsg(null), 2500);
    } catch {
      setCopiedMsg("Copy failed — please select manually");
      setTimeout(() => setCopiedMsg(null), 2500);
    }
  }

  return (
    <>
      <section aria-label="Paste CINs and LLPINs">
        <form className="cin-card" onSubmit={handleCheck}>
          <div className="cin-input-header">
            <label htmlFor="cin-batch-input">
              Paste CINs and LLPINs (one per line)
            </label>
            <span className="cin-input-meta">
              {lineCount === 0
                ? "Ready for bulk check"
                : `${lineCount} line${lineCount === 1 ? "" : "s"} entered`}
            </span>
          </div>

          <textarea
            id="cin-batch-input"
            className="cin-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              "L17110MH1973PLC019786\nU72900KA2018PTC112345\nU62011DL2022OPC398765\nAAA-1234\nAAB-5678"
            }
            spellCheck={false}
            autoComplete="off"
          />

          <div className="cin-actions">
            <div className="cin-actions-left">
              <button
                type="submit"
                className="btn cin-submit-btn"
                disabled={lineCount === 0 || isChecking}
              >
                {isChecking ? (
                  <>
                    <span className="spinner white sm" aria-hidden="true" />
                    Checking…
                  </>
                ) : (
                  `Check ${lineCount > 0 ? `${lineCount} ID${lineCount === 1 ? "" : "s"}` : "IDs"}`
                )}
              </button>
              <button
                type="button"
                className="btn ghost sm"
                onClick={handleLoadSample}
                disabled={isChecking}
              >
                Load sample batch
              </button>
              <label className={`btn subtle sm cin-file-label ${isChecking ? "is-disabled" : ""}`}>
                Upload .txt / .csv
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.csv"
                  className="cin-sr"
                  onChange={handleFileUpload}
                  disabled={isChecking}
                />
              </label>
            </div>

            <div className="cin-actions-right">
              {(input || submittedInput !== null) && (
                <button
                  type="button"
                  className="btn subtle sm"
                  onClick={handleClear}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <p className="cin-privacy">
            Processed 100% locally in your browser — client lists never leave your device.
          </p>
        </form>
      </section>

      {isChecking && (
        <section aria-busy="true" aria-live="polite" aria-label="Validating">
          <div className="cin-loading-box">
            <div className="cin-loading-head">
              <span className="spinner" aria-hidden="true" />
              <span>{loadingLabel}</span>
            </div>
            <div className="cin-skeleton-kpis" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <div className="skeleton-card" key={i} />
              ))}
            </div>
            <div className="skeleton-stack" aria-hidden="true">
              <div className="skeleton-line w-100" />
              <div className="skeleton-line w-80" />
              <div className="skeleton-line w-100" />
              <div className="skeleton-line w-60" />
            </div>
          </div>
        </section>
      )}

      {!isChecking && batch && (
        <section aria-label="Validation results">
          <dl className="cin-kpis">
            <div className="cin-kpi">
              <dt>Total Checked</dt>
              <dd>{batch.summary.total}</dd>
            </div>
            <div className="cin-kpi ok">
              <dt>Valid</dt>
              <dd>{batch.summary.valid}</dd>
            </div>
            <div className="cin-kpi err">
              <dt>Invalid</dt>
              <dd>{batch.summary.invalid}</dd>
            </div>
            <div className="cin-kpi">
              <dt>Companies (CIN)</dt>
              <dd>{batch.summary.companies}</dd>
            </div>
            <div className="cin-kpi accent">
              <dt>LLPs (LLPIN)</dt>
              <dd>{batch.summary.llps}</dd>
            </div>
            {batch.summary.duplicates > 0 && (
              <div className="cin-kpi">
                <dt>Duplicates</dt>
                <dd>{batch.summary.duplicates}</dd>
              </div>
            )}
          </dl>

          <div className="cin-toolbar">
            <div className="cin-filters" role="tablist" aria-label="Filter results">
              {(
                [
                  ["all", `All (${batch.summary.total})`],
                  ["valid", `Valid (${batch.summary.valid})`],
                  ["invalid", `Invalid (${batch.summary.invalid})`],
                  ["company", `Companies (${batch.summary.companies})`],
                  ["llp", `LLPs (${batch.summary.llps})`],
                ] as [FilterMode, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={filter === key}
                  className={`cin-filter-btn ${filter === key ? "on" : ""}`}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="cin-toolbar-right">
              <input
                type="search"
                className="cin-search-input"
                aria-label="Search decoded results"
                placeholder="Filter by ID, state, type, error…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="btn ghost sm"
                onClick={handleCopyValid}
                disabled={batch.summary.valid === 0}
              >
                {copiedMsg ?? "Copy valid"}
              </button>
              <button
                type="button"
                className="btn sm"
                onClick={handleDownloadCsv}
                disabled={batch.results.length === 0}
              >
                Export CSV
              </button>
            </div>
          </div>

          <div className="cin-table-wrap">
            {filteredResults.length === 0 ? (
              <div className="cin-empty">
                No entries match the current filter.
              </div>
            ) : (
              <table className="cin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>CIN / LLPIN</th>
                    <th>Status</th>
                    <th>Entity</th>
                    <th>Listing</th>
                    <th>State</th>
                    <th>Year</th>
                    <th>Company Type</th>
                    <th>Validation Notes / Errors</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResults.map((row) => (
                    <ResultRow
                      key={`${row.lineNumber}-${row.rawInput}`}
                      row={row}
                      expanded={expandedLines.has(row.lineNumber)}
                      onToggle={() => toggleRow(row.lineNumber)}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <p className="cin-note-muted" style={{ marginTop: 10 }}>
            Tip: Click any row to inspect the character-by-character segment breakdown.
          </p>
        </section>
      )}
    </>
  );
}

function ResultRow({
  row,
  expanded,
  onToggle,
}: {
  row: DecodedIdentifier;
  expanded: boolean;
  onToggle: () => void;
}) {
  const canExpand = row.segments.length > 0 || row.notes.length > 0;

  return (
    <>
      <tr
        className={`${!row.valid ? "cin-row-invalid" : ""} ${
          canExpand ? "cin-row-btn" : ""
        }`}
        onClick={() => canExpand && onToggle()}
        tabIndex={canExpand ? 0 : undefined}
        onKeyDown={(e) => {
          if (canExpand && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onToggle();
          }
        }}
        aria-expanded={canExpand ? expanded : undefined}
      >
        <td data-label="#">{row.lineNumber}</td>
        <td data-label="CIN / LLPIN">
          <span className="cin-mono">{row.normalized || row.rawInput}</span>
          {row.duplicateOfLine !== null && (
            <span className="pill dup">Dup of #{row.duplicateOfLine}</span>
          )}
          {row.wasNormalized && (
            <span className="cin-subline">Input: {row.rawInput.trim()}</span>
          )}
        </td>
        <td data-label="Status">
          <span className={`pill ${row.valid ? "valid" : "invalid"}`}>
            {row.valid ? "✓ Valid" : "✕ Invalid"}
          </span>
        </td>
        <td data-label="Entity">
          {row.entityKind === "Company" ? (
            <span className="pill company">Company</span>
          ) : row.entityKind === "LLP" ? (
            <span className="pill llp">LLP</span>
          ) : (
            <span className="cin-note-muted">Unknown</span>
          )}
        </td>
        <td data-label="Listing">
          {row.listingStatus === "Listed" ? (
            <span className="pill listed">Listed</span>
          ) : row.listingStatus === "Unlisted" ? (
            <span className="pill unlisted">Unlisted</span>
          ) : (
            <span className="cin-note-muted">{row.listingStatus}</span>
          )}
        </td>
        <td data-label="State">
          {row.stateName}
          {row.stateCode && (
            <span className="cin-subline">Code: {row.stateCode}</span>
          )}
        </td>
        <td data-label="Year">{row.yearDisplay}</td>
        <td data-label="Company Type">
          {row.companyType}
          {row.companyTypeCode && row.entityKind === "Company" && (
            <span className="cin-subline">Code: {row.companyTypeCode}</span>
          )}
        </td>
        <td data-label="Notes / Errors">
          {row.valid ? (
            <span className="cin-ok-note">
              Format valid
              {row.nicDivision ? ` · ${row.nicDivision}` : ""}
            </span>
          ) : (
            <ul className="cin-errors">
              {row.errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          )}
          {canExpand && (
            <span className="cin-subline">
              {expanded ? "Hide breakdown ▲" : "Show breakdown ▼"}
            </span>
          )}
        </td>
      </tr>

      {expanded && canExpand && (
        <tr>
          <td colSpan={9} className="cin-detail-cell">
            {row.segments.length > 0 && (
              <div className="cin-segments">
                {row.segments.map((seg) => (
                  <div
                    key={`${seg.label}-${seg.range}`}
                    className={`cin-seg ${!seg.valid ? "bad" : ""}`}
                  >
                    <div className="cin-seg-val">{seg.value}</div>
                    <div className="cin-seg-lbl">
                      {seg.label} (pos {seg.range})
                    </div>
                    <div className="cin-seg-mean">{seg.meaning}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="cin-detail-meta">
              {row.nicCode && (
                <div>
                  <strong>NIC Code:</strong> {row.nicCode}
                  {row.nicDivision ? ` — ${row.nicDivision}` : ""}
                </div>
              )}
              {row.registrationNumber && (
                <div>
                  <strong>
                    {row.entityKind === "LLP" ? "Serial No.:" : "ROC Reg. No.:"}
                  </strong>{" "}
                  {row.registrationNumber}
                </div>
              )}
              {row.notes.length > 0 && (
                <div style={{ gridColumn: "1 / -1" }}>
                  <strong>Notes:</strong> {row.notes.join(" ")}
                </div>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

import type { Metadata } from "next";
import CinChecker from "@/components/CinChecker";
import { MCA_COMPANY_TYPES, MCA_STATE_CODES } from "@/lib/cin-decoder";

export const metadata: Metadata = {
  title: "Free CIN & LLPIN Checker | FileSure",
  description:
    "Bulk validate and decode Indian Corporate Identity Numbers (CIN) and LLP Identification Numbers (LLPIN). Instant checks for format errors, state, incorporation year, listing status, and company type.",
};

const UNIQUE_STATES = Array.from(
  new Map(
    Object.entries(MCA_STATE_CODES).map(([code, name]) => [code, name])
  ).entries()
).sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]));

export default function CinCheckerPage() {
  return (
    <>
      <section className="cin-hero">
        <div className="cin-hero-inner">
          <span className="cin-badge">Free Tool · MCA Format Validator</span>
          <h1>
            CIN &amp; LLPIN <span className="hl">Checker</span>
          </h1>
          <p>
            Paste a list of 21-character CINs and LLPINs (one per line) to
            validate format, pinpoint exact errors, and decode listing status,
            state, incorporation year, and company type.
          </p>
        </div>
      </section>

      <main className="cin-main">
        <CinChecker />

        <section aria-label="CIN and LLPIN Reference Guide">
          <h2>How to read a CIN &amp; LLPIN</h2>
          <p className="soft">
            Example CIN: <code className="cin-mono">L17110MH1973PLC019786</code>{" "}
            · Example LLPIN: <code className="cin-mono">AAA-1234</code>
          </p>

          <div className="cin-anatomy">
            <div className="cin-anatomy-item">
              <code>L</code>
              <b>Listing Status</b>
              <small>Pos 1 · L or U</small>
            </div>
            <div className="cin-anatomy-item">
              <code>17110</code>
              <b>NIC Industry Code</b>
              <small>Pos 2–6 · 5 digits</small>
            </div>
            <div className="cin-anatomy-item">
              <code>MH</code>
              <b>State / UT Code</b>
              <small>Pos 7–8 · 2 letters</small>
            </div>
            <div className="cin-anatomy-item">
              <code>1973</code>
              <b>Incorp. Year</b>
              <small>Pos 9–12 · 4 digits</small>
            </div>
            <div className="cin-anatomy-item">
              <code>PLC</code>
              <b>Company Type</b>
              <small>Pos 13–15 · 3 letters</small>
            </div>
            <div className="cin-anatomy-item">
              <code>019786</code>
              <b>ROC Reg. No.</b>
              <small>Pos 16–21 · 6 digits</small>
            </div>
          </div>

          <details className="cin-ref-details">
            <summary>MCA Company Type Codes ({Object.keys(MCA_COMPANY_TYPES).length}) ▾</summary>
            <div>
              <div className="cin-ref-grid">
                {Object.entries(MCA_COMPANY_TYPES).map(([code, info]) => (
                  <div className="cin-ref-code" key={code}>
                    <code>{code}</code>
                    <span>
                      <strong>{info.name}</strong>
                      <small className="cin-subline">{info.description}</small>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </details>

          <details className="cin-ref-details">
            <summary>MCA State &amp; Union Territory Codes ({UNIQUE_STATES.length}) ▾</summary>
            <div>
              <div className="cin-ref-grid">
                {UNIQUE_STATES.map(([code, name]) => (
                  <div className="cin-ref-code" key={code}>
                    <code>{code}</code>
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </details>

          <div className="cin-disclaimer">
            <strong>Disclaimer:</strong> This tool validates the structural
            format and decodes metadata embedded inside Indian CINs and LLPINs
            according to MCA conventions. It runs offline in your browser and
            does not query the live MCA master data registry to verify whether a
            specific entity is active, struck off, or matches a company name.
          </div>
        </section>
      </main>
    </>
  );
}

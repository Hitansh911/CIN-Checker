"use client";
import { useState } from "react";
import Link from "next/link";
import { directors, type Company } from "@/lib/data";

export default function Tabs({ c }: { c: Company }) {
  const [tab, setTab] = useState("Overview");
  const [filter, setFilter] = useState("All");
  const [desc, setDesc] = useState(true);
  const last = c.fin[c.fin.length - 1];
  const max = Math.max(...c.fin.map(f => f[1]));
  const charges = c.charges.filter(x => filter === "All" || x[2] === filter).sort((a, b) => desc ? b[1] - a[1] : a[1] - b[1]);
  return (
    <>
      <nav className="tabs">{["Overview", "Directors", "Financials", "Charges"].map(t =>
        <button key={t} className={tab === t ? "tab on" : "tab"} onClick={() => setTab(t)}>{t}</button>)}</nav>
      {tab === "Overview" && <dl>{[["City", c.city], ["Incorporated", c.inc], ["Paid-up capital", `₹${c.paid} Cr`], ["Authorised capital", `₹${c.auth} Cr`], [`Revenue FY${last[0]}`, `₹${last[1]} Cr`], [`Net worth FY${last[0]}`, `₹${last[2]} Cr`]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {tab === "Directors" && <ul>{directors.filter(d => (c.dins as readonly string[]).includes(d.din)).map(d => <li key={d.din}><Link href={`/director/${d.din}`}>{d.name}</Link> · DIN {d.din}</li>)}</ul>}
      {tab === "Financials" && <div className="scroll"><table><thead><tr><th>Year</th><th>Revenue (₹ Cr)</th><th>Net worth (₹ Cr)</th></tr></thead><tbody>
        {c.fin.map(([y, r, n]) => <tr key={y}><td>FY{y}</td><td><i className="bar" style={{ width: `${(r / max) * 120}px` }} />{r}</td><td>{n}</td></tr>)}</tbody></table></div>}
      {tab === "Charges" && <>
        <select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}><option>All</option><option>Open</option><option>Satisfied</option></select>
        <div className="scroll"><table><thead><tr><th>Lender</th><th><button className="tab" onClick={() => setDesc(!desc)}>Amount {desc ? "↓" : "↑"}</button></th><th>Status</th></tr></thead><tbody>
          {charges.map(([l, a, s]) => <tr key={l}><td>{l}</td><td>₹{a} Cr</td><td>{s}</td></tr>)}
          {!charges.length && <tr><td colSpan={3}>No charges with this status.</td></tr>}</tbody></table></div></>}
    </>
  );
}

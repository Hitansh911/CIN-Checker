"use client";
import { useState } from "react";
const rows = [["Vihaan Demo Traders","New Delhi","Delhi","Trade","₹50K",10],["Pranav Sample Enterprises","Pune","Maharashtra","Trade","₹10K",10],["Trinetra Mock Advisory","Thane","Maharashtra","Consulting","₹10K",49],["Arkin Demo Fincorp LLP","Mumbai","Maharashtra","Finance","₹75L",499],["Suvarna Sample Infra","Bengaluru","Karnataka","Construction","₹50K",149]] as const;
export default function Leads() {
  const [state, setState] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string[]>([]);
  const shown = rows.filter(r => (state === "All" || r[2] === state) && r[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="card">
      <h3>New Company Leads <small>demo rows</small></h3>
      <div className="leads-filters">
        <input placeholder="Company name" aria-label="Company name" value={q} onChange={e => setQ(e.target.value)} />
        <select aria-label="State" value={state} onChange={e => setState(e.target.value)}>{["All", ...new Set(rows.map(r => r[2]))].map(s => <option key={s}>{s}</option>)}</select>
      </div>
      <p><b>{shown.length}</b> companies</p>
      <div className="scroll"><table><thead><tr><th>Company</th><th>Location</th><th>Industry</th><th>Capital</th><th>Reveal</th></tr></thead><tbody>
        {shown.map(([n, city, , ind, cap, price]) => <tr key={n}><td>{n}</td><td>{city}</td><td>{ind}</td><td>{cap}</td><td>{open.includes(n) ? "demo@example.com" : <button className="btn ghost" onClick={() => setOpen([...open, n])}>Reveal · ₹{price}</button>}</td></tr>)}
      </tbody></table></div>
    </div>
  );
}

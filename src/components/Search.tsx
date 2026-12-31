"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { companies, directors } from "@/lib/data";

export default function Search({ initial = "companies" }: { initial?: string }) {
  const [tab, setTab] = useState(initial);
  const [q, setQ] = useState("");
  const router = useRouter();
  const all = tab === "companies"
    ? companies.map(c => ({ label: c.name, sub: c.cin, href: `/company/${c.cin}` }))
    : directors.map(d => ({ label: d.name, sub: d.din, href: `/director/${d.din}` }));
  const hits = all.filter(x => (x.label + x.sub).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="search">
      <fieldset>Search for:{["companies", "directors"].map(t => <label key={t}><input type="radio" checked={tab === t} onChange={() => setTab(t)} /> {t}</label>)}</fieldset>
      <form onSubmit={e => { e.preventDefault(); if (q.trim() && hits[0]) router.push(hits[0].href); }}>
        <input aria-label="Search" value={q} onChange={e => setQ(e.target.value)} placeholder={tab === "companies" ? "Company name or CIN" : "Director name or DIN"} />
        <button className="btn">Search</button>
      </form>
      {q.trim() && (
        <ul>{hits.length ? hits.map(h => <li key={h.href}><Link href={h.href}>{h.label} <small>{h.sub}</small></Link></li>) : <li>No match. Try “demo” or “sample”.</li>}</ul>
      )}
    </div>
  );
}

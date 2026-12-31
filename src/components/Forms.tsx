"use client";
import { useState } from "react";
const forms = [
  ["AOC-4","Annual accounts",["Balance sheet","Profit and loss","Cash flow","Borrowings"]],
  ["MGT-7","Annual return",["Shareholders","Group companies","Board and meetings","Top pay"]],
  ["PAS-3","Return of allotment",["Issue date","Price","Amount raised","Valuation"]],
  ["CHG-1","Charges",["The lender","Amount secured","Rate of interest","Date created","Open or satisfied"]],
  ["MGT-14","Resolutions",["Date","Subject","Special or ordinary"]],
] as const;
export default function Forms() {
  const [i, setI] = useState(3);
  const [code, name, facts] = forms[i];
  return (
    <div className="split forms-split">
      <div className="forms-list">{forms.map((f, n) => <button key={f[0]} className={n === i ? "form on" : "form"} onClick={() => setI(n)}>{f[1]}<small>{f[0]}</small></button>)}</div>
      <div className="forms-detail"><h3><span className="hl">{code}</span> {name}</h3><ul className="ticks">{facts.map(f => <li key={f}>{f}</li>)}</ul></div>
    </div>
  );
}

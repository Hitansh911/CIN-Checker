import Link from "next/link";
import Search from "@/components/Search";
import Tabs from "@/components/Tabs";
import Leads from "@/components/Leads";
import Forms from "@/components/Forms";
import { companies } from "@/lib/data";
export default function Home() {
  return (<>
    <section className="hero">
      <h1>India’s company filings, <span className="hl">analysed.</span></h1>
      <p>Know any company before you deal with it. Find the ones worth pursuing, and reach the decision maker. All from audited accounts and certified filings.</p>
      <Search />
      <div className="chips">Try <Link href="/company/DEMO-C001">Sahyadri Demo</Link><Link href="/company/DEMO-C002">Godavari Sample</Link><Link href="/director/90000002">Ravi Sample</Link></div>
      <a className="btn pill" href="#demo">See it on a demo company ↓</a>
    </section>
    <main>
      <section id="demo" className="split">
        <div><h2>What is this company, on one screen?</h2><ul className="ticks"><li>Revenue and net worth</li><li>Who runs it</li><li>Charges, open and satisfied</li></ul></div>
        <div className="card"><h3>{companies[0].name}</h3><Tabs c={companies[0]} /></div>
      </section>
      <section><h2>Which companies should I pursue, and who do I call?</h2><Leads /></section>
      <section><h2>Every company tells MCA more than you think. <span className="soft">Open a form and see.</span></h2><Forms /></section>
      <section><h2>The data is public. <span className="soft">Getting it, and making sense of it, is the work.</span></h2>
        <dl>{[["Filings on MCA","Many separate files","Downloaded and read one at a time"],["In this product","1 search","One report, with each figure sourced"]].map(([a,b,c]) => <div key={a}><dt>{a}</dt><dd>{b}</dd><p>{c}</p></div>)}</dl>
        <Link className="btn" href="/search">Search a company</Link></section>
    </main>
  </>);
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { companies, directors } from "@/lib/data";
export default async function Page({ params }: { params: Promise<{ din: string }> }) {
  const { din } = await params;
  const d = directors.find(x => x.din === din);
  if (!d) notFound();
  return <main className="page-main"><h1>{d.name}</h1><p>DIN {d.din}</p><h2>Companies</h2>
    <ul>{companies.filter(c => (c.dins as readonly string[]).includes(din)).map(c => <li key={c.cin}><Link href={`/company/${c.cin}`}>{c.name}</Link></li>)}</ul></main>;
}

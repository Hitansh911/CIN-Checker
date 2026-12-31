import { notFound } from "next/navigation";
import Tabs from "@/components/Tabs";
import { companies } from "@/lib/data";
export default async function Page({ params }: { params: Promise<{ cin: string }> }) {
  const { cin } = await params;
  const c = companies.find(x => x.cin === cin);
  if (!c) notFound();
  return <main className="page-main"><h1>{c.name}</h1><p>{c.cin}</p><Tabs key={c.cin} c={c} /></main>;
}

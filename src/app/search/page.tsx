import Search from "@/components/Search";
export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  const t = tab === "directors" ? "directors" : "companies";
  return <main className="page-main"><h1>Search</h1><Search key={t} initial={t} /></main>;
}

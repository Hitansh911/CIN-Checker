import { redirect } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  if (decoded.toLowerCase() === "cin checker") {
    redirect("/tools/cin-checker");
  }
  return <main><h1>{decoded}</h1><p>This page is not part of the demo yet.</p></main>;
}

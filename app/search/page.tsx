import type { Metadata } from "next";
import { ResultList } from "@/components/Archive";
import { searchEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Search - Seek Wisdom" },
  robots: { index: false, follow: true },
};

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ s?: string | string[] }> };

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = params.s;
  const query = (Array.isArray(raw) ? raw[0] : raw ?? "").trim();
  const results = query ? searchEntries(query) : [];

  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>{query || "Search"}</h1>
      </header>
      <form className="search-form" action="/" method="get" role="search">
        <label className="sr-only" htmlFor="search-page">
          Search
        </label>
        <input id="search-page" type="search" name="s" placeholder="Search the archive" defaultValue={query} />
        <button type="submit">Search</button>
      </form>
      {query ? <ResultList posts={results} /> : <p className="empty">Type a word to search the archive.</p>}
    </main>
  );
}

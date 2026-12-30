import type { Metadata } from "next";
import { ArchiveBody, homeHref } from "@/components/Archive";
import { posts, site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Articles - Seek Wisdom" },
  description: "Earlier Seek Wisdom notes on mindset, writing, and daily practice.",
  alternates: { canonical: "/archive/" },
};

export default function ArticlesPage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Archive</h1>
        <p>{posts.length} notes from {site.name}.</p>
      </header>
      <ArchiveBody posts={posts} page={1} hrefFor={homeHref} />
    </main>
  );
}

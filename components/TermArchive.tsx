import { ArchiveBody } from "@/components/Archive";
import type { Entry } from "@/lib/types";
import { cleanText } from "@/lib/text";

export function TermArchive({
  kicker,
  title,
  description,
  posts,
  page,
  hrefFor,
}: {
  kicker: string;
  title: string;
  description?: string;
  posts: Entry[];
  page: number;
  hrefFor: (page: number) => string;
}) {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>{cleanText(title)}</h1>
        <p>{cleanText(description || kicker)}</p>
      </header>
      <ArchiveBody posts={posts} page={page} hrefFor={hrefFor} />
    </main>
  );
}

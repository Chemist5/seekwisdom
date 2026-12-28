import { ArchiveBody } from "@/components/Archive";
import type { Entry } from "@/lib/types";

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
        <p className="quiet-label">{kicker}</p>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </header>
      <ArchiveBody posts={posts} page={page} hrefFor={hrefFor} />
    </main>
  );
}

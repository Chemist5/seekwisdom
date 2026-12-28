import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page-shell">
      <h1>Page not found</h1>
      <p>
        That link does not match a page on Seek Wisdom. <Link href="/">Return home</Link>.
      </p>
    </main>
  );
}

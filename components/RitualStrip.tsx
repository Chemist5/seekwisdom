import Link from "next/link";

const ITEMS = [
  { href: "/quotes/", label: "Daily Quotes" },
  { href: "/merch/#deck", label: "Affirmation Deck" },
  { href: "/merch/#journal", label: "Daily Journal" },
  { href: "/youtube/", label: "YouTube Sessions" },
  { href: "/merch/#apparel", label: "Apparel" },
  { href: "/archive/", label: "Articles" },
];

export function RitualStrip() {
  return (
    <nav className="ritual-strip" aria-label="Ritual categories">
      {ITEMS.map((item) => (
        <Link key={item.label} href={item.href}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

import Link from "next/link";

const ITEMS = [
  { href: "/merch/#deck", label: "Affirmation Deck" },
  { href: "/merch/#journal", label: "Daily Journal" },
  { href: "/merch/#apparel", label: "Apparel" },
  { href: "/quotes/", label: "Daily Quotes" },
  { href: "/youtube/", label: "YouTube Sessions" },
  { href: "/archive/", label: "Articles" },
];

export function RitualStrip() {
  return (
    <nav className="ritual-strip" aria-label="Ritual categories">
      <div className="ritual-strip-inner">
        {ITEMS.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

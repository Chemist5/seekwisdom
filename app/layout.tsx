import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/content";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  style: ["normal", "italic"],
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { absolute: "Seek Wisdom" },
  description: "Practice wisdom every morning. Free wisdom, plus simple tools that keep the habit off your phone.",
  applicationName: site.name,
  alternates: {
    types: { "application/rss+xml": "/feed/" },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Seek Wisdom",
    description: "Practice wisdom every morning. Free wisdom, plus simple tools that keep the habit off your phone.",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Seek Wisdom",
    description: "Practice wisdom every morning. Free wisdom, plus simple tools that keep the habit off your phone.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header name={site.name} />
        {children}
        <Footer />
      </body>
    </html>
  );
}

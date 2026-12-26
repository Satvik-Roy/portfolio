import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { personal } from "@/data/personal";
import { competitiveProfiles } from "@/data/profiles";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://satvik-roy.vercel.app"),
  title: "Satvik Roy — Distributed Systems & AI Infrastructure",
  description:
    "Engineering portfolio of Satvik Roy: distributed execution engines, PostgreSQL MVCC schedulers, C++17 event brokers, and benchmarked systems infrastructure.",
  openGraph: {
    title: "Satvik Roy — Distributed Systems & AI Infrastructure",
    description:
      "Crucible (Go 1.26 + PostgreSQL 16 MVCC + Docker SDK) and SwiftTrack (C++17 poll()/WAL + Python asyncio DBSCAN + Node.js).",
    url: "https://satvik-roy.vercel.app",
    siteName: "Satvik Roy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satvik Roy — Distributed Systems & AI Infrastructure",
    description:
      "Crucible · SwiftTrack — Distributed execution engines, MVCC orchestration, and low-latency C++17 telemetry.",
  },
};

const themeInitScript = `
(() => {
  try {
    const stored = window.localStorage.getItem('${THEME_STORAGE_KEY}');
    const theme = stored === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  }
})();
`;

const codolioProfile = competitiveProfiles.find((p) => p.id === "codolio");

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  url: "https://satvik-roy.vercel.app",
  jobTitle: personal.title,
  email: personal.email,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "SRM Institute of Science and Technology",
  },
  sameAs: [
    ...personal.links.map((link) => link.url),
    ...(codolioProfile ? [codolioProfile.url] : []),
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-bg text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-accent focus:text-accent-ink focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>
        <PortfolioProvider>
          <div className="min-h-screen px-2 sm:px-4 md:px-6 py-2 sm:py-4">
            <div className="w-full max-w-[1440px] mx-auto border-t border-border">
              <Header />
              <main id="main-content">{children}</main>
              <Footer />
            </div>
          </div>
        </PortfolioProvider>
      </body>
    </html>
  );
}

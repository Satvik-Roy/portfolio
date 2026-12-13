import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PortfolioProvider } from "@/components/PortfolioProvider";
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
  title: "Satvik Roy — Distributed Systems & AI Infrastructure",
  description:
    "Engineering portfolio of Satvik Roy: distributed execution engines, PostgreSQL MVCC schedulers, C++17 event brokers, and benchmarked systems infrastructure.",
};

const themeInitScript = `
(() => {
  try {
    const stored = window.localStorage.getItem('${THEME_STORAGE_KEY}');
    const theme = stored === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = 'light';
    document.documentElement.style.colorScheme = 'light';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg text-ink font-sans antialiased">
        <PortfolioProvider>
          <div className="min-h-screen px-2 sm:px-4 md:px-6 py-2 sm:py-4">
            <div className="w-full max-w-[1440px] mx-auto border-t border-border">
              <Header />
              <main id="main-content">{children}</main>
              <Footer />
            </div>
          </div>
          <CommandPalette />
        </PortfolioProvider>
      </body>
    </html>
  );
}

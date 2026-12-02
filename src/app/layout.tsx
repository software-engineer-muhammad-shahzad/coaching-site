import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ReadingProgress } from "@/components/ScrollMotion";
import { ChromeTheme } from "@/components/ChromeTheme";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.brand,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body>
        <ChromeTheme>
          <a
            href="#main"
            className="sr-only rounded-full bg-action font-semibold text-on-action focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-50 focus:px-6 focus:py-3"
          >
            Skip to content
          </a>
          <Header />
          <ReadingProgress />
          <main id="main" tabIndex={-1} className="grow focus:outline-none">
            {children}
          </main>
          <Footer />
        </ChromeTheme>
      </body>
    </html>
  );
}

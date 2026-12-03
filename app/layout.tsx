import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { SiteFooter, ContactSection } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/lib/site";
import { personData, StructuredData } from "@/components/structured-data";
import "./globals.css";

const displayFont = localFont({
  src: [
    { path: "./fonts/newsreader-latin.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-italic-latin.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const textFont = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vincent — " + site.role,
    template: "%s | Vincent",
  },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: { title: "Vincent — " + site.role, description: site.description, images: ["/opengraph-image"], url: site.url, type: "website" },
  twitter: { card: "summary_large_image", title: "Vincent — " + site.role, description: site.description, images: ["/opengraph-image"], creator: "@0xVincentee" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={displayFont.variable + " " + textFont.variable}>
      <body>
        <StructuredData data={personData} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#main" className="skip-link">Skip to content</a>
          <SiteHeader />
          {children}
          <ContactSection />
          <SiteFooter />
        </ThemeProvider>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}

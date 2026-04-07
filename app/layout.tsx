import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vincent | 0xVincentee - Full-Stack Blockchain Engineer",
  description: "Full-Stack Blockchain Engineer building @swaparc_app & @BulkBlast_app. Shipped production-grade DeFi, privacy, and mobile tools across Solana & Arc. Ex-Solana Hackathon builder.",
  keywords: ["Blockchain", "Solana", "Next.js", "Smart Contracts", "DeFi", "Software Engineer", "0xVincentee"],
  authors: [{ name: "Vincent" }],
  openGraph: {
    title: "Vincent | 0xVincentee",
    description: "Full-Stack Blockchain Engineer building the future of DeFi and Mobile tools.",
    url: "https://0xvincentee.com",
    siteName: "0xVincentee Portfolio",
    images: [
      {
        url: "/profile-color.png",
        width: 800,
        height: 800,
        alt: "Vincent profile image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vincent | 0xVincentee",
    description: "Full-Stack Blockchain Engineer building the future of DeFi and Mobile tools.",
    creator: "@0xVincentee",
    images: ["/profile-color.png"],
  },
  icons: {
    icon: "/profile-color.png",
    shortcut: "/profile-color.png",
    apple: "/profile-color.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

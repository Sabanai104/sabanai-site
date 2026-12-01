import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { preferencesScript } from "@/providers/preferences";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const description =
  "iOS Software Engineer with 4+ years building high-traffic consumer apps — Pix at Porto Seguro Bank (500K+ avg. DAU) and OLX.";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gabriel Sabanai Trindade · iOS Software Engineer",
  description,
  keywords: ["iOS", "Swift", "SwiftUI", "UIKit", "Software Engineer", "Mobile", "Brasília"],
  authors: [{ name: "Gabriel Sabanai Trindade" }],
  openGraph: {
    title: "Gabriel Sabanai Trindade · iOS Software Engineer",
    description,
    type: "profile",
    images: ["/profile.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF9F4" },
    { media: "(prefers-color-scheme: dark)", color: "#16120F" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-lang="en"
      className={`${fraunces.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

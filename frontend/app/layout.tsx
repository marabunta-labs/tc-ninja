import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import CookieConsent from "../components/CookieConsent";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const TITLE = "T&C Ninja — Terms & Conditions Analyzer";
const DESCRIPTION =
  "Ask what social media Terms & Conditions really say. Plain-language answers about Instagram, TikTok, X and more, based on the official policies.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tc-ninja.vercel.app"),
  title: { default: TITLE, template: "%s | T&C Ninja" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "T&C Ninja",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  authors: [{ name: "Marabunta Labs", url: "https://marabunta-labs.vercel.app" }],
  verification: { google: "9E9qC957fjoZRJkZ-oF2MVGW07hf21zbklJXKRMtToY" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <CookieConsent privacyHref="/privacy" />
        <Analytics />
      </body>
    </html>
  );
}

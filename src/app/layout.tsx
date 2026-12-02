import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.appName} — ${siteConfig.organization}`,
    template: `%s | ${siteConfig.appName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.appName,
  authors: [{ name: siteConfig.organization }],
  icons: {
    icon: "/images/lbrdc.png",
    apple: "/images/lbrdc.png",
  },
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    siteName: siteConfig.appName,
    title: `${siteConfig.appName} — ${siteConfig.organization}`,
    description: siteConfig.description,
    images: [{ url: "/images/lbrdc.png", width: 512, height: 512, alt: siteConfig.appName }],
  },
  verification: siteConfig.googleSiteVerification
    ? { google: siteConfig.googleSiteVerification }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-emerald-200 selection:text-emerald-950">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import {
  buildLocalBusinessSchema,
  buildPageMetadata,
  buildWebSiteSchema,
} from "@/lib/seo";
import { ScrollRevealInit } from "@/components/ScrollRevealInit";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { AltitudeMeter } from "@/components/AltitudeMeter";
import { JsonLd } from "@/components/JsonLd";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading-family",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-family",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-family",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Skiing & Snowboarding in Gulmarg | Gulmarg Ski Mount Adventures",
    description:
      "Ski and snowboard courses, private lessons, equipment rental, snow bike rides, treks and camping in Gulmarg, Kashmir with a local team. WhatsApp +91 9797969932.",
    path: "/",
  }),
  metadataBase: new URL(siteConfig.domain),
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-180.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${outfit.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#0A0A0A] text-[#111418] antialiased">
        <JsonLd data={buildLocalBusinessSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <ScrollRevealInit />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#F2551D] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <AltitudeMeter />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

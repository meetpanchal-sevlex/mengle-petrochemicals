import React, { Suspense } from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { safeSanityFetch } from "@/sanity/lib/client";

/* ─── Premium Display Font (Headlines / Brand) ─── */
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* ─── Premium Body Font (UI text / paragraphs) ─── */
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* ─── Monospace (product codes / spec tables) ─── */
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

interface SeoSettingsDoc {
  ga4MeasurementId?: string;
  gscVerificationCode?: string;
  defaultMetaTitle?: string;
  defaultMetaDescription?: string;
  defaultKeywords?: string[];
}

const SEO_QUERY = `*[_type == "seoSettings"][0] {
  ga4MeasurementId,
  gscVerificationCode,
  defaultMetaTitle,
  defaultMetaDescription,
  defaultKeywords
}`;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await safeSanityFetch<SeoSettingsDoc | null>(SEO_QUERY, {}, null);

  const title =
    seo?.defaultMetaTitle ||
    "M. Engle Petrochemicals | Industrial Oil & Chemical Solutions";
  const description =
    seo?.defaultMetaDescription ||
    "M. Engle Petrochemicals (M. Engle Traders) is a PESO-authorized supplier of Light Diesel Oil (LDO), Furnace Oil, Solvents (MTO, C9, C10), Base Oils, and Aromatic Petrochemicals across India with depots in Ahmedabad & Indore.";

  return {
    title,
    description,
    keywords: seo?.defaultKeywords?.length
      ? seo.defaultKeywords
      : [
          "M Engle Petrochemicals",
          "M Engle Traders",
          "Light Diesel Oil supplier",
          "Furnace Oil supplier",
          "LDO supplier Ahmedabad",
          "LDO supplier Indore",
          "C9 Solvent",
          "C10 Solvent",
          "Mineral Turpentine Oil MTO",
          "Base Oil supplier",
          "PESO authorized oil supplier",
          "industrial fuel oil India",
        ],
    authors: [{ name: "M. Engle Petrochemicals" }],
    verification: seo?.gscVerificationCode
      ? { google: seo.gscVerificationCode }
      : undefined,
    openGraph: {
      title,
      description,
      url: "https://www.menglepetro.com",
      siteName: "M. Engle Petrochemicals",
      locale: "en_IN",
      type: "website",
    },
  };
}

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const seo = await safeSanityFetch<SeoSettingsDoc | null>(SEO_QUERY, {}, null);
  const trackingId = seo?.ga4MeasurementId?.trim() || 'G-XL59ZHDPNM';
  const isGtm = trackingId.startsWith('GTM-');

  return (
    <html
      lang="en"
      className={`${sora.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FAFAFA] text-[#0B1120] antialiased flex flex-col">
        {trackingId && (
          <>
            <Script
              src={
                isGtm
                  ? `https://www.googletagmanager.com/gtm.js?id=${trackingId}`
                  : `https://www.googletagmanager.com/gtag/js?id=${trackingId}`
              }
              strategy="afterInteractive"
            />
            <Script id="google-tag-init" strategy="afterInteractive">
              {isGtm
                ? `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                `
                : `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${trackingId}');
                `}
            </Script>
          </>
        )}
        <Suspense fallback={<div className="h-20 bg-white border-b border-neutral-200/50" />}>
          <Navbar />
        </Suspense>
        <div className="flex-1 flex flex-col">
          {children}
        </div>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

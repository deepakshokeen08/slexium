import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import ConditionalHeader from "@/components/ConditionalHeader";
import Footer from "@/components/Footer";
import FloatingSpeedDial from "@/components/FloatingSpeedDial";
import ScrollToTop from "@/components/ScrollToTop";
import CustomChatBot from "@/components/CustomChatBot";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://slexium.com'),
  title: "AI Dental Automation - Recover $25K Monthly | Slexium",
  description: "Stop losing $20K/month to missed calls & no-shows. 10 AI agents automate scheduling, reactivate patients & boost revenue 24/7. HIPAA-compliant. 30-day setup.",
  keywords: [
    "AI automation for dental practices",
    "dental AI receptionist",
    "patient reactivation automation",
    "dental practice management AI",
    "dental appointment scheduling automation",
    "reduce missed calls dental practice",
    "dental no-show prevention",
    "automated dental follow-up",
    "dental practice revenue recovery",
    "AI for dentists"
  ],
  authors: [{ name: "Slexium" }],
  openGraph: {
    title: "AI Automation for Dental Practices | Slexium",
    description: "10 AI agents working 24/7 to fill your schedule, recover lost revenue, and eliminate staff burnout. Join practices recovering $10K-$25K monthly.",
    url: "https://slexium.com",
    siteName: "Slexium",
    images: [
      {
        url: "/after-ai.jpg",
        width: 1200,
        height: 630,
        alt: "Slexium AI Automation Dashboard"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation for Dental Practices | Slexium",
    description: "Stop losing $20K/month to missed calls and no-shows. 10 AI agents automate your front desk 24/7.",
    images: ["/after-ai.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  alternates: {
    canonical: "https://slexium.com"
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // LocalBusiness Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Slexium",
    "description": "AI automation and growth agency for dental practices. Specializing in AI receptionists, patient reactivation, and revenue optimization.",
    "url": "https://slexium.com",
    "logo": "https://slexium.com/icon-192.png",
    "image": "https://slexium.com/after-ai.jpg",
    "email": "support@slexium.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Delhi",
      "addressCountry": "IN"
    },
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "priceRange": "$$$",
    "sameAs": [
      "https://www.linkedin.com/in/deepak-shokeen-5b0713293"
    ]
  };

  // SoftwareApplication Schema
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Slexium AI Automation Platform",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web-based",
    "description": "AI-powered automation platform for dental practices with 10 specialized AI agents for patient management, scheduling, and revenue recovery.",
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "lowPrice": "1499",
      "highPrice": "5499",
      "priceValidUntil": "2026-12-31"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "ratingCount": "47",
      "bestRating": "5",
      "worstRating": "1"
    },
    "featureList": [
      "24/7 AI receptionist",
      "Automated appointment scheduling",
      "Patient reactivation campaigns",
      "No-show prevention",
      "Revenue analytics",
      "HIPAA compliance",
      "Multi-location support",
      "Practice management integration"
    ]
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* Mobile Optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        {/* LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {/* SoftwareApplication Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareSchema),
          }}
        />
      </head>
      <body className="antialiased bg-black text-white">
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}

        <Providers>
          <ConditionalHeader />
          {children}
          <Footer />
          <ScrollToTop />
          <FloatingSpeedDial />
          <CustomChatBot />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

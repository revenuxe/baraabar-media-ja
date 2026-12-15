import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import {
  defaultOgImage,
  organizationSchema,
  siteUrl,
  websiteSchema,
} from "@/lib/seo";
import Providers from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Baraabar Creative Agency | Creative Agency in Bengaluru",
    template: "%s | Baraabar Creative Agency",
  },
  description:
    "Baraabar is a Bengaluru creative agency for brand strategy, AI video, ad films, UGC, product photography, brand shoots, motion graphics and performance creative.",
  authors: [{ name: "Baraabar Creative Agency" }],
  creator: "Baraabar Creative Agency",
  publisher: "Baraabar Creative Agency",
  applicationName: "Baraabar Creative Agency",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Baraabar Creative Agency",
    url: "/",
    title: "Baraabar Creative Agency | Creative Agency in Bengaluru",
    description:
      "AI video, ad films, UGC, product shoots and brand films built faster with AI and finished by real filmmakers.",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Baraabar Creative Agency logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baraabar Creative Agency | Creative Agency in Bengaluru",
    description:
      "AI video, ad films, UGC, product shoots and brand films built faster with AI and finished by real filmmakers.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18430311742"
          strategy="afterInteractive"
        />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18430311742');
          `}
        </Script>
      </head>
      <body>
        <Providers>{children}</Providers>
        <JsonLd data={[organizationSchema, websiteSchema]} />
      </body>
    </html>
  );
}

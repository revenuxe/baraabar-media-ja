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
    default: "Baraabar | Web Design & Digital Marketing in Bengaluru",
    template: "%s | Baraabar",
  },
  description:
    "Baraabar builds responsive websites and runs SEO, social media, email, lead generation and advertising campaigns in Bengaluru.",
  authors: [{ name: "Baraabar" }],
  creator: "Baraabar",
  publisher: "Baraabar",
  applicationName: "Baraabar",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    siteName: "Baraabar",
    url: "/",
    title: "Baraabar | Web Design & Digital Marketing in Bengaluru",
    description:
      "Baraabar builds responsive websites and runs SEO, social media, email, lead generation and advertising campaigns in Bengaluru.",
    images: [
      {
        url: defaultOgImage,
        width: 2171,
        height: 724,
        alt: "Baraabar logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baraabar | Web Design & Digital Marketing in Bengaluru",
    description:
      "Baraabar builds responsive websites and runs SEO, social media, email, lead generation and advertising campaigns in Bengaluru.",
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
    <html lang="en-IN">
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

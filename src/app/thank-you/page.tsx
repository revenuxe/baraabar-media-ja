import type { Metadata } from "next";
import ThankYou from "@/legacy-pages/ThankYou";
import Script from "next/script";
import { createSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Thank You",
  description: "Thank you for contacting Baraabar Creative Agency.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <>
      <Script id="google-ads-lead-conversion" strategy="afterInteractive">
        {`gtag('event', 'conversion', { send_to: 'AW-18430311742' });`}
      </Script>
      <ThankYou />
    </>
  );
}

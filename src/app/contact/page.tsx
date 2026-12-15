import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Contact from "@/legacy-pages/Contact";
import { breadcrumbSchema, createSeoMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Contact Baraabar | Creative Agency in Bengaluru",
  description:
    "Brief Baraabar on your next AI video, ad film, UGC, product shoot, motion graphics or brand campaign. Bengaluru-based creative agency. We respond within 24 hours.",
  path: "/contact",
  keywords: [
    "contact Baraabar Creative Agency",
    "creative agency Bengaluru contact",
    "hire video production company Bengaluru",
    "ad film production company Bangalore",
    "UGC agency India",
    "product shoot studio",
    "brand shoot",
    "AI media company contact",
    "get a quote video production",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "ContactPage",
            name: "Contact Baraabar Creative Agency",
            description:
              "Contact Baraabar for AI video production, ad films, UGC, product shoots, brand shoots and performance creative.",
            path: "/contact",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <Contact />
    </>
  );
}

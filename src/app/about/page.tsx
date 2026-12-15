import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import AboutUs from "@/legacy-pages/AboutUs";
import { breadcrumbSchema, createSeoMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "About Baraabar | Creative Agency in Bengaluru",
  description:
    "Meet Baraabar, a Bengaluru creative agency combining generative AI, filmmaking and performance creative to ship brand videos, UGC and product content faster.",
  path: "/about",
  keywords: [
    "about Baraabar Creative Agency Bengaluru",
    "creative agency Bengaluru",
    "AI media agency",
    "AI video studio",
    "content production India",
    "ad film studio",
    "UGC agency",
    "AI creative agency",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "AboutPage",
            name: "About Baraabar Creative Agency",
            description:
              "Baraabar blends generative AI with production craft for AI video, ad films, UGC, product shoots and brand content.",
            path: "/about",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <AboutUs />
    </>
  );
}

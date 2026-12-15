import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Index from "@/legacy-pages/Index";
import {
  breadcrumbSchema,
  createSeoMetadata,
  serviceItemListSchema,
  webPageSchema,
} from "@/lib/seo";
import { serviceList } from "@/data/serviceDetails";

export const metadata: Metadata = createSeoMetadata({
  title: "Baraabar Creative Agency | Creative Strategy, Video & Brand Content",
  description:
    "Baraabar Creative Agency is a Bengaluru-based creative agency producing brand strategy, AI videos, ad films, UGC ads, product shoots, motion graphics and high-performing brand content.",
  path: "/",
  keywords: [
    "AI video production company",
    "ad film production company Bangalore",
    "UGC agency India",
    "AI media company",
    "product photography Bangalore",
    "brand shoot agency",
    "performance creative agency",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Baraabar Creative Agency",
            description:
              "AI video production, ad films, UGC, product photography, brand shoots and performance creative for modern brands.",
            path: "/",
          }),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          serviceItemListSchema(serviceList),
        ]}
      />
      <Index />
    </>
  );
}

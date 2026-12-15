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
  title: "Creative Agency in Bangalore | Video, Ads & Brand Content | Baraabar",
  description:
    "Baraabar is a creative agency in Bangalore producing brand strategy, AI videos, ad films, UGC ads, product shoots, motion graphics and high-performing brand content.",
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

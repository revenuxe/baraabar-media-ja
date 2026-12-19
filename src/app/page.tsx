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
  title: "Web Design & Digital Marketing in Bangalore",
  description:
    "Baraabar builds responsive websites and runs SEO, social media, email, lead generation and advertising campaigns in Bengaluru.",
  path: "/",
  keywords: ["web design Bengaluru", "SEO", "digital marketing Bengaluru"],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Baraabar",
            description:
              "Baraabar builds responsive websites and runs SEO, social media, email, lead generation and advertising campaigns in Bengaluru.",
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

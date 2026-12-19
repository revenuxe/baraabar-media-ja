import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ServicesPage from "@/legacy-pages/ServicesPage";
import {
  breadcrumbSchema,
  createSeoMetadata,
  serviceItemListSchema,
  webPageSchema,
} from "@/lib/seo";
import { serviceList } from "@/data/serviceDetails";

export const metadata: Metadata = createSeoMetadata({
  title: "Web Design & Digital Marketing Services",
  description:
    "Compare web design, SEO, social media, email marketing, lead generation and Google Ads services. Explore deliverables and request a quote.",
  path: "/services",
  keywords: ["web design Bengaluru", "SEO", "digital marketing Bengaluru"],
});

export default function ServicesRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            name: "Baraabar Services",
            description:
              "Compare web design, SEO, social media, email marketing, lead generation and Google Ads services. Explore deliverables and request a quote.",
            path: "/services",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          serviceItemListSchema(serviceList),
        ]}
      />
      <ServicesPage />
    </>
  );
}

import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailPage from "@/legacy-pages/ServiceDetailPage";
import { serviceDetails } from "@/data/serviceDetails";
import {
  breadcrumbSchema,
  createSeoMetadata,
  faqSchema,
  serviceSchema,
  webPageSchema,
} from "@/lib/seo";

type ServiceParams = {
  slug: string;
};

export function generateStaticParams(): ServiceParams[] {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ServiceParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = serviceDetails[slug];

  if (!detail) {
    return {
      title: "Service Not Found | Baraabar",
    };
  }

  return createSeoMetadata({
    title: `${detail.heading} in Bengaluru`,
    description:
      detail.heading +
      " from Baraabar. " +
      detail.shortDesc +
      " " +
      detail.cta +
      ".",
    path: `/services/${detail.slug}`,
    keywords: detail.keywords,
  });
}

export default async function ServiceRoutePage({
  params,
}: {
  params: Promise<ServiceParams>;
}) {
  const { slug } = await params;

  if (!serviceDetails[slug]) {
    const retired = [
      "ai-video-production",
      "product-photography",
      "ugc-content",
      "ad-film-production",
      "brand-shoots",
      "performance-creative",
      "motion-graphics",
      "podcast-video",
      "ai-avatars",
      "ecommerce-video",
      "social-content",
      "scripts-storyboards",
    ];
    if (retired.includes(slug)) redirect("/services");
    notFound();
  }

  const detail = serviceDetails[slug];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: detail.heading,
            description:
              detail.heading +
              " from Baraabar. " +
              detail.shortDesc +
              " " +
              detail.cta +
              ".",
            path: `/services/${detail.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: detail.title, path: `/services/${detail.slug}` },
          ]),
          serviceSchema(detail),
          faqSchema(detail.faqs),
        ]}
      />
      <ServiceDetailPage slug={slug} />
    </>
  );
}

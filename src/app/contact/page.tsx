import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Contact from "@/legacy-pages/Contact";
import { breadcrumbSchema, createSeoMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Contact Our Bengaluru Team",
  description:
    "Request a website quote or a free SEO audit from Baraabar. Share your goals online or contact our Bengaluru team by phone, email or WhatsApp.",
  path: "/contact",
  keywords: ["web design Bengaluru", "SEO", "digital marketing Bengaluru"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "ContactPage",
            name: "Contact Baraabar",
            description:
              "Request a website quote or a free SEO audit from Baraabar. Share your goals online or contact our Bengaluru team by phone, email or WhatsApp.",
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

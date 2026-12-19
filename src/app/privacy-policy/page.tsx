import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PrivacyPolicy from "@/legacy-pages/PrivacyPolicy";
import { breadcrumbSchema, createSeoMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Privacy Policy | How We Protect Your Data",
  description:
    "How Baraabar collects, stores and protects personal information.",
  path: "/privacy-policy",
  keywords: ["Baraabar privacy policy"],
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Privacy Policy",
            description:
              "How Baraabar collects, stores and protects personal information.",
            path: "/privacy-policy",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />
      <PrivacyPolicy />
    </>
  );
}

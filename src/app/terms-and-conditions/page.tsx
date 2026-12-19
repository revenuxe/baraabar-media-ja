import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import TermsConditions from "@/legacy-pages/TermsConditions";
import { breadcrumbSchema, createSeoMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Terms & Conditions | Service Agreement",
  description:
    "Baraabar service terms covering scope, payments, deliverables and revisions.",
  path: "/terms-and-conditions",
  keywords: ["Baraabar terms and conditions"],
});

export default function TermsConditionsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Terms and Conditions",
            description:
              "Baraabar service terms covering scope, payments, deliverables and revisions.",
            path: "/terms-and-conditions",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms and Conditions", path: "/terms-and-conditions" },
          ]),
        ]}
      />
      <TermsConditions />
    </>
  );
}

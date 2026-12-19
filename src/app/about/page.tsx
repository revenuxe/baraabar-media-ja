import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import AboutUs from "@/legacy-pages/AboutUs";
import { breadcrumbSchema, createSeoMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "About Baraabar, a Venture of Revenuxe",
  description:
    "Meet Baraabar, a Bengaluru web design and digital marketing team and a venture of Revenuxe. See how we plan, build and improve websites and campaigns.",
  path: "/about",
  keywords: ["web design Bengaluru", "SEO", "digital marketing Bengaluru"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "AboutPage",
            name: "About Baraabar",
            description:
              "Meet Baraabar, a Bengaluru web design and digital marketing team and a venture of Revenuxe. See how we plan, build and improve websites and campaigns.",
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

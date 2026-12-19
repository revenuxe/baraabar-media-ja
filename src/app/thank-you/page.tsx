import type { Metadata } from "next";
import ThankYou from "@/legacy-pages/ThankYou";
import { createSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({
  title: "Thank You",
  description:
    "Your enquiry has reached Baraabar. Our team will follow up with you.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return <ThankYou />;
}

import type { Metadata } from "next";
import type { ServiceDetail } from "@/data/serviceDetails";

export const siteUrl = "https://www.baraabar.com";
export const revenuxeUrl = "https://www.revenuxe.com/";
export const siteName = "Baraabar";
export const defaultOgImage = "/baraabar-logo.webp";

export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();

type SeoMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  image?: string;
};

export const createSeoMetadata = ({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  image = defaultOgImage,
}: SeoMetadataInput): Metadata => ({
  title: {absolute: title.includes("Baraabar") ? title : title + " | Baraabar"},
  description,
  alternates: {
    canonical: absoluteUrl(path),
  },
  keywords,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName,
    title,
    description,
    url: path,
    images: [
      {
        url: image,
        ...(image === defaultOgImage && { width: 2171, height: 724 }),
        alt: "Baraabar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
  robots: noIndex
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
});

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: "Baraabar",
  alternateName: "Baraabar",
  description:
    "Baraabar builds responsive websites and runs SEO, social media, email, lead generation and advertising campaigns in Bengaluru.",
  url: siteUrl,
  logo: absoluteUrl("/baraabar-logo.webp"),
  image: absoluteUrl(defaultOgImage),
  telephone: "+919886285028",
  email: "baraabar.com@gmail.com",
  parentOrganization: {"@type":"Organization",name:"Revenuxe",url:revenuxeUrl},
  areaServed: [
    "India",
    "Bangalore",
    "Mumbai",
    "Delhi",
    "Hyderabad",
    "Dubai",
    "Global remote",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "575, 8th Main Rd, HBR Layout 5th Block, HRBR Layout, Nagavara",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560043",
    addressCountry: "IN",
  },
  sameAs: ["https://www.instagram.com/thebaraabar/","https://www.linkedin.com/company/baraabar/"],
  knowsAbout: [
    "Web development",
    "SEO",
    "Social media marketing",
    "Email marketing",
    "Lead generation",
    "Ads management",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
  inLanguage: "en-IN",
};

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const webPageSchema = ({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name,
  description,
  isPartOf: {
    "@id": `${siteUrl}/#website`,
  },
  about: {
    "@id": `${siteUrl}/#organization`,
  },
  inLanguage: "en-IN",
});

export const serviceSchema = (detail: ServiceDetail) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(`/services/${detail.slug}`)}#service`,
  name: detail.title,
  description: detail.longDesc.replace(/<\/?br>/g, " "),
  serviceType: detail.title,
  url: absoluteUrl(`/services/${detail.slug}`),
  provider: {
    "@id": `${siteUrl}/#organization`,
  },
  areaServed: organizationSchema.areaServed,
  mainEntityOfPage: {"@id": absoluteUrl("/services/"+detail.slug)+"#webpage"},
});

export const faqSchema = (faqs: ServiceDetail["faqs"]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
});

export const serviceItemListSchema = (services: ServiceDetail[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    description: service.shortDesc,
    url: absoluteUrl(`/services/${service.slug}`),
  })),
});

import Link from "next/link";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { locations, directoryPath } from "@/data/locations";
import JsonLd from "@/components/JsonLd";
import { createSeoMetadata,webPageSchema,breadcrumbSchema,absoluteUrl } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Areas We Serve | Bangalore, Hyderabad & Dubai",
  description:
    "Find web design, SEO, Google Ads and lead generation services for your area in Bangalore, Hyderabad or Dubai.",
  path: directoryPath,
});

export default function Areas() {
  return (
    <>
      <JsonLd data={[
        webPageSchema({type:"CollectionPage",name:"Areas we serve",path:directoryPath,description:"Explore web design and marketing services in Bangalore, Hyderabad and Dubai."}),
        breadcrumbSchema([{name:"Home",path:"/"},{name:"Areas we serve",path:directoryPath}]),
        {"@context":"https://schema.org","@type":"ItemList",itemListElement:locations.map(({city,citySlug},index)=>({"@type":"ListItem",position:index+1,name:city,url:absoluteUrl(directoryPath+"/"+citySlug)}))}
      ]}/>
      <Navbar />
      <main>
        <section className="section-shell">
          <h1 className="display">
            Areas we <mark>serve</mark>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-700">
            Choose your neighbourhood for a website planning example, or explore
            marketing services for your city.
          </p>
          {locations.map(({ city, links, citySlug }) => (
            <section key={city} className="mt-12 border-t pt-6">
              <h2 className="text-3xl">
                <Link href={directoryPath + "/" + citySlug}>{city} ↗</Link>
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {links.slice(1).map(({ slug, label }) => (
                  <Link
                    prefetch={false}
                    key={slug}
                    href={directoryPath + "/" + slug}
                    className="border rounded-xl px-4 py-3 hover:border-accent"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </section>
      </main>
      <FooterSection />
    </>
  );
}

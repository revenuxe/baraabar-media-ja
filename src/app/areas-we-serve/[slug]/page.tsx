import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import ServiceArt from "@/components/ServiceArt";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { locations, locationPages, directoryPath } from "@/data/locations";
import { localBriefs } from "@/data/localBriefs";
import { serviceDetails } from "@/data/serviceDetails";
import {
  absoluteUrl,
  breadcrumbSchema,
  createSeoMetadata,
  webPageSchema,
  siteUrl,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  locationPages.map(({ slug }) => ({ slug }));

function getPage(slug: string) {
  const page = locationPages.find((p) => p.slug === slug);
  if (!page) notFound();
  const group = locations.find((g) => g.city === page.city)!;
  const item = serviceDetails[page.service];
  const place = page.service === "web-design" ? page.label : page.city;
  const area = place === page.city ? place : place + ", " + page.city;
  const title = item.heading + " in " + area;
  const path = directoryPath + "/" + slug;
  const [example, challenge, solution] = localBriefs[slug];
  const description =
    title + ". " + item.shortDesc + " Explore " + example.toLowerCase() + ".";
  return {
    group,
    item,
    place,
    area,
    title,
    path,
    example,
    challenge,
    solution,
    description,
  };
}

export async function generateMetadata({ params }: Props) {
  const { title, path, description } = getPage((await params).slug);
  return createSeoMetadata({ title, path, description });
}

export default async function LocalService({ params }: Props) {
  const { slug } = await params;
  const {
    group,
    item,
    place,
    area,
    title,
    path,
    example,
    challenge,
    solution,
    description,
  } = getPage(slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Areas we serve", path: directoryPath },
  ];
  if (slug !== group.citySlug)
    crumbs.push({
      name: group.city,
      path: directoryPath + "/" + group.citySlug,
    });
  const enquiry = item.heading + " · " + area;
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: title, path, description }),
          breadcrumbSchema([...crumbs, { name: title, path }]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": absoluteUrl(path)+"#service",
            mainEntityOfPage: {"@id":absoluteUrl(path)+"#webpage"},
            description,
            name: title,
            url: absoluteUrl(path),
            serviceType: item.heading,
            areaServed: {"@type":"Place", name:area},
            provider: { "@id": siteUrl + "/#organization" },
          },
        ]}
      />
      <Navbar />
      <main>
        <div className="section-shell !pt-0 !pb-0">
          <nav
            className="flex flex-wrap items-center gap-x-2 text-xs text-slate-600 sm:text-sm"
            aria-label="Breadcrumb"
          >
            {crumbs.map((c, index) => (
              <span key={c.path} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="text-slate-400">/</span>}
                <Link href={c.path} className="py-1 hover:underline">
                  {c.name}
                </Link>
              </span>
            ))}
          </nav>
          <section className="grid md:grid-cols-[3fr_2fr] items-center gap-8 pt-3 pb-10 md:pt-6">
            <div>
              <h1 className="display">
                {item.heading} in <mark>{place}</mark>
              </h1>
              <p className="my-6 max-w-lg text-lg text-slate-700">
                {item.shortDesc} Our Bengaluru team works with businesses in{" "}
                {area} and offers remote consultations.
              </p>
              <a className="action" href="#contact-form">
                {item.cta} ↗
              </a>
            </div>
            <div className="w-full max-w-xs mx-auto">
              <ServiceArt slug={item.slug} />
            </div>
          </section>
          <section className="panel">
            <span className="text-accent">Project example · {place}</span>
            <h2 className="text-3xl mt-3">{example}</h2>
            <p>{challenge}</p>
            <p>{solution}</p>
          </section>
          <section className="my-12">
            <div className="intro">
              <h2>
                <mark>What’s included</mark>
              </h2>
              <Link className="underline" href={"/services/" + item.slug}>
                Explore {item.heading} ↗
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {item.deliverables.map((d) => (
                <article className="project-card rounded-2xl p-5" key={d.title}>
                  <h3 className="text-xl">{d.title}</h3>
                  <p className="mt-3 text-slate-700">{d.copy}</p>
                </article>
              ))}
            </div>
          </section>
          <h2 className="text-2xl">More services in {group.city}</h2>
          <div className="flex flex-wrap gap-4 mt-4">
            {[group.places[0], ...group.campaigns]
              .filter((p) => p.slug !== slug)
              .map((p) => (
                <Link
                  className="underline underline-offset-4"
                  key={p.slug}
                  href={directoryPath + "/" + p.slug}
                >
                  {serviceDetails[p.service].heading}
                </Link>
              ))}
          </div>
        </div>
        <ContactForm
          key={slug}
          defaultProjectType={enquiry}
          brief={item.brief}
        />
      </main>
      <FooterSection />
    </>
  );
}

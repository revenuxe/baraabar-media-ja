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
  const [example, challenge, solution, check] = localBriefs[slug];
  const description =
    title + ". " + solution;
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
    check,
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
    check,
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
                {challenge}
              </p>
              <a className="action" href="#contact-form">
                {item.cta} ↗
              </a>
            </div>
            <div className="w-full max-w-xs mx-auto">
              <ServiceArt slug={item.slug} />
            </div>
          </section>
          <section className="panel mb-10">
            <span className="text-accent">Example brief · {place}</span>
            <h2 className="text-3xl mt-3">{example}</h2>
            <p>{solution}</p>
            <h3 className="mt-5 text-xl">How to test it</h3>
            <p>{check}</p>
            <Link className="inline-block mt-5 underline underline-offset-4" href={"/services/" + item.slug}>
              What’s included in {item.heading} ↗
            </Link>
          </section>
          {slug === group.citySlug && (
            <section className="mb-10">
              <h2 className="text-2xl mb-5">Website examples by neighbourhood</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {group.places.filter(p => p.slug !== slug).map(p => (
                  <Link className="project-card rounded-2xl p-5" key={p.slug} href={directoryPath + "/" + p.slug}>
                    <strong>{p.label} ↗</strong>
                    <span className="block text-slate-700">{localBriefs[p.slug][0]}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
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

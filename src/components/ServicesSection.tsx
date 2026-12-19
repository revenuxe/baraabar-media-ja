import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceList } from "@/data/serviceDetails";
import ServiceArt from "./ServiceArt";

export default function ServicesSection({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="services" className="section-shell">
      <div className="intro">
        <Heading>
          <mark>Services</mark>
        </Heading>
        <p>
          From a first Google search to a repeat order, we help Bangalore
          businesses reach customers and turn visits into enquiries.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {serviceList.map(({ slug, first, second }, i) => (
          <Link
            key={slug}
            href={"/services/" + slug}
            className={
              "service-reference-card " + ["light", "orange", "dark"][i % 3]
            }
          >
            <h2>
              <span>{first}</span> <span>{second}</span>
            </h2>
            <ServiceArt slug={slug} />
            <span className="learn">
              <ArrowUpRight /> Learn more
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

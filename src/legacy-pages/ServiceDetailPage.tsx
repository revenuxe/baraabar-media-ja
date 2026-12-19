import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  MapPin,
  ChartNoAxesCombined,
  PanelsTopLeft,
  MonitorSmartphone,
  Rocket,
  MessagesSquare,
  CalendarDays,
  Heart,
  Users,
  Mail,
  Workflow,
  LayoutTemplate,
  ClipboardCheck,
  GitBranch,
  ScanSearch,
  MousePointerClick,
  ChartPie,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";
import { serviceDetails } from "@/data/serviceDetails";

const icons = {
  seo: [FileSearch, MapPin, ChartNoAxesCombined],
  "web-design": [PanelsTopLeft, MonitorSmartphone, Rocket],
  "social-media": [MessagesSquare, CalendarDays, Heart],
  "email-marketing": [Users, Mail, Workflow],
  "lead-generation": [LayoutTemplate, ClipboardCheck, GitBranch],
  "ads-management": [ScanSearch, MousePointerClick, ChartPie],
};

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const item = serviceDetails[slug];
  const related = serviceDetails[item.related];
  const artwork = icons[slug as keyof typeof icons];
  return (
    <>
      <Navbar />
      <main>
        <HeroSection service={item} />
        <div className="section-shell !py-0">
          <section id="included" className="pt-8 pb-10">
            <Link
              href="/services"
              className="inline-block text-sm text-slate-600 mb-4 hover:underline"
            >
              ← All services
            </Link>
            <div className="intro">
              <h2>
                <mark>What’s included</mark>
              </h2>
              <p>{item.longDesc}</p>
            </div>
            <div className="grid gap-7 lg:grid-cols-3">
              {item.deliverables.map(({ title, copy }, i) => {
                const Icon = artwork[i];
                return (
                  <article
                    className={
                      "service-reference-card deliverable " +
                      ["light", "orange", "dark"][i]
                    }
                    key={title}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <h3>
                        <span>{title}</span>
                      </h3>
                      <div className="deliverable-icon" aria-hidden="true">
                        <Icon size={42} strokeWidth={1.6} />
                      </div>
                    </div>
                    <p>{copy}</p>
                  </article>
                );
              })}
            </div>
          </section>
          <section className="panel my-8 grid gap-6 items-center md:grid-cols-[2fr_3fr]">
            <div>
              <span className="text-sm text-accent font-semibold">Example</span>
              <h2 className="mt-2 text-3xl">{item.example}</h2>
            </div>
            <div>
              <p className="!mt-0">{item.scenario}</p>
              <a
                className="inline-flex items-center gap-2 mt-5 font-semibold text-accent"
                href={slug === "web-design" ? "/#projects" : "#contact-form"}
              >
                {slug === "web-design"
                  ? "Explore our websites"
                  : "Discuss your project"}{" "}
                <ArrowRight size={18} />
              </a>
            </div>
          </section>
          <section className="grid gap-6 py-8 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-3xl">Common questions</h2>
            <div>
              {item.faqs.map((f) => (
                <details key={f.q} className="group border-b">
                  <summary className="cursor-pointer flex justify-between items-center gap-4 py-5 font-semibold text-lg">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-2xl group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="text-slate-700 pb-6">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
          <Link
            className="flex items-center justify-between gap-4 rounded-xl bg-neutral-100 p-5 hover:bg-orange-100"
            href={"/services/" + related.slug}
          >
            <span>
              <small className="block text-slate-600">Related service</small>
              <strong>{related.heading}</strong>
            </span>
            <ArrowRight />
          </Link>
        </div>
        <ContactForm
          key={slug}
          defaultProjectType={slug === "seo" ? "Free SEO audit" : item.title}
          brief={item.brief}
        />
      </main>
      <FooterSection />
    </>
  );
}

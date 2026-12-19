import ProjectsSection from "@/components/ProjectsSection";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import FooterSection from "@/components/FooterSection";
import ContactForm from "@/components/ContactForm";

const steps = [
  [
    "Consultation",
    "We discuss your audience, the actions visitors should take and what a qualified enquiry means for your business.",
  ],
  [
    "Research and Strategy Development",
    "We review search demand, competitors and your current traffic to plan the pages and campaigns you need.",
  ],
  [
    "Implementation",
    "You review mobile layouts and copy before we build the site, connect forms and check tracking.",
  ],
  [
    "Monitoring and Optimization",
    "We follow the path from landing page to submission and test changes where people leave.",
  ],
  [
    "Reporting and Communication",
    "We walk through traffic, qualified leads and acquisition costs with you, including what changed and why.",
  ],
  [
    "Continual Improvement",
    "We use sales feedback to update offers, refine search terms and plan the next experiment.",
  ],
];

export function Process() {
  return (
    <section className="section-shell" id="process">
      <div className="intro">
        <h2>
          <mark>Our Working Process</mark>
        </h2>
        <p>From our first conversation to the next campaign.</p>
      </div>
      {steps.map(([title, body], i) => (
        <details key={title} name="process" open={i === 0} className="step">
          <summary>
            <span className="text-4xl">{i + 1}</span>
            {title}
          </summary>
          <p>{body}</p>
        </details>
      ))}
    </section>
  );
}

export default function Index() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <div className="service-ticker bg-accent text-black font-bold text-lg sm:text-2xl">
          <input className="sr-only" type="checkbox" id="pause-ticker" />
          <label htmlFor="pause-ticker" className="cursor-pointer">
            <span className="sr-only">Pause scrolling services</span>
          </label>
          <div className="ticker-window">
            {[0, 1].map((group) => (
              <div
                className="ticker-group"
                key={group}
                aria-hidden={group === 1}
              >
                {[0, 1, 2].map((copy) => (
                  <span key={copy} aria-hidden={copy !== 0}>
                    Web Design &amp; Development　✦　SEO　✦　Digital
                    Marketing　✦
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <ServicesSection />
        <ProjectsSection />
        <section className="section-shell">
          <div className="intro">
            <h2>
              <mark>Common Marketing Hurdles</mark>
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              [
                "Struggling to reach your audience?",
                "We match pages to the questions customers ask before they buy.",
              ],
              [
                "Unsure about marketing ROI?",
                "We trace enquiries and sales back to their source so you can see where your budget goes.",
              ],
              [
                "Website not working for you?",
                "We check mobile speed, confusing forms and the steps between a visit and a booking.",
              ],
            ].map(([q, a]) => (
              <article key={q} className="panel">
                <h3 className="text-2xl underline decoration-accent border-b pb-5">
                  {q}
                </h3>
                <p>{a}</p>
              </article>
            ))}
          </div>
          <div className="panel mt-16 flex flex-wrap justify-between items-center gap-6">
            <h2 className="text-3xl">Let’s make things happen</h2>
            <Link className="action" href="/contact">
              Get your free proposal ↗
            </Link>
          </div>
        </section>
        <section className="section-shell text-left" aria-labelledby="partners-title">
          <h2 id="partners-title" className="text-2xl sm:text-3xl">
            Partners <span className="text-accent">&amp;</span> Platforms
          </h2>
          <div className="mt-7 grid grid-cols-2 items-center mx-auto max-w-md">
            <div className="grid place-items-center border-r border-neutral-200 py-2">
              <img src="/platforms/meta-partner.svg" alt="Meta Business Partner" className="w-[78%] max-w-40" />
            </div>
            <img src="/platforms/google-partner.svg" alt="Google Partner" className="mx-auto w-[60%] max-w-28" />
          </div>
          <div className="my-6 flex items-center gap-4 text-xs font-medium uppercase tracking-widest text-neutral-600 before:h-px before:flex-1 before:bg-neutral-200 after:h-px after:flex-1 after:bg-neutral-200">
            Platforms we use
          </div>
          <ul className="mx-auto grid max-w-5xl grid-cols-5 items-center justify-items-center">
            {[
              ["Google Ads", "google-ads", "w-[55%] max-w-14"],
              ["Shopify", "shopify", "w-[92%] max-w-32"],
              ["WordPress", "wordpress", "w-full max-w-36 translate-y-[5%]"],
              ["Wix", "wix", "w-[64%] max-w-20"],
              ["Amazon", "amazon", "w-[86%] max-w-28 translate-y-[8%]"],
            ].map(([name, file, size]) => (
              <li key={file} className="grid w-full place-items-center">
                <img src={`/platforms/${file}.svg`} alt={name} className={size} />
              </li>
            ))}
          </ul>
        </section>
        <Process />
        <section className="section-shell">
          <div className="intro">
            <h2>
              <mark>Why Choose Us</mark>
            </h2>
          </div>
          <table className="w-full text-left text-sm sm:text-lg [&_td]:p-2 sm:[&_td]:p-5 [&_th]:p-2">
            <thead className="bg-muted">
              <tr>
                <th>Focus</th>
                <th>Baraabar</th>
                <th>Common pitfalls</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Strategy",
                  "A plan based on your sales goals",
                  "Same plan for every business",
                ],
                [
                  "Design",
                  "Mobile journeys tested before launch",
                  "Desktop-only reviews",
                ],
                ["Costs", "Scope and budget agreed upfront", "Unclear extras"],
                [
                  "Reporting",
                  "Enquiries and sales by channel",
                  "Traffic counts alone",
                ],
              ].map(([key, a, b]) => (
                <tr key={key} className="border-b">
                  <td>{key}</td>
                  <td>✓ {a}</td>
                  <td className="text-muted-foreground">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <ContactForm />
      </main>
      <FooterSection />
    </>
  );
}

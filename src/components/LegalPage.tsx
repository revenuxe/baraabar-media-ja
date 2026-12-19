import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

type Props = {
  title: string;
  summary: string;
  sections: [string, string][];
};

export default function LegalPage({ title, summary, sections }: Props) {
  return (
    <>
      <Navbar />
      <main>
        <div className="section-shell !pt-6">
          <article className="mx-auto max-w-3xl text-neutral-900">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
            <p className="mt-3 text-sm text-slate-600">Updated 19 December 2026</p>
            <p className="my-7 border-l-4 border-orange-500 pl-4 text-lg">{summary}</p>
            {sections.map(([heading, body]) => (
              <section key={heading} className="border-t border-neutral-200 py-6">
                <h2 className="text-xl font-semibold sm:text-2xl">{heading}</h2>
                <p className="mt-3 whitespace-pre-line leading-7 text-slate-700">{body}</p>
              </section>
            ))}
            <h2 className="text-xl font-semibold">Contact Baraabar</h2>
            <address className="mt-3 leading-7 not-italic">
              <a className="underline" href="mailto:baraabar.com@gmail.com">baraabar.com@gmail.com</a>
              <br /><a className="underline" href="tel:+919886285028">+91 98862 85028</a>
              <br />575, 8th Main Road, HBR Layout 5th Block, Nagavara, Bengaluru, Karnataka 560043, India
            </address>
          </article>
        </div>
      </main>
      <FooterSection />
    </>
  );
}

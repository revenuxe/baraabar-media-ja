import { revenuxeUrl } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { Process } from "./Index";
import Link from "next/link";

export default function AboutUs() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section-shell">
          <h1 className="display">
            About <mark>Baraabar</mark>
          </h1>
          <p className="max-w-2xl text-xl leading-relaxed my-8">
            We’re a Bengaluru web design and digital marketing team. We bring
            development, search, social media, email and paid campaigns together
            so you can follow the journey from a first visit to a sale.
          </p>
          <Link className="action" href="/services">
            Explore services ↗
          </Link>
        </section>
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-orange-200 bg-orange-50 px-6 py-7 sm:px-10">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">A Venture of <span className="underline decoration-accent underline-offset-4">Revenuxe</span></h2>
              <p className="mt-3 max-w-xl text-slate-700">Baraabar is part of Revenuxe. Our team focuses on web design and digital marketing, while Revenuxe builds custom software, SaaS products and AI systems.</p>
            </div>
            <a href={revenuxeUrl} className="inline-flex items-center gap-3 rounded-xl bg-neutral-950 px-5 py-3 font-semibold text-white hover:text-accent">Visit Revenuxe <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <Process />
      </main>
      <FooterSection />
    </>
  );
}

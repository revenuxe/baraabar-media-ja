"use client";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { links } from "./Navbar";
import WhatsAppButton from "./WhatsAppButton";
import { serviceList } from "@/data/serviceDetails";
import { directoryPath, locations } from "@/data/locations";

export default function FooterSection() {
  return (
    <footer className="section-shell foot">
      <div className="flex flex-col gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-xl text-white sm:text-2xl lg:text-3xl">
          Ready to <span className="text-accent">launch?</span>
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:max-w-sm sm:w-full">
          <a
            href="tel:+919886285028"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-black hover:bg-orange-400"
            onClick={(event) => {
              event.preventDefault();
              const url = "tel:+919886285028";
              let navigated = false;
              const callback = () => {
                if (navigated) return;
                navigated = true;
                window.location.assign(url);
              };
              window.gtag?.("event", "conversion", {
                send_to: "AW-18430311742/LVeKCOjrhM0dEL76oNRE",
                value: 1.0,
                currency: "INR",
                event_callback: callback,
              });
              window.setTimeout(callback, 1000);
            }}
          >
            <Phone size={16} aria-hidden="true" />
            <span className="sm:hidden">Call us</span>
            <span className="hidden sm:inline">+91 9886285028</span>
          </a>
          <a
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/40 font-semibold text-white hover:border-accent"
            href="https://wa.me/919886285028"
          >
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 py-6 lg:py-9">
        <div>
          <Link href="/" className="block w-fit">
            <img
              src="/baraabar-logo.webp"
              alt="Baraabar Venture & Product Studio"
              width={2171}
              height={724}
              className="h-auto w-40 brightness-0 invert"
            />
          </Link>
          <p className="mt-1 mb-3 max-w-xs leading-relaxed">
            Web design, development and digital marketing from Bengaluru.
          </p>
          <a href="https://www.instagram.com/thebaraabar/">Instagram ↗</a> ·{" "}
          <a href="https://www.linkedin.com/company/baraabar/">LinkedIn ↗</a>
        </div>
        <div>
          <mark>Explore</mark>
          {[...links, ["Blog", "/blog"]].map(([label, url]) => (
            <Link className="block mt-3" key={label} href={url}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <mark>Contact</mark>
          <p className="my-3">
            <a href="tel:+919886285028">+91 9886285028</a>
            <br />
            <a href="mailto:baraabar.com@gmail.com">baraabar.com@gmail.com</a>
          </p>
          575, 8th Main Rd, HBR Layout 5th Block, HRBR Layout, Nagavara,
          Bengaluru 560043
        </div>
        <div>
          <mark>Services</mark>
          {serviceList.map((s) => (
            <Link
              key={s.slug}
              href={"/services/" + s.slug}
              className="block mt-3"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </div>
      <nav aria-label="Service locations" className="border-y py-7 space-y-6">
        {locations.map(({ city, links }) => (
          <div key={city} className="grid gap-2 lg:grid-cols-[9rem_1fr]">
            <h3 className="text-accent text-sm uppercase pt-1">{city}</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] leading-8">
              {links.map(({ label, slug }) => (
                <li key={slug}>
                  <Link prefetch={false} href={directoryPath + "/" + slug}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="grid gap-2 lg:grid-cols-[9rem_1fr]">
          <h3 className="text-accent text-sm uppercase">All locations</h3>
          <Link href={directoryPath}>All cities &amp; areas we serve ↗</Link>
        </div>
      </nav>
      <div className="flex items-center justify-between whitespace-nowrap gap-2 pt-4 pb-20 text-[13px] sm:gap-5 sm:text-sm">
        <span className="sm:mr-auto">© 2026 Baraabar</span>
        <Link className="py-3" href="/terms-and-conditions" aria-label="Terms and Conditions">
          Terms<span className="hidden min-[440px]:inline"> &amp; Conditions</span><span className="hidden sm:inline"> ↗</span>
        </Link>
        <Link className="py-3" href="/privacy-policy" aria-label="Privacy Policy">
          Privacy<span className="hidden min-[360px]:inline"> Policy</span><span className="hidden sm:inline"> ↗</span>
        </Link>
      </div>
      <WhatsAppButton />
    </footer>
  );
}

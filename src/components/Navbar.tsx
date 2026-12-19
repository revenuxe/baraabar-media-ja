"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export const links = [
  ["Services", "/services"],
  ["Projects", "/#projects"],
  ["Process", "/#process"],
  ["About", "/about"],
  ["Free SEO Audit", "/contact?service=Free%20SEO%20audit"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header mx-auto max-w-7xl">
      <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 lg:px-12 py-3 lg:py-7">
        <Link href="/">
          <img
            src="/baraabar-logo.webp"
            alt="Baraabar Venture & Product Studio"
            width={2171}
            height={724}
            className="h-auto w-[clamp(176px,50vw,208px)] sm:w-60 lg:w-60 xl:w-72"
          />
        </Link>
        <button
          className="-mr-2.5 grid size-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={
            (open ? "flex" : "hidden") +
            " w-full flex-col gap-5 pt-5 lg:flex lg:w-auto lg:flex-row lg:items-center lg:pt-0 lg:gap-8"
          }
        >
          {links.map(([name, url]) => (
            <Link
              key={name}
              className="hover:text-accent"
              href={url}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border border-current rounded-lg px-4 py-3 hover:border-accent"
          >
            Request a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

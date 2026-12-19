import Link from "next/link";

import ServiceArt from "./ServiceArt";
import type { ServiceDetail } from "@/data/serviceDetails";

const stages: Record<string, string[]> = {
  seo: ["Audit", "Optimize", "Measure"],
  "social-media": ["Plan", "Publish", "Engage"],
  "email-marketing": ["Segment", "Send", "Follow up"],
  "lead-generation": ["Attract", "Qualify", "Connect"],
  "ads-management": ["Target", "Launch", "Optimize"],
};

export default function HeroSection({ service }: { service?: ServiceDetail }) {
  const slug = service?.slug ?? "web-design";
  const website = slug === "web-design";
  const labels = stages[slug] ?? ["Brief", "Design", "Live"];
  return (
    <section className="section-shell launch">
      <div>
        <h1 className={service ? "display service-heading" : "display"}>
          {service?.heading ?? "Websites That Turn"}{" "}
          <mark>{service?.benefit ?? "Clicks Into Customers"}</mark>
        </h1>
        <p className="mt-4 mb-5 text-base leading-normal sm:text-lg text-muted-foreground max-w-lg">
          {service?.shortDesc ??
            "We design fast, easy-to-use websites and help people find them through SEO and digital ads."}
        </p>
        <Link className="action" href={service ? "#contact-form" : "/contact"}>
          {service?.cta ?? "Start Your Project"} ↗
        </Link>
        <p className="text-xs sm:text-sm mt-3 text-muted-foreground">
          {service ? (
            <>
              <a href="#included" className="underline underline-offset-4">
                What’s included
              </a>{" "}
              ·{" "}
              <a
                className="underline underline-offset-4"
                href={
                  "https://wa.me/919886285028?text=" +
                  encodeURIComponent(
                    "Hi Baraabar, I’d like to discuss " + service.heading + ".",
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </>
          ) : (
            "Free consultation · No obligation"
          )}
        </p>
      </div>
      <svg
        viewBox="0 0 560 460"
        role="img"
        aria-label={
          website
            ? "A website takes shape, goes live and receives a customer call"
            : labels.join(", ")
        }
        data-scene={slug}
        fill="white"
        stroke="#161616"
        strokeWidth="3"
        strokeLinejoin="round"
      >
        {website ? (
          <>
            <circle cx="270" cy="191" r="171" fill="var(--brand)" />
            <g stroke="#19191e" fill="none" strokeWidth="2">
              <path d="M33 77Q18 52 43 49Q58 28 77 46Q99 42 97 61Q108 68 99 77ZM18 191H52M35 174V208M23 179L47 203M23 203L47 179M521 97V126M507 111H535" />
              {Array.from({ length: 25 }, (_, i) => (
                <circle
                  key={i}
                  cx={15 + (i % 5) * 10}
                  cy={282 + Math.floor(i / 5) * 10}
                  r=".65"
                />
              ))}
            </g>
            <rect
              x="102"
              y="80"
              width="330"
              height="207"
              rx="19"
              fill="#161616"
            />
            <rect x="113" y="91" width="308" height="184" rx="10" />
            <path d="M113 112H421M102 285H432L474 307Q479 315 465 315H69Q55 315 62 307Z" />
            <path d="M242 289H292" strokeWidth="6" strokeLinecap="round" />
            {[127, 139, 151].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="102"
                r="3"
                fill="var(--brand)"
                strokeWidth="1.5"
              />
            ))}
            <text x="186" y="106" fill="black" stroke="none" fontSize="11">
              yourbusiness.com
            </text>
            <g className="sketch" strokeWidth="2">
              <rect
                className="paint"
                x="126"
                y="121"
                width="282"
                height="69"
                rx="11"
              />
              <path
                d="M144 139H254M144 152H223M144 174H187"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <rect x="315" y="128" width="80" height="55" rx="7" />
              <path
                d="M321 178L341 155L354 167L368 156L390 178Z"
                fill="#161616"
              />
              <circle cx="331" cy="141" r="6" fill="var(--brand)" />
              {[126, 222, 318].map((x) => (
                <g key={x} transform={`translate(${x} 199)`}>
                  <rect width="90" height="66" rx="10" />
                  <circle className="paint" cx="16" cy="15" r="8" />
                  <path d="M11 32H66M11 41H54" strokeWidth="4" />
                  <rect
                    className="paint"
                    x="10"
                    y="50"
                    width="31"
                    height="9"
                    rx="4"
                  />
                </g>
              ))}
            </g>
            <g className="live">
              <path
                fill="var(--brand)"
                strokeWidth="4"
                d="M442 15L451 34L468 22L467 43L491 42L477 59L496 72L474 78L483 99L462 94L459 116L443 101L429 118L424 95L402 102L411 80L389 75L405 60L390 45L414 45L411 23L432 36Z"
              />
              <text
                transform="translate(444 72) rotate(-12)"
                textAnchor="middle"
                stroke="none"
                fill="black"
                fontSize="19"
                fontWeight="bold"
              >
                LIVE!
              </text>
            </g>
            <g className="ring">
              <g transform="translate(458 167) rotate(-9)">
                <rect width="61" height="111" rx="13" />
                <rect
                  x="7"
                  y="12"
                  width="47"
                  height="83"
                  rx="5"
                  fill="var(--brand)"
                />
                <path
                  d="M23 103H38M21 42Q24 62 42 65"
                  fill="none"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M19 37H26L28 46L21 49M37 66L40 58L47 61V68"
                  fill="black"
                />
                <g className="calls">
                  <circle cx="55" r="13" fill="var(--brand)" />
                  <text x="51" y="5" stroke="none" fill="black">
                    3
                  </text>
                  <path
                    stroke="#19191e"
                    fill="none"
                    d="M-8 33Q-20 50-8 73M-15 26Q-32 50-15 80M69 33Q81 50 69 73M76 26Q93 50 76 80"
                  />
                </g>
              </g>
            </g>
          </>
        ) : (
          <>
            <circle
              cx="280"
              cy="186"
              r="166"
              fill="var(--brand)"
              stroke="none"
            />
            <g strokeWidth="2" fill="none">
              <path d="M53 114h40M73 94v40M456 275h42M477 254v42" />
              <circle cx="483" cy="124" r="6" />
              <circle cx="68" cy="259" r="5" />
            </g>
            <svg x="80" y="26" width="400" height="320" overflow="visible">
              <ServiceArt slug={slug} />
            </svg>
          </>
        )}
        <path stroke="#19191e" strokeWidth="4" d="M105 395H455" />
        {labels.map((label, i) => (
          <g
            key={label}
            transform={`translate(${105 + 175 * i} 395)`}
            textAnchor="middle"
            fontWeight="bold"
          >
            <circle className={"phase phase" + i} r="21" />
            <text stroke="none" fill="black" y="5">
              {i + 1}
            </text>
            <text stroke="none" fill="#19191e" y="48">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </section>
  );
}

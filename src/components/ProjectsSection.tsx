import { ArrowUpRight } from "lucide-react";

const projects = [
  [
    "Intorza",
    "intorza.com",
    "Interior designers can manage client enquiries and prepare detailed project quotations in one workspace.",
  ],
  [
    "EverySpaces",
    "everyspaces.com",
    "Homeowners can explore interior design ideas and request a consultation for their space.",
  ],
  [
    "Doorifix",
    "doorifix.com",
    "Customers in Bangalore and Hyderabad can select an appliance and book a repair at home.",
  ],
  [
    "Numunix",
    "numunix.com",
    "A service portal for finding electronics and appliance repairs in Bangalore.",
  ],
  [
    "Orvian Interiors",
    "orvianinteriors.com",
    "Interior design for homes and living spaces.",
  ],
  [
    "FindUsed",
    "findused.in",
    "A local marketplace where people can buy and sell second-hand items, from headphones to laptops.",
  ],
  [
    "Zikhra",
    "zikhra.com",
    "Visitors can explore travel destinations and enquire about tours, events and catering.",
  ],
  [
    "Laptap",
    "laptap.in",
    "Owners can select their laptop or desktop model and get a quote for selling their device.",
  ],
  [
    "DecorEventz",
    "decoreventz.com",
    "A decoration catalogue for browsing balloon arrangements, birthday themes and wedding setups.",
  ],
  [
    "Zapiboo",
    "zapiboo.com",
    "Party planners can explore themed decorations and balloon designs for birthdays and special occasions.",
  ],
  [
    "GK Earth Works",
    "www.gkearthworks.com",
    "Contractors can review excavation and demolition projects, request a quote or call the team for urgent site work.",
  ],
  [
    "DexoHomes",
    "www.dexohomes.com",
    "Homeowners can estimate interior design costs by room and property size before booking a design consultation.",
  ],
] as const;

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="section-shell"
      aria-labelledby="projects-heading"
    >
      <div className="intro flex-col !items-start text-left">
        <h2 id="projects-heading">
          <mark>Our Projects</mark>
        </h2>
        <p>
          Explore the websites we’ve built for businesses in design, home
          services, construction, resale, travel and events.
        </p>
      </div>
      <ol className="grid gap-x-6 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map(([name, domain, description], index) => {
          const asset = "/projects/" + domain.replace(/^www\./, "").split(".")[0];
          return (
            <li
              key={name}
              className="project-card min-w-0 rounded-3xl bg-white p-4 text-neutral-900 sm:p-5"
            >
              <div className="flex flex-row-reverse items-center justify-between gap-3 mb-4 h-14">
                <span className="text-sm font-semibold tabular-nums text-orange-700">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <img
                  src={asset + ".webp"}
                  alt=""
                  loading="lazy"
                  className={"max-w-[68%] w-auto max-h-14 object-contain object-left " +
                    (name === "Numunix" ? "invert hue-rotate-180" : "")}
                  style={{height: name === "GK Earth Works" || name === "DexoHomes" ? 56 : undefined, width: name === "Laptap" ? 168 : name === "EverySpaces" ? 126 : 140}}
                />
              </div>

              <a
                className="project-link"
                href={"https://" + domain}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"Live preview of " + name + " (opens in a new tab)"}
              >
                <div className="flex items-center gap-1.5 px-3 py-2">
                  <span className="size-2 rounded-full bg-red-400" />
                  <span className="size-2 rounded-full bg-amber-400" />
                  <span className="size-2 rounded-full bg-green-400" />
                  <span className="ml-2 text-xs text-neutral-600">
                    {domain}
                  </span>
                </div>
                <div className="relative grid aspect-[30/19] place-items-center overflow-hidden">
                  <img
                    src={asset + "-preview.webp"}
                    alt=""
                    width="840"
                    height="532"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover motion-safe:transition-all motion-safe:duration-300"
                  />
                  <span className="preview-button relative flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-black motion-safe:transition-opacity">
                    Live Preview <ArrowUpRight size={16} />
                  </span>
                </div>
              </a>
              <h3 className="mt-5 text-xl">{name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                {description}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

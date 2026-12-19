export const directoryPath = "/areas-we-serve";

const groups = [
  [
    "Bangalore",
    "Koramangala",
    "Indiranagar",
    "HSR Layout",
    "Jayanagar",
    "JP Nagar",
    "Whitefield",
    "Electronic City",
    "Marathahalli",
  ],
  [
    "Hyderabad",
    "Hitech City",
    "Gachibowli",
    "Madhapur",
    "Banjara Hills",
    "Jubilee Hills",
    "Ameerpet",
    "Kukatpally",
    "Kondapur",
  ],
  [
    "Dubai",
    "Business Bay",
    "Downtown Dubai",
    "Dubai Marina",
    "Jumeirah Lakes Towers (JLT)",
    "DIFC",
    "Deira",
    "Bur Dubai",
    "Al Barsha",
    "Jumeirah",
    "Al Quoz",
    "Jumeirah Village Circle (JVC)",
    "Dubai Silicon Oasis",
    "Dubai Internet City",
    "Jebel Ali",
  ],
];

const services = [
  ["SEO Services", "seo"],
  ["Google Ads", "ads-management"],
  ["Lead Generation", "lead-generation"],
];

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/\s*\(.*\)/, "")
    .replace(/ /g, "-");

export const locations = groups.map(([city, ...areas]) => {
  const citySlug = slugify(city);
  const places = [city, ...areas].map((label) => ({
    city,
    label,
    slug: slugify(label),
    service: "web-design",
  }));
  const campaigns = services.map(([label, service]) => ({
    city,
    label,
    slug: slugify(label) + "-" + citySlug,
    service,
  }));
  return {
    city,
    citySlug,
    places,
    campaigns,
    links: [...places, ...campaigns],
  };
});

export const locationPages = locations.flatMap((group) => group.links);

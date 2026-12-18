// Single place for business details used across the site.
export const site = {
  name: "Maison Matka Management",
  shortName: "Maison Matka",
  tagline: "Where origins become legacy",
  domain: "maisonmatka.ca",
  url: "https://maisonmatka.ca",
  email: "info@maisonmatka.ca",
  phone: "+1 (403) 123-4567",
  phoneHref: "tel:+14031234567",
  serviceArea: "Calgary & Red Deer, Alberta",
  locale: "en_CA",
  // Path to the "Our Story" video (e.g. "/videos/story.mp4") once the client supplies one.
  storyVideo: null,
  // Add the profile URLs when they exist; empty ones are hidden in the footer.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Story", href: "/story" },
      { label: "Career", href: "/careers" },
    ],
  },
  { label: "Services", href: "/services" },
  {
    label: "Properties",
    href: "/properties",
    children: [
      { label: "Overview", href: "/properties" },
      { label: "Investors", href: "/properties/investors" },
      { label: "Rent", href: "/properties/rent" },
      { label: "Listings", href: "/listings" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

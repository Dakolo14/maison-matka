// The starting listings. They are copied into the database the first time the
// site connects to it; after that, listings are managed at /admin. Without a
// DATABASE_URL (local development) the site shows these read-only.
export const seedProperties = [
  {
    id: "1",
    title: "Modern Downtown Condo",
    city: "Calgary",
    type: "Condo",
    status: "For Sale",
    featured: true,
    price: 450000,
    beds: "2",
    baths: "2",
    sqft: "1,200",
    images: ["/images/p-1.jpg", "/images/p-2.webp", "/images/p-3.jpg"],
    summary: "Modern condo in the heart of downtown Calgary.",
    desc: "Experience luxury living in the heart of Calgary. This stunning 2-bedroom, 2-bathroom condo offers breathtaking city views, modern finishes, and an open-concept layout perfect for entertaining.",
  },
  {
    id: "2",
    title: "Spacious Family Home",
    city: "Red Deer",
    type: "House",
    status: "For Sale",
    featured: true,
    price: 650000,
    beds: "4",
    baths: "3",
    sqft: "2,400",
    images: ["/images/p-2.webp", "/images/p-1.jpg", "/images/p-3.jpg"],
    summary: "Spacious family home in a quiet neighbourhood.",
    desc: "A beautiful family home located in a quiet Red Deer neighbourhood. Features a large backyard, modern kitchen, and spacious living areas ideal for a growing family.",
  },
  {
    id: "3",
    title: "Luxury Apartment Suite",
    city: "Edmonton",
    type: "Apartment",
    status: "For Rent",
    price: 2200,
    beds: "1",
    baths: "1",
    sqft: "850",
    images: ["/images/p-3.jpg", "/images/p-1.jpg", "/images/p-2.webp"],
    summary: "High-end suite close to the business district.",
    desc: "High-end apartment suite in Edmonton. Perfect for professionals, offering concierge service, gym access, and proximity to the business district.",
  },
  {
    id: "4",
    title: "Commercial Office Space",
    city: "Calgary",
    type: "Commercial",
    status: "For Sale",
    price: 1200000,
    beds: "-",
    baths: "2",
    sqft: "3,000",
    images: ["/images/first.jpg", "/images/second.jpg", "/images/third.jpg"],
    summary: "Prime downtown office with great visibility.",
    desc: "Prime commercial real estate in downtown Calgary. Open floor plan, meeting rooms, and excellent visibility for your business.",
  },
  {
    id: "5",
    title: "Cozy Suburban House",
    city: "Red Deer",
    type: "House",
    status: "For Sale",
    featured: true,
    price: 380000,
    beds: "3",
    baths: "2",
    sqft: "1,800",
    images: ["/images/second.jpg", "/images/first.jpg", "/images/third.jpg"],
    summary: "Charming home close to schools and parks.",
    desc: "Charming suburban home with great potential. Features a cozy fireplace, attached garage, and is close to schools and parks.",
  },
  {
    id: "6",
    title: "Modern Studio",
    city: "Calgary",
    type: "Apartment",
    status: "For Rent",
    price: 1500,
    beds: "Studio",
    baths: "1",
    sqft: "500",
    images: ["/images/third.jpg", "/images/first.jpg", "/images/second.jpg"],
    summary: "Stylish studio with in-suite laundry.",
    desc: "Efficient and stylish studio apartment in Calgary. Includes in-suite laundry and modern appliances. Ideal for students or young professionals.",
  },
];

// Helpers below are safe to use in client components.
export const STATUSES = ["For Sale", "For Rent"];
export const TYPES = ["House", "Condo", "Apartment", "Townhouse", "Commercial", "Land"];

export const isRental = (p) => p.status === "For Rent";

export function formatPrice(p) {
  const amount = `$${Number(p.price).toLocaleString("en-CA")}`;
  return isRental(p) ? `${amount} / mo` : amount;
}

export const propertyRef = (p) => `MM-PROP-${String(p.id).padStart(3, "0")}`;

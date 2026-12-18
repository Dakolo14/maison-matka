import Link from "next/link";
import ListingsBrowser from "@/components/listings/ListingsBrowser";
import { getPublishedProperties } from "@/lib/db";

export const metadata = {
  title: "Property Listings | Maison Matka Management",
  description:
    "Browse our curated list of properties for rent and sale in Calgary and Red Deer. Find your next home or investment opportunity with Maison Matka.",
};

export default async function Page() {
  const properties = await getPublishedProperties();
  return (
    <>
      <div className="main-content">
        {/* Breadcrumbs */}
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Property Listings</h2>
            <p className="hero-subtitle-about">Find your perfect space</p>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/properties">Properties</Link>
              </li>
              <li>Listing</li>
            </ol>
          </div>
        </div>
        {/* Search & Filter Section */}
        <section className="property-search-section">
          <ListingsBrowser properties={properties} />
        </section>
      </div>
    </>
  );
}

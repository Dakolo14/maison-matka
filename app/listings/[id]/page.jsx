import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import PropertyGallery from "@/components/listings/PropertyGallery";
import { getPublishedProperties, getPublishedProperty } from "@/lib/db";
import { formatPrice, isRental } from "@/lib/properties";

export async function generateStaticParams() {
  return (await getPublishedProperties()).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = await getPublishedProperty(id);
  if (!p) return {};
  return {
    title: `${p.title} | Maison Matka`,
    description: p.desc,
    alternates: { canonical: `/listings/${p.id}` },
    openGraph: { images: [p.images[0]] },
  };
}

export default async function PropertyDetailsPage({ params }) {
  const { id } = await params;
  const p = await getPublishedProperty(id);
  if (!p) notFound();

  return (
    <>
      <PageHero
        title={p.title}
        crumbs={[{ label: "Home", href: "/" }, { label: "Listings", href: "/listings" }, { label: p.title }]}
      />

      <section className="property-details-section">
        <div className="container">
          <PropertyGallery images={p.images} title={p.title} />

          <div className="property-container">
            <div className="property-main-content">
              <div className="property-header-info">
                <span className="property-tag">{p.status}</span>
                <h1 className="property-title-large">{p.title}</h1>
                <p className="property-address">
                  <Icon name="map-pin" style={{ width: "18px", color: "#666" }} /> <span>{p.city}, AB</span>
                </p>

                <div className="property-specs-grid">
                  <div className="spec-box">
                    <Icon name="bed" /> <span className="spec-text">{p.beds} Beds</span>
                  </div>
                  <div className="spec-box">
                    <Icon name="bath" /> <span className="spec-text">{p.baths} Baths</span>
                  </div>
                  <div className="spec-box">
                    <Icon name="maximize" /> <span className="spec-text">{p.sqft} Sq Ft</span>
                  </div>
                </div>
              </div>

              <div className="property-description-block">
                <h3 className="details-heading">Description</h3>
                <p className="description-text">{p.desc}</p>
              </div>

              <div className="property-description-block">
                <h3 className="details-heading">Amenities</h3>
                <ul className="amenities-list">
                  {[
                    "Air Conditioning",
                    "Gym / Fitness Center",
                    "Underground Parking",
                    "Concierge Service",
                  ].map((a) => (
                    <li className="amenity-item" key={a}>
                      <Icon name="check-circle" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="property-sidebar">
              <div className="price-box">
                <span className="price-tag">{formatPrice(p)}</span>{" "}
                <span className="price-sub">{isRental(p) ? "Monthly Rent" : "Listing Price"}</span>
              </div>
              <div className="sidebar-actions">
                <Link href={`/listings/${p.id}/apply`} className="apply-btn">
                  Apply for Property
                </Link>{" "}
                <Link href="/contact" className="schedule-btn">
                  Schedule Viewing
                </Link>
              </div>
              <div className="agent-mini">
                <img src="/images/agent-placeholder.svg" alt="" className="agent-avatar" />
                <div className="agent-details">
                  <h4>Sarah Jenkins</h4>
                  <p>Listing Agent</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

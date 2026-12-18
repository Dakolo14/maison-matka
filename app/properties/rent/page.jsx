import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Rental Properties Alberta | Maison Matka Management - Find Your Home",
  description:
    "Browse exclusive rental properties in Calgary and Red Deer. Find luxury condos, family homes, and pet-friendly apartments managed by Maison Matka.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Rental Properties</h2>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Services</li>
            </ol>
          </div>
        </div>
        {/* Property Listing Section */}
        <section className="section property investor-page text-center" aria-label="property" id="property">
          <div className="container">
            <div className="property-header">
              {/* UPDATED TITLE */}
              <h2 className="property-title">Current Rental Listings</h2>
              {/* UPDATED DESCRIPTION */}
              <p>
                Find your next home with our curated selection of available rental properties across Alberta
              </p>
            </div>
            <div className="property-grid">
              {/* Rental Card 1: Downtown Apartment */}
              <div className="property-card">
                <div className="property-image">
                  {/* Placeholder image URL instead of local path */}
                  <img
                    src="/images/p-1.jpg"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="Modern Downtown Apartment"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  {/* UPDATED BADGE */}
                  <div className="property-badge">◆ Rental</div>
                  {/* UPDATED NAME/DESCRIPTION */}
                  <h3 className="property-name">Modern Downtown Apartment</h3>
                  <p className="property-description">Sleek, bright unit in a high-rise with city views.</p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Calgary, AB</span>
                  </div>
                  {/* UPDATED PRICE */}
                  <div className="property-price">$ 1,900 / month</div>
                  <div className="property-details">
                    <span className="detail-item">
                      <Icon name="bed-outline" /> 2
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="water-outline" /> 2
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="resize-outline" /> 1,200 sq ft
                    </span>
                  </div>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">View Listing</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Listing
                    </span>
                  </Link>
                </div>
              </div>
              {/* Rental Card 2: Family Townhouse */}
              <div className="property-card">
                <div className="property-image">
                  {/* Placeholder image URL instead of local path */}
                  <img
                    src="/images/p-2.webp"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="Spacious Townhouse"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  {/* UPDATED BADGE */}
                  <div className="property-badge">◆ Rental</div>
                  {/* UPDATED NAME/DESCRIPTION */}
                  <h3 className="property-name">Spacious Family Townhouse</h3>
                  <p className="property-description">Two-story home in a quiet suburban community.</p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Red Deer, AB</span>
                  </div>
                  {/* UPDATED PRICE */}
                  <div className="property-price">$ 2,650 / month</div>
                  <div className="property-details">
                    <span className="detail-item">
                      <Icon name="bed-outline" /> 4
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="water-outline" /> 3
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="resize-outline" /> 2,100 sq ft
                    </span>
                  </div>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">View Listing</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Listing
                    </span>
                  </Link>
                </div>
              </div>
              {/* Rental Card 3: Luxury Penthouse */}
              <div className="property-card">
                <div className="property-image">
                  {/* Placeholder image URL instead of local path */}
                  <img
                    src="/images/p-3.jpg"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="Luxury Penthouse Suite"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  {/* UPDATED BADGE */}
                  <div className="property-badge">◆ Rental</div>
                  {/* UPDATED NAME/DESCRIPTION */}
                  <h3 className="property-name">Luxury Penthouse Suite</h3>
                  <p className="property-description">Exclusive top-floor living with premium amenities.</p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Edmonton, AB</span>
                  </div>
                  {/* UPDATED PRICE */}
                  <div className="property-price">$ 4,500 / month</div>
                  <div className="property-details">
                    <span className="detail-item">
                      <Icon name="bed-outline" /> 5
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="water-outline" /> 3
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="resize-outline" /> 3,200 sq ft
                    </span>
                  </div>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">View Listing</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Listing
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            {/* UPDATED BUTTON TEXT */}
            <Link href="/properties" className="btn btn-secondary" style={{ marginInline: "auto" }}>
              <span className="text text-1">View All Listings</span>{" "}
              <span className="text text-2" aria-hidden="true">
                View All Listings
              </span>
            </Link>
          </div>
        </section>
        {/* BACK TO TOP */}
      </div>
    </>
  );
}

import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata = {
  title:
    "Alberta Investment & Rental Properties | Buy, Rent, or Manage Real Estate | Maison Matka Management",
  description:
    "Explore high-potential investment properties for sale and premium residential rental homes in Calgary, Edmonton, and Red Deer. Your full-service partner for real estate management and leasing.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Investment &amp; Rental Properties</h2>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Investment &amp; Rental Properties</li>
            </ol>
          </div>
        </div>
        {/* Property Listing Section */}
        <section className="section property investor-page text-center" aria-label="property" id="property">
          <div className="container">
            <div className="property-header">
              {/* UPDATED TITLE to reflect both rental and investment listings */}
              <h2 className="property-title">Featured Listings</h2>
              {/* UPDATED DESCRIPTION */}
              <p>
                A curated selection of the latest opportunities, from high-yield investments to ready-to-lease
                homes across Alberta.
              </p>
            </div>
            <div className="property-grid">
              {/* Card 1: Investment Property (High-Yield Duplex) */}
              <div className="property-card">
                <div className="property-image">
                  {/* Image source remains unchanged per request */}
                  <img
                    src="/images/p-1.jpg"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="High-Yield Duplex"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  {/* BADGE: Investors */}
                  <div className="property-badge">◆ Investors</div>
                  {/* UPDATED NAME/DESCRIPTION */}
                  <h3 className="property-name">High-Yield Duplex Investment</h3>
                  <p className="property-description">
                    Two fully occupied units perfect for immediate cash flow.
                  </p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Calgary SW, AB</span>
                  </div>
                  {/* UPDATED PRICE (Sale Price) */}
                  <div className="property-price">$ 450,000</div>
                  <div className="property-details">
                    <span className="detail-item">
                      <Icon name="bed-outline" /> 4 (2/unit)
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="water-outline" /> 2
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="resize-outline" /> 2,400 sq ft
                    </span>
                  </div>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">View Investment Details</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Investment Details
                    </span>
                  </Link>
                </div>
              </div>
              {/* Card 2: Rental Property (Family Townhouse) */}
              <div className="property-card">
                <div className="property-image">
                  {/* Image source remains unchanged per request */}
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
                  {/* BADGE: Rental */}
                  <div className="property-badge">◆ Rental</div>
                  {/* UPDATED NAME/DESCRIPTION */}
                  <h3 className="property-name">Spacious Family Townhouse</h3>
                  <p className="property-description">
                    Two-story home in a quiet suburban community, ready for lease.
                  </p>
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
                    <span className="text text-1">View Lease Details</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Lease Details
                    </span>
                  </Link>
                </div>
              </div>
              {/* Card 3: Investment Property (Commercial Unit) */}
              <div className="property-card">
                <div className="property-image">
                  {/* Image source remains unchanged per request */}
                  <img
                    src="/images/p-3.jpg"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="Small Commercial Retail Unit"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  {/* BADGE: Investors (Next in sequence) */}
                  <div className="property-badge">◆ Investors</div>
                  {/* UPDATED NAME/DESCRIPTION */}
                  <h3 className="property-name">Prime Commercial Retail Unit</h3>
                  <p className="property-description">
                    High-traffic location ideal for new or expanding businesses.
                  </p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Edmonton Downtown, AB</span>
                  </div>
                  {/* UPDATED PRICE (Sale Price) */}
                  <div className="property-price">$ 895,000</div>
                  <div className="property-details">
                    <span className="detail-item">
                      <Icon name="bed-outline" /> 0
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="water-outline" /> 1
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="resize-outline" /> 950 sq ft
                    </span>
                  </div>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">Explore Commercial Deal</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      Explore Commercial Deal
                    </span>
                  </Link>
                </div>
              </div>
              {/* Card 4: Rental Property (Modern Studio) - New Card added */}
              <div className="property-card">
                <div className="property-image">
                  {/* Using a new path for the 4th card, consistent with existing format */}
                  <img
                    src="/images/p-4.jpg"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="Modern Studio Apartment"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  {/* BADGE: Rental (Last in sequence) */}
                  <div className="property-badge">◆ Rental</div>
                  {/* UPDATED NAME/DESCRIPTION */}
                  <h3 className="property-name">Sleek Modern Studio</h3>
                  <p className="property-description">
                    Efficient living in the heart of the entertainment district.
                  </p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Calgary Beltline, AB</span>
                  </div>
                  {/* UPDATED PRICE */}
                  <div className="property-price">$ 1,550 / month</div>
                  <div className="property-details">
                    <span className="detail-item">
                      <Icon name="bed-outline" /> 1
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="water-outline" /> 1
                    </span>{" "}
                    <span className="detail-item">
                      <Icon name="resize-outline" /> 550 sq ft
                    </span>
                  </div>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">Apply to Lease</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      Apply to Lease
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="explore-location" aria-label="Explore Properties by Location">
          <div className="container">
            <p className="section-subtitle">location</p>
            <h2 className="section-title">Explore Properties by Location</h2>
            <div className="location-grid">
              {/* Location Card 1: Vancouver (Image Left, Content Right) */}
              <div className="location-card">
                <div className="location-card-image">
                  <img src="/images/vancouver.jpg" alt="Scenic view of Vancouver waterfront" loading="lazy" />
                </div>
                <div className="location-card-content">
                  <h3>Vancouver</h3>
                  <p>
                    Discover stunning coastal properties in Vancouver — from luxury waterfront condos to
                    modern eco-friendly homes surrounded by mountain, ocean views, and vibrant city life.
                  </p>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">Explore Location</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      Explore Location
                    </span>
                  </Link>
                </div>
              </div>
              {/* Location Card 2: Toronto (Image Right, Content Left) */}
              <div className="location-card">
                <div className="location-card-image">
                  <img
                    src="/images/toronto.jpg"
                    alt="Toronto skyline including the CN Tower"
                    loading="lazy"
                  />
                </div>
                <div className="location-card-content">
                  <h3>Toronto</h3>
                  <p>
                    Explore high-end urban living in Toronto - a hub for business, culture, and innovation.
                    Choose from sleek downtown condos, family-friendly suburban homes, and investment-ready
                    developments in Canada's busiest real estate market.
                  </p>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">Explore Location</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      Explore Location
                    </span>
                  </Link>
                </div>
              </div>
              {/* Location Card 3: Calgary (Image Left, Content Right) */}
              <div className="location-card">
                <div className="location-card-image">
                  <img
                    src="/images/calgary.jpg"
                    alt="Calgary city center with modern buildings"
                    loading="lazy"
                  />
                </div>
                <div className="location-card-content">
                  <h3>Calgary</h3>
                  <p>
                    Find your ideal property in Calgary — where modern living meets nature. Enjoy spacious
                    homes, scenic neighborhoods, and excellent investment opportunities in one of Canada's
                    fastest-growing cities.
                  </p>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">Explore Location</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      Explore Location
                    </span>
                  </Link>
                </div>
              </div>
              {/* Location Card 4: Montreal (Image Right, Content Left) */}
              <div className="location-card">
                <div className="location-card-image">
                  <img src="/images/montreal.jpg" alt="Montreal city view at night" loading="lazy" />
                </div>
                <div className="location-card-content">
                  <h3>Montreal</h3>
                  <p>
                    Experience the charm of Montreal — where historic architecture meets modern luxury.
                    Explore elegant townhouses, chic downtown apartments, and investment properties in a city
                    rich with culture and opportunity.
                  </p>
                  {/* UPDATED BUTTON TEXT */}
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">Explore Location</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      Explore Location
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Firepower Section */}
        <section className="firepower-section">
          {/* Mission Card */}
          <div className="firepower-card">
            <div className="firepower-image">
              <img src="/images/firepower-1.jpg" alt="Mission - Property Management" />
            </div>
            <div className="firepower-content">
              <h3 className="firepower-label">Invest</h3>
              <h2 className="firepower-title">Grow Your Real Estate Portfolio</h2>
              <p className="firepower-text">
                Discover exclusive property investment options that deliver long-term value and sustainable
                growth. From residential units to commercial spaces, we guide you to make confident,
                data-driven decisions that turn every property into a profitable asset.
              </p>
            </div>
          </div>
          {/* Vision Card */}
          <div className="firepower-card reverse">
            <div className="firepower-image">
              <img src="/images/firepower-2.jpg" alt="Vision - Property Management" />
            </div>
            <div className="firepower-content">
              <h3 className="firepower-label">Rent</h3>
              <h2 className="firepower-title">Find Spaces You’ll Love</h2>
              <p className="firepower-text">
                Explore a wide selection of well-managed homes, offices, and short-stay apartments designed
                for comfort and convenience. Enjoy flexible rental terms, transparent pricing, and a smooth
                process from viewing to move-in.
              </p>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="cta-section" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container">
            <div className="cta-content">
              <h2 className="cta-title">Discover More Properties</h2>
              <p className="cta-description">
                Browse our full range of verified listings across Canada — from modern apartments to luxury
                estates and investment-ready spaces.
              </p>
              <Link href="/listings" className="btn btn-secondary">
                <span className="text text-1">View All Listings</span>{" "}
                <span className="text text-2" aria-hidden="true">
                  View All Listings
                </span>
              </Link>
            </div>
          </div>
        </section>
        {/* BACK TO TOP */}
      </div>
    </>
  );
}

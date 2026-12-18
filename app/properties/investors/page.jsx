import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Investment Properties Alberta | Maison Matka Management - High ROI Real Estate",
  description:
    "Exclusive investment opportunities in Calgary and Red Deer. Discover high-yield rental properties, turnkey real estate solutions, and expert property management for investors in Alberta.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Investors</h2>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Services</li>
            </ol>
          </div>
        </div>
        {/* Services Hero Section */}
        <section className="brand-name-section">
          <div className="container">
            <h2 className="investors-headline">
              Comprehensive investment solutions designed to maximize your returns
            </h2>
          </div>
        </section>
        {/* =======================
         NEW: INVESTOR SERVICES SECTION
         ======================= */}
        <section className="investor-services-section">
          <div className="investor-services-container">
            {/* Service Card 1 */}
            <div className="service-card">
              {/* Placeholder for Image/Icon */}
              <div className="service-icon-wrapper">
                <img
                  src="/images/property-acquisition--icon.gif"
                  alt="Property Acquisition"
                  style={{ width: "48px", height: "48px" }}
                />
              </div>
              <h3 className="service-title">Property Acquisition</h3>
              <p className="service-desc">
                Strategic property sourcing and acquisition services for high-yield investment opportunities
              </p>
              <ul className="service-list">
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Market analysis and due diligence
                </li>
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Negotiation and closing support
                </li>
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Investment property evaluation
                </li>
              </ul>
            </div>
            {/* Service Card 2 */}
            <div className="service-card">
              {/* Placeholder for Image/Icon */}
              <div className="service-icon-wrapper">
                <img
                  src="/images/portfolio-management-icon.gif"
                  alt="Portfolio Management"
                  style={{ width: "48px", height: "48px" }}
                />
              </div>
              <h3 className="service-title">Portfolio Management</h3>
              <p className="service-desc">
                Professional management of your real estate investment portfolio for optimal performance
              </p>
              <ul className="service-list">
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Tenant screening and placement
                </li>
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Rent collection and accounting
                </li>
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Property maintenance oversight
                </li>
              </ul>
            </div>
            {/* Service Card 3 */}
            <div className="service-card">
              {/* Placeholder for Image/Icon */}
              <div className="service-icon-wrapper">
                <img
                  src="/images/market-analytics.gif"
                  alt="Market Analytics"
                  style={{ width: "48px", height: "48px" }}
                />
              </div>
              <h3 className="service-title">Market Analytics</h3>
              <p className="service-desc">
                Data-driven insights and market intelligence to guide your investment decisions
              </p>
              <ul className="service-list">
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Quarterly market reports
                </li>
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> ROI analysis and projections
                </li>
                <li className="service-list-item">
                  <Icon name="check" className="service-check-icon" /> Investment opportunity alerts
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* Property Listing Section */}
        <section className="section property investor-page text-center" aria-label="property" id="property">
          <div className="container">
            <div className="property-header">
              <h2 className="property-title">Current Investment Opportunities</h2>
              <p>Explore our curated selection of high-potential investment properties across Alberta</p>
            </div>
            <div className="property-grid">
              <div className="property-card">
                <div className="property-image">
                  <img
                    src="/images/p-1.jpg"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="Calgary Downtown Condo"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  <div className="property-badge">◆ Investors</div>
                  <h3 className="property-name">Calgary Downtown Condo</h3>
                  <p className="property-description">Modern condo in the heart of downtown Calgary.</p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Calgary, AB</span>
                  </div>
                  <div className="property-price">$ 850,000</div>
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
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">View Property</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Property
                    </span>
                  </Link>
                </div>
              </div>
              <div className="property-card">
                <div className="property-image">
                  <img
                    src="/images/p-2.webp"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="Red Deer Family Home"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  <div className="property-badge">◆ Investors</div>
                  <h3 className="property-name">Red Deer Family Home</h3>
                  <p className="property-description">Spacious family home in a quiet neighborhood.</p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Red Deer, AB</span>
                  </div>
                  <div className="property-price">$ 650,000</div>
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
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">View Property</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Property
                    </span>
                  </Link>
                </div>
              </div>
              <div className="property-card">
                <div className="property-image">
                  <img
                    src="/images/p-3.jpg"
                    width="400"
                    height="600"
                    loading="lazy"
                    alt="West Lake Estate"
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  <div className="property-badge">◆ Investors</div>
                  <h3 className="property-name">West Lake Estate</h3>
                  <p className="property-description">Spacious home with a private garden.</p>
                  <div className="property-location">
                    <Icon name="location-outline" /> <span>Red Deer, AB</span>
                  </div>
                  <div className="property-price">$ 2,070,000</div>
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
                  <Link href="/listings" className="btn btn-secondary">
                    <span className="text text-1">View Property</span>{" "}
                    <span className="text text-2" aria-hidden="true">
                      View Property
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/listings" className="btn btn-secondary" style={{ marginInline: "auto" }}>
              <span className="text text-1">View All Properties</span>{" "}
              <span className="text text-2" aria-hidden="true">
                View All Properties
              </span>
            </Link>
          </div>
        </section>
        <section className="investors-why-section">
          <div className="investors-why-container">
            {/* Header Group */}
            <div className="investors-why-header">
              <h2 className="investors-why-title">Why Invest With Maison Matka</h2>
              <p className="investors-why-subtitle">
                Our proven track record and comprehensive approach make us the ideal partner for your real
                estate investments
              </p>
            </div>
            {/* 4 Column Grid */}
            <div className="investors-why-grid">
              {/* Item 1: Property Insurance */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img
                  src="/images/property-insurance.gif"
                  alt="Property Insurance Icon"
                  className="why-icon-img"
                />
                <h3 className="why-item-title">Property Insurance</h3>
                <p className="why-item-desc">
                  Comprehensive insurance solutions to protect your real estate investments.
                </p>
              </div>
              {/* Item 2: Investment Advisory */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img
                  src="/images/investment-advisory.gif"
                  alt="Investment Advisory Icon"
                  className="why-icon-img"
                />
                <h3 className="why-item-title">Investment Advisory</h3>
                <p className="why-item-desc">
                  Strategic guidance for property investment decisions and portfolio optimization.
                </p>
              </div>
              {/* Item 3: Luxury Properties */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img
                  src="/images/luxury-properties.gif"
                  alt="Luxury Properties Icon"
                  className="why-icon-img"
                />
                <h3 className="why-item-title">Luxury Properties</h3>
                <p className="why-item-desc">
                  Specialized service for high-end and luxury real estate transactions.
                </p>
              </div>
              {/* Item 4: Relocation Services */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img
                  src="/images/relocation-services.gif"
                  alt="Relocation Services Icon"
                  className="why-icon-img"
                />
                <h3 className="why-item-title">Relocation Services</h3>
                <p className="why-item-desc">End-to-end support for corporate and individual relocations.</p>
              </div>
            </div>
          </div>
        </section>
        {/* BACK TO TOP */}
      </div>
    </>
  );
}

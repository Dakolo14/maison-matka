import Link from "next/link";
import Icon from "@/components/Icon";
import { getPublishedProperties } from "@/lib/db";
import { formatPrice } from "@/lib/properties";

export const metadata = {
  title: "Maison Matka Management | Property Management Calgary & Red Deer",
  description:
    "Maison Matka delivers world-class property management in Calgary and Red Deer. Specializing in short-term rentals, long-term tenants, and investor support.",
};

export default async function Page() {
  const featured = (await getPublishedProperties()).filter((p) => p.featured);
  return (
    <>
      {/* Hero */}
      <section className="hero text-center" aria-label="home" id="home">
        <div className="hero-bg">
          <img
            src="/images/hero-slider.jpg"
            width="1920"
            height="1080"
            alt="Maison Matka Property Management"
            className="img-cover"
          />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Maison Matka
            <br /> Management
          </h1>
          <p className="hero-subtitle">Where origins become legacy</p>
          <div className="hero-buttons">
            <Link href="/services" className="btn btn-primary">
              <span className="text text-1">Explore Services</span>{" "}
              <span className="text text-2" aria-hidden="true">
                Explore Services
              </span>
            </Link>{" "}
            <Link href="/listings" className="btn btn-secondary">
              <span className="text text-1">View Properties</span>{" "}
              <span className="text text-2" aria-hidden="true">
                View Properties
              </span>
            </Link>
          </div>
        </div>
        <a href="#about" className="scroll-down" aria-label="scroll down">
          <Icon name="chevron-down-outline" />
        </a>
      </section>
      {/* About Us Section */}
      <section className="section about text-center" aria-label="about" id="about">
        <div className="container">
          <figure className="about-banner">
            <img
              src="/images/about-home.jpg"
              width="600"
              height="700"
              loading="lazy"
              className="w-100"
              alt="Modern property interior"
            />
          </figure>
          <div className="about-content">
            <div className="about-header">
              <h3>ABOUT US</h3>
            </div>
            <h2 className="about-title">
              Matka means womb;
              <br /> Maison means home.
            </h2>
            <p className="about-text">
              Maison Matka unites Slavic heritage and French refinement: Matka means mother, Maison means
              house. Our name reflects the values I built this company on: strength, stability, care, and
              warmth.
            </p>
            <Link href="/about" className="btn btn-secondary">
              <span className="text text-1">Read More</span>{" "}
              <span className="text text-2" aria-hidden="true">
                Read More
              </span>
            </Link>
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section className="section service" aria-label="service" id="service">
        <div className="container">
          <div className="service-header">
            <h3>SERVICES</h3>
            <h2 className="service-title">Property Management Solutions</h2>
          </div>
          <div className="service-grid">
            {/* For Investors */}
            <div className="service-card">
              <div className="service-card-header">
                <h3 className="service-card-title">Investors</h3>
                <p className="service-card-subtitle">Maximize Your Returns</p>
              </div>
              <div className="service-card-content">
                <ul className="service-card-list">
                  <li>Revenue optimization strategies</li>
                  <li>Market analysis &amp; insights</li>
                  <li>Property acquisition support</li>
                  <li>Portfolio management</li>
                  <li>Financial reporting &amp; analytics</li>
                  <li>Tax optimization guidance</li>
                </ul>
                <Link href="/services" className="btn btn-secondary">
                  <span className="text text-1">Learn More</span>{" "}
                  <span className="text text-2" aria-hidden="true">
                    Learn More
                  </span>
                </Link>
              </div>
            </div>
            {/* For HomeOwners */}
            <div className="service-card">
              <div className="service-card-header">
                <h3 className="service-card-title">HomeOwners</h3>
                <p className="service-card-subtitle">Stress-Free Management</p>
              </div>
              <div className="service-card-content">
                <ul className="service-card-list">
                  <li>Professional tenant screening</li>
                  <li>Rent collection &amp; accounting</li>
                  <li>Property maintenance &amp; repairs</li>
                  <li>24/7 emergency response</li>
                  <li>Regular property inspections</li>
                  <li>Legal compliance &amp; documentation</li>
                </ul>
                <Link href="/services" className="btn btn-secondary">
                  <span className="text text-1">Learn More</span>{" "}
                  <span className="text text-2" aria-hidden="true">
                    Learn More
                  </span>
                </Link>
              </div>
            </div>
            {/* For Tenants */}
            <div className="service-card">
              <div className="service-card-header">
                <h3 className="service-card-title">Tenants</h3>
                <p className="service-card-subtitle">Quality Living Experience</p>
              </div>
              <div className="service-card-content">
                <ul className="service-card-list">
                  <li>Easy online rent payments</li>
                  <li>Quick maintenance requests</li>
                  <li>Responsive support team</li>
                  <li>Clear communication channels</li>
                  <li>Well-maintained properties</li>
                  <li>Fair &amp; transparent policies</li>
                </ul>
                <Link href="/listings" className="btn btn-secondary">
                  <span className="text text-1">View Properties</span>{" "}
                  <span className="text text-2" aria-hidden="true">
                    View Properties
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Property Listing Section */}
      <section className="section property text-center" aria-label="property" id="property">
        <div className="container">
          <div className="property-header">
            <h3>PROPERTIES</h3>
            <h2 className="property-title">Featured Properties</h2>
          </div>
          <div className="property-grid">
            {featured.map((p) => (
              <div className="property-card" key={p.id}>
                <div className="property-image">
                  <img
                    src={p.images[0]}
                    width="400"
                    height="600"
                    loading="lazy"
                    alt={p.title}
                    className="img-cover"
                  />
                </div>
                <div className="property-content">
                  <div className="property-badge">◆ {p.status}</div>
                  <h3 className="property-name">{p.title}</h3>
                  <p className="property-description">{p.summary}</p>
                  <div className="property-location">
                    <Icon name="location-outline" />
                    <span>{p.city}, AB</span>
                  </div>
                  <div className="property-price">{formatPrice(p)}</div>
                  <div className="property-details">
                    <span className="detail-item">
                      <Icon name="bed-outline" /> {p.beds}
                    </span>
                    <span className="detail-item">
                      <Icon name="water-outline" /> {p.baths}
                    </span>
                    <span className="detail-item">
                      <Icon name="resize-outline" /> {p.sqft} sq ft
                    </span>
                  </div>
                  <Link href={`/listings/${p.id}`} className="btn btn-secondary">
                    <span className="text text-1">View Property</span>
                    <span className="text text-2" aria-hidden="true">
                      View Property
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <Link href="/listings" className="btn btn-secondary" style={{ marginInline: "auto" }}>
            <span className="text text-1">View All Properties</span>{" "}
            <span className="text text-2" aria-hidden="true">
              View All Properties
            </span>
          </Link>
        </div>
      </section>
      {/* Our Agent Section */}
      <section className="section our-agent" aria-label="our-agent" id="our-agent">
        <div className="container">
          <div className="agents-content">
            <p className="agents-subtitle">OUR AGENT</p>
            <h2 className="agents-title">Meet Our Expert Agents</h2>
            <p className="agents-description">
              Our dedicated team is committed to providing personalized and professional service to help you
              buy, sell, or rent with confidence.
            </p>
            <Link href="/contact" className="btn">
              <span className="text text-1">Contact An Agent</span>{" "}
              <span className="text text-2" aria-hidden="true">
                Contact An Agent
              </span>
            </Link>
          </div>
          <div className="agents-grid">
            <div className="agent-card">
              <div className="agent-image">
                <img src="/images/agent-placeholder.svg" alt="Agent Name" />
              </div>
              <div className="agent-info">
                <h3 className="agent-name">Agent Name</h3>
                <p className="agent-role">Senior Agent</p>
              </div>
            </div>
            <div className="agent-card">
              <div className="agent-image">
                <img src="/images/agent-placeholder.svg" alt="Agent Name" />
              </div>
              <div className="agent-info">
                <h3 className="agent-name">Agent Name</h3>
                <p className="agent-role">Property Manager</p>
              </div>
            </div>
            <div className="agent-card">
              <div className="agent-image">
                <img src="/images/agent-placeholder.svg" alt="Agent Name" />
              </div>
              <div className="agent-info">
                <h3 className="agent-name">Agent Name</h3>
                <p className="agent-role">Listing Agent</p>
              </div>
            </div>
            <div className="agent-card">
              <div className="agent-image">
                <img src="/images/agent-placeholder.svg" alt="Agent Name" />
              </div>
              <div className="agent-info">
                <h3 className="agent-name">Agent Name</h3>
                <p className="agent-role">Rental Specialist</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="section testimonial" aria-label="testimonials" id="testimonials">
        <div className="container">
          <div className="testimonial-header">
            <p className="testimonial-subtitle">TESTIMONIALS</p>
            <h2 className="testimonial-title">Feedback From Our Valued Users</h2>
            <p className="testimonial-description">
              Lorem ipsum dolor sit amet consectetur. Egestas eu interdum orci fermentum nulla sed nisi
              cursus. Testing
            </p>
          </div>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">
                Lorem ipsum dolor sit amet consectetur. Egestas eu interdum orci nulla sed nisi cursus. Lorem
                ipsum dolor sit amet consectetur. Egestas eu interdum orci nulla sed nisi cursus.
              </p>
              <div className="testimonial-author">
                <div className="author-image">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Victor Game" />
                </div>
                <div className="author-info">
                  <h3 className="author-name">Victor Game</h3>
                  <p className="author-role">Investor</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">
                Lorem ipsum dolor sit amet consectetur. Egestas eu interdum orci nulla sed nisi cursus. Lorem
                ipsum dolor sit amet consectetur. Egestas eu interdum orci nulla sed nisi cursus.
              </p>
              <div className="testimonial-author">
                <div className="author-image">
                  <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Sarah Johnson" />
                </div>
                <div className="author-info">
                  <h3 className="author-name">Sarah Johnson</h3>
                  <p className="author-role">Property Owner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer Section */}
    </>
  );
}

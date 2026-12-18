import Link from "next/link";
import Icon from "@/components/Icon";

import Faq from "@/components/Faq";

const faqs = [
  {
    q: "How can Maison Matka help me buy a home?",
    a: "Maison Matka offers expert guidance, market insights, and a curated selection of properties to help you find your dream home with ease. We handle the negotiations and paperwork so you can focus on moving in.",
  },
  {
    q: "What areas do you cover in your listings?",
    a: "We specialize in Calgary and Red Deer, Alberta, focusing on luxury residences, short- and long-term rentals, and high-potential investment properties.",
  },
  {
    q: "Do you assist with property valuation?",
    a: "Absolutely. We provide comprehensive comparative market analysis (CMA) to ensure your property is priced competitively to attract the right buyers while maximizing your return.",
  },
  {
    q: "How do I start the selling process?",
    a: "Starting is simple. Contact us through our website or give us a call to schedule a consultation. We will visit your property, discuss your goals, and outline a tailored strategy for your sale.",
  },
  {
    q: "Can you help with investment properties?",
    a: "Yes, our team has extensive experience in real estate investment. We can help you identify properties with high rental yield potential or long-term appreciation value, and guide you through the specifics of investment financing.",
  },
];

export const metadata = {
  title: "Services | Maison Matka Management - Property Management Services Alberta",
  description:
    "Comprehensive property management services in Calgary and Red Deer. Investor support, homeowner management, tenant services, and short-term rental solutions.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Our Services</h2>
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
            <h2 className="services-headline">Comprehensive Real Estate Services Under One Roof</h2>
          </div>
        </section>
        {/* Services Grid Section */}
        <section className="services-grid-section">
          <div className="container">
            <div className="services-grid">
              {/* Service Card 1 */}
              <div className="service-image-card">
                <div className="service-image-wrapper">
                  <img src="/images/first.jpg" alt="Buy A Property" className="service-bg-image" />
                  <div className="service-overlay">
                    <h3 className="service-card-title">Buy A Property</h3>
                    <p className="service-card-text">
                      Find the perfect home that matches your lifestyle and budget.
                    </p>
                  </div>
                </div>
              </div>
              {/* Service Card 2 */}
              <div className="service-image-card">
                <div className="service-image-wrapper">
                  <img src="/images/second.jpg" alt="Sell Your Home" className="service-bg-image" />
                  <div className="service-overlay">
                    <h3 className="service-card-title">Sell Your Home</h3>
                    <p className="service-card-text">
                      Get the best value for your property with our expert marketing.
                    </p>
                  </div>
                </div>
              </div>
              {/* Service Card 3 */}
              <div className="service-image-card">
                <div className="service-image-wrapper">
                  <img src="/images/third.jpg" alt="Rent A Property" className="service-bg-image" />
                  <div className="service-overlay">
                    <h3 className="service-card-title">Rent A Property</h3>
                    <p className="service-card-text">
                      Discover rental homes that suit your needs and preferences.
                    </p>
                  </div>
                </div>
              </div>
              {/* Service Card 4 */}
              <div className="service-image-card">
                <div className="service-image-wrapper">
                  <img src="/images/story-img.jpg" alt="Property Management" className="service-bg-image" />
                  <div className="service-overlay">
                    <h3 className="service-card-title">Property Management</h3>
                    <p className="service-card-text">
                      Professional management services for your investment properties.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* THE DEALS SECTION */}
        <div id="deals-section" className="deals-section-wrapper">
          <div className="deals-section-wrapper__container">
            {/* Top Content */}
            <div className="deals-section-wrapper__header">
              <h2 className="deals-section-wrapper__headline">Making your real estate dreams a reality!</h2>
              <div className="deals-section-wrapper__content-right">
                <p className="deals-section-wrapper__text">
                  We're here to turn your real estate dreams into reality. Whether you're buying, selling, or
                  investing, our expert team provides personalized guidance and top-tier listings to help you
                  find the perfect property. Let’s make your dream home a reality!
                </p>
                <Link href="/listings" className="btn">
                  <span className="text text-1">Explore Property</span>{" "}
                  <span className="text text-2" aria-hidden="true">
                    Explore Property
                  </span>
                </Link>
              </div>
            </div>
            {/* Overlapping Cards */}
            <div className="deals-section-wrapper__cards-container">
              {/* Card 1: Buying */}
              <div className="deals-section-wrapper__card">
                <div className="deals-section-wrapper__card-overlay">
                  <h3 className="deals-section-wrapper__card-title">Buying a Home</h3>
                  <p className="deals-section-wrapper__card-desc">
                    Discover your perfect home in Calgary and Red Deer's most desirable neighbourhoods. From
                    modern condos to family estates, we guide you every step of the way.
                  </p>
                </div>
              </div>
              {/* Card 2: Selling */}
              <div className="deals-section-wrapper__card">
                <div className="deals-section-wrapper__card-overlay">
                  <h3 className="deals-section-wrapper__card-title">Selling Property</h3>
                  <p className="deals-section-wrapper__card-desc">
                    Maximize your property's value with our expert market analysis and premium marketing
                    strategies tailored for the Calgary and Red Deer markets.
                  </p>
                </div>
              </div>
              {/* Card 3: Investing */}
              <div className="deals-section-wrapper__card">
                <div className="deals-section-wrapper__card-overlay">
                  <h3 className="deals-section-wrapper__card-title">Investments</h3>
                  <p className="deals-section-wrapper__card-desc">
                    Secure your future with high-yield real estate investment opportunities. We provide deep
                    insights into emerging market trends.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* =======================
         SECTION 2: FAQ
         ======================= */}
        <Faq title="Frequently asked questions" items={faqs} />
        {/* BACK TO TOP */}
      </div>
    </>
  );
}

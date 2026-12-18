import Link from "next/link";

export const metadata = {
  title: "About Us | Maison Matka Management - Property Management Team Alberta",
  description:
    "Meet the property management team at Maison Matka. Trusted rental managers in Calgary providing professional Airbnb hosting support and comprehensive property management services.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>About Us</h2>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>About</li>
            </ol>
          </div>
        </div>
        {/* Brand Name Section */}
        <section className="brand-name-section">
          <div className="container">
            <h2 className="brand-name">Maison Matka</h2>
            <p className="brand-pronunciation">
              [meh-ZOHN MAHT-kah] French &amp; Finnish, noun: "House of the Journey."
            </p>
          </div>
        </section>
        {/* Our Story Section */}
        <section className="our-story-section">
          <div className="container">
            <div className="story-container">
              <div className="story-image">
                <img src="/images/story-img.jpg" alt="Maison Matka Story" />
              </div>
              <div className="story-content">
                <p className="story-subtitle">Pool Of Luxury</p>
                <h2 className="story-title">About Us</h2>
                <p className="story-text">
                  Maison Matka is more than property management; it is a house of journeys, rooted in Slavic
                  strength and French refinement. Maison means "house," Matka means "mother", together they
                  embody stability, care, and belonging.
                </p>
                <p className="story-text">
                  We exist to bring discipline and hospitality into perfect balance. For landlords and
                  investors, that means rigorous systems, transparent reporting, and long-term value. For
                  residents and guests, it means intentional spaces that feel warm, cared for, and truly
                  welcoming.
                </p>
                <p className="story-text">
                  At Maison Matka, luxury is not excess. It is trust. It is stability. It is the quiet
                  assurance that you are looked after, whether you own the home or call it your own for a
                  while.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Poem Section */}
        <section className="poem-section">
          <div className="container">
            <div className="poem-content">
              <h2 className="poem-title">About Us, Maison Matka</h2>
              <div className="poem-stanza">
                <p>A house of journeys,</p>
                <p>Built on strength and care.</p>
                <p>Where journeys once felt uncertain,</p>
                <p>Now they find a resting place</p>
              </div>
              <div className="poem-stanza">
                <p>Born of discipline,</p>
                <p>Shaped by hospitality,</p>
                <p>It holds both story and structure:</p>
                <p>For the one who owns,</p>
                <p>For the one who dwells,</p>
                <p>For the one who dreams of home.</p>
              </div>
              <div className="poem-stanza">
                <p>Here, luxury is not spectacle</p>
                <p>It is trust,</p>
                <p>It is stability,</p>
                <p>It is the quiet assurance</p>
                <p>That you are looked after.</p>
              </div>
              <div className="poem-signature">
                <p>Maison Matka</p>
              </div>
            </div>
          </div>
        </section>
        {/* Firepower Section */}
        <section className="firepower-section">
          {/* Mission Card */}
          <div className="firepower-card">
            <div className="firepower-image">
              <img src="/images/first.jpg" alt="Mission - Property Management" />
            </div>
            <div className="firepower-content">
              <h3 className="firepower-label">Mission</h3>
              <h2 className="firepower-title">About Us, Red Deer</h2>
              <p className="firepower-text">
                To deliver world-class property management that creates lasting value for landlords and
                investors, while ensuring guests and residents feel genuinely cared for.
              </p>
            </div>
          </div>
          {/* Vision Card */}
          <div className="firepower-card reverse">
            <div className="firepower-image">
              <img src="/images/second.jpg" alt="Vision - Property Management" />
            </div>
            <div className="firepower-content">
              <h3 className="firepower-label">Vision</h3>
              <h2 className="firepower-title">About Us, Red Deer</h2>
              <p className="firepower-text">
                To redefine property management in Alberta and beyond. Elevating real estate into curated
                living experiences that balance investor performance with human connection.
              </p>
            </div>
          </div>
          {/* Values Card */}
          <div className="firepower-card">
            <div className="firepower-image">
              <img src="/images/third.jpg" alt="Values - Property Management" />
            </div>
            <div className="firepower-content">
              <h3 className="firepower-label">Values</h3>
              <h2 className="firepower-title">About Us, Red Deer</h2>
              <p className="firepower-text">
                Our latest fragrance is inspired by the sense of awe and possibility felt when looking up at a
                star-strewn sky.
              </p>
            </div>
          </div>
        </section>
        {/* Tagline Name Section */}
        <section className="tagline-name-section">
          <div className="container">
            <h2 className="tagline-name">"Where life begins, where homes thrive"</h2>
          </div>
        </section>
        {/* CTA Section */}
        <section className="cta-section" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container">
            <div className="cta-content">
              <h2 className="cta-title">Join Our Team</h2>
              <p className="cta-description">
                Our dedicated team is committed to providing personalized and professional service to help you
                buy, sell, or rent with confidence.
              </p>
              <Link href="/careers" className="cta-button">
                Join Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

import Link from "next/link";

export const metadata = {
  title: "Our Story | Maison Matka - A House of Journeys",
  description:
    "Discover the meaning behind Maison Matka. A house of journeys rooted in strength, care, and belonging — redefining luxury property management in Calgary and Red Deer, Alberta.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        {/* Breadcrumbs */}
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Our Story</h2>
            <p className="hero-subtitle-about">Learn About Our Story</p>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>Our Story</li>
            </ol>
          </div>
        </div>
        <div className="story-divider"></div>
        {/* Chapter 1: The Beginning */}
        <section className="story-chapter cream">
          <div className="container">
            <span className="story-chapter-number">01</span>
            <h2 className="story-chapter-title">Where It All Began</h2>
            <p className="story-chapter-text">
              It started with a question that kept us awake at night:{" "}
              <span className="highlight">Why does finding a place to call home feel so impersonal?</span>
            </p>
            <p className="story-chapter-text">
              We had seen it too many times — investors treated like transaction numbers, tenants like
              temporary occupants, and properties managed with indifference. The industry had forgotten
              something essential: that behind every lease agreement is a human being seeking stability,
              comfort, and belonging.
            </p>
            <p className="story-chapter-text">
              So we set out to build something different. Not just another property management company, but a{" "}
              <span className="gold">sanctuary for journeys</span> — a place where the mother's instinct to
              nurture meets the discipline to protect what matters most.
            </p>
          </div>
        </section>
        {/* Image Break */}
        <div className="story-image-break">
          <img src="/images/story-img.jpg" alt="Maison Matka Journey" />
        </div>
        {/* Chapter 2: The Name */}
        <section className="story-chapter white">
          <div className="container">
            <span className="story-chapter-number">02</span>
            <h2 className="story-chapter-title">The Meaning Behind the Name</h2>
            <p className="story-chapter-text">
              <span className="highlight">Maison</span> — the French word for house — carries an elegance, a
              sense of intentional beauty. It speaks of spaces designed with care, where every detail has
              purpose.
            </p>
            <p className="story-chapter-text">
              <span className="highlight">Matka</span> — from Slavic roots meaning mother — represents
              strength wrapped in tenderness. The mother who builds, protects, and creates a haven for those
              she loves.
            </p>
            <p className="story-chapter-text">
              Together, <span className="gold">Maison Matka</span> embodies our deepest belief: that a house
              becomes a home when it's cared for with both precision and heart. We are the guardians of your
              journey — whether you're an investor trusting us with your legacy, or a resident seeking a place
              to rest your story.
            </p>
          </div>
        </section>
        {/* Pull Quote */}
        <section className="story-pullquote">
          <p className="story-pullquote-text">
            "We don't just manage properties. We honour the journeys that unfold within them."
          </p>
        </section>
        {/* Chapter 3: What We Believe */}
        <section className="story-chapter navy">
          <div className="container">
            <span className="story-chapter-number">03</span>
            <h2 className="story-chapter-title">What We Believe</h2>
            <p className="story-chapter-text">
              We believe that <span className="highlight">luxury is not excess</span> — it is the quiet
              assurance that you are looked after. It's in the details: the prompt response, the transparent
              report, the extra care that goes unnoticed but deeply felt.
            </p>
            <p className="story-chapter-text">
              We believe that discipline and hospitality are not opposites — they are partners. One without
              the other creates either cold efficiency or chaotic warmth. Together, they create{" "}
              <span className="highlight">trust</span>.
            </p>
            <p className="story-chapter-text">
              And we believe that every property has a soul. Our job is not to extract value from it, but to
              nurture it — so that it can provide stability for the investor and sanctuary for the resident.
            </p>
          </div>
        </section>
        {/* The Poem */}
        <section className="story-poem-wrapper">
          <div className="story-poem-card">
            <div className="story-poem-header">
              <p className="story-poem-label">A Poem for Our Journey</p>
              <h2 className="story-poem-title">Maison Matka</h2>
            </div>
            <div className="story-poem-body">
              <div className="story-poem-stanza">
                <p>A house of journeys,</p>
                <p>Built on strength and care.</p>
                <p>Where paths once felt uncertain,</p>
                <p>Now find a resting place.</p>
              </div>
              <div className="story-poem-stanza">
                <p>Born of discipline,</p>
                <p>Shaped by hospitality,</p>
                <p>It holds both story and structure —</p>
                <p>For the one who owns,</p>
                <p>For the one who dwells,</p>
                <p>For the one who dreams of home.</p>
              </div>
              <div className="story-poem-stanza">
                <p>Here, luxury is not spectacle.</p>
                <p>It is trust.</p>
                <p>It is stability.</p>
                <p>It is the quiet assurance</p>
                <p>That you are looked after.</p>
              </div>
              <div className="story-poem-signature">
                <p>— Maison Matka</p>
              </div>
            </div>
          </div>
        </section>
        {/* Values Section */}
        <section className="story-values-wrapper">
          <div className="story-values-header">
            <p className="story-values-eyebrow">Our Foundation</p>
            <h2 className="story-values-title">The Values We Live By</h2>
          </div>
          <div className="story-values-grid">
            <div className="story-value-item">
              <div className="story-value-icon">I</div>
              <h3>Discipline</h3>
              <p>
                Precision in every process. Accountability in every promise. We protect your investment with
                unwavering rigor.
              </p>
            </div>
            <div className="story-value-item">
              <div className="story-value-icon">II</div>
              <h3>Hospitality</h3>
              <p>
                Warmth that transforms spaces into sanctuaries. Every interaction is an opportunity to make
                someone feel at home.
              </p>
            </div>
            <div className="story-value-item">
              <div className="story-value-icon">III</div>
              <h3>Trust</h3>
              <p>
                Built through transparency, honoured through action. We earn your confidence one honest
                conversation at a time.
              </p>
            </div>
            <div className="story-value-item">
              <div className="story-value-icon">IV</div>
              <h3>Excellence</h3>
              <p>
                Not perfection, but the relentless pursuit of better. Every detail matters. Every standard is
                upheld.
              </p>
            </div>
          </div>
        </section>
        {/* Final Promise */}
        <section className="story-promise">
          <div className="container">
            <p className="story-promise-eyebrow">Our Promise to You</p>
            <h2 className="story-promise-title">
              Where Life Begins,
              <br />
              Where Homes Thrive.
            </h2>
            <p className="story-promise-text">
              Whether you're an investor entrusting us with your portfolio or a resident searching for your
              next chapter, we make the same promise: <strong>You will be looked after.</strong> Not with
              empty words, but with actions that speak of care, competence, and commitment.
            </p>
            <Link href="/contact" className="story-promise-btn">
              <span>Begin Your Journey</span> <span>→</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

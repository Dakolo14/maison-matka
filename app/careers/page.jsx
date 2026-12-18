import Link from "next/link";

import JobBrowser from "@/components/careers/JobBrowser";
import { jobs } from "@/lib/jobs";

export const metadata = {
  title: "Careers | Maison Matka - Property Management Jobs in Alberta",
  description:
    "Join the Maison Matka team. Explore career opportunities in property management across Calgary and Red Deer, Alberta. View open positions and apply today.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Career</h2>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>Career</li>
            </ol>
          </div>
        </div>
        {/* Investing In You Section */}
        <section className="investing-section">
          <div className="container">
            <div className="investing-left">
              <h2 className="investing-title">Investing in You</h2>
            </div>
            <div className="investing-right">
              <p className="investing-text">
                When you join Maison Matka, you're joining a private, family led firm with a rich history of
                transformative work in our communities. You're joining a company with a pioneering focus on
                sustainability, innovation and placemaking.
              </p>
            </div>
          </div>
        </section>
        {/* Quote Banner Section */}
        <section className="quote-banner-section">
          <div className="container">
            <p className="quote-banner-text">
              "Maison Matka means strength, care, and belonging. These values allow us to balance precision
              with hospitality — creating spaces defined by trust, stability, and genuine warmth."
            </p>
          </div>
        </section>
        <section className="investors-why-section">
          <div className="investors-why-container">
            {/* Header Group */}
            <div className="investors-why-header">
              <h2 className="investors-why-title">Why Work at Maison Matka?</h2>
              <p className="investors-why-subtitle">
                Join a team redefining property management, where precision meets care, and every role
                contributes to creating spaces that feel like home.
              </p>
            </div>
            {/* 4 Column Grid */}
            <div className="investors-why-grid">
              {/* Item 1: Property Insurance */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img src="/images/excellence.gif" alt="Excellence Icon" className="why-icon-img" />
                <h3 className="why-item-title">Pursuit of Excellence</h3>
                <p className="why-item-desc">
                  Be part of a company that values discipline, refinement, and the highest standards in
                  everything we do.
                </p>
              </div>
              {/* Item 2: Investment Advisory */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img src="/images/leadership.gif" alt="Leadership Icon" className="why-icon-img" />
                <h3 className="why-item-title">Empowering Leadership</h3>
                <p className="why-item-desc">
                  Work with leaders who see your strengths, guide with purpose, and help you grow with
                  confidence.
                </p>
              </div>
              {/* Item 3: Luxury Properties */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img src="/images/culture.gif" alt="Culture Icon" className="why-icon-img" />
                <h3 className="why-item-title">Culture of Care</h3>
                <p className="why-item-desc">
                  Experience a workplace built on respect, balance, and genuine connection, where people come
                  first.
                </p>
              </div>
              {/* Item 4: Relocation Services */}
              <div className="why-item">
                {/* ADD YOUR IMAGE LINK IN SRC BELOW */}
                <img src="/images/growth.gif" alt="Growth Icon" className="why-icon-img" />
                <h3 className="why-item-title">Meaningful Growth</h3>
                <p className="why-item-desc">
                  Develop your skills, expand your career, and contribute to shaping the future of luxury
                  property management.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Firepower Section */}
        <section className="firepower-section career-firepower-section">
          {/* What We're Looking For Card */}
          <div className="firepower-card">
            <div className="firepower-image">
              <img src="/images/firepower-1.jpg" alt="What We're Looking For" />
            </div>
            <div className="firepower-content">
              <h3 className="firepower-label">Careers</h3>
              <h2 className="firepower-title">What We're Looking For</h2>
              <p className="firepower-text">
                We seek individuals who embody discipline, hospitality, and a genuine commitment to
                excellence. Whether you're experienced in property management or eager to learn, we value
                integrity, attention to detail, and the ability to create meaningful connections with clients
                and residents alike.
              </p>
            </div>
          </div>
          {/* What You'll Gain Card */}
          <div className="firepower-card reverse">
            <div className="firepower-image">
              <img src="/images/firepower-2.jpg" alt="What You'll Gain" />
            </div>
            <div className="firepower-content">
              <h3 className="firepower-label">Benefits</h3>
              <h2 className="firepower-title">What You'll Gain</h2>
              <p className="firepower-text">
                Join Maison Matka and gain more than a job — gain a purpose. Enjoy competitive compensation,
                professional development opportunities, a supportive team culture, and the chance to shape the
                future of luxury property management in Alberta. Your growth is our priority.
              </p>
            </div>
          </div>
        </section>
        {/* Career Openings Section */}
        <section className="career-openings-section">
          <div className="career-openings-container">
            {/* Header */}
            <div className="career-openings-header">
              <p className="career-openings-subtitle">Come Join Us</p>
              <h2 className="career-openings-title">Career Openings</h2>
              <p className="career-openings-text">
                We're always looking for creative, talented self-starters to join the family. Check out our
                open roles below and fill out an application.
              </p>
            </div>
            <JobBrowser jobs={jobs} />
          </div>
        </section>
      </div>
    </>
  );
}

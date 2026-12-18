import Link from "next/link";

import SubmitForm from "@/components/SubmitForm";
import WatchStory from "@/components/WatchStory";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact Us | Maison Matka - Get in Touch Today",
  description:
    "Contact Maison Matka for property management inquiries in Calgary and Red Deer. Reach out for investor services, rental inquiries, or general questions. We're here to help.",
};

export default function Page() {
  return (
    <>
      <div className="main-content">
        <div className="breadcrumbs" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
          <div className="container content">
            <h2>Contact Us</h2>
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Contact Us</li>
            </ol>
          </div>
        </div>
        {/* Services Hero Section */}
        <section className="contact-hero-section">
          <div className="container">
            <div className="contact-hero-left">
              <h2 className="contact-hero-title">Let's Talk With Maison Matka Management</h2>
            </div>
            <div className="contact-hero-right">
              <p className="contact-hero-text">
                Dream interpretation has many for it can be done be done for the sake of fun, hobby or can be
                taken up as a serious career.
              </p>
            </div>
          </div>
        </section>
        {/* Contact Form Section */}
        <section className="contact-form-section">
          <div className="container">
            {/* Left Side - Info */}
            <div className="contact-info">
              <h2 className="contact-info-title">Get In Touch With Us</h2>
              <p className="contact-info-text">
                Let's collaborate to turn your ideas into impactful designs and unforgettable creative
                experiences.
              </p>
              <div className="contact-info-divider"></div>
              <div className="contact-details">
                <div className="contact-detail-block">
                  <h4>Company Address</h4>
                  <p>
                    Calgary &amp; Red Deer,
                    <br />
                    Alberta, Canada
                  </p>
                </div>
                <div className="contact-detail-block">
                  <h4>Contact</h4>
                  <a href="tel:+14031234567">(+1) 403-123-4567</a>{" "}
                  <a href="mailto:info@maisonmatka.ca">info@maisonmatka.ca</a>
                </div>
              </div>
            </div>
            {/* Right Side - Form */}
            <SubmitForm
              className="contact-form-wrapper"
              successTitle="Message sent"
              successMessage="Thank you for reaching out. A member of our team will get back to you within one business day."
            >
              <input
                type="text"
                className="contact-form-input"
                placeholder="Full Name"
                name="name"
                aria-label="Full Name"
                required
                autoComplete="name"
              />
              <input
                type="email"
                className="contact-form-input"
                placeholder="Email Address"
                name="email"
                aria-label="Email Address"
                required
                autoComplete="email"
              />
              <input
                type="tel"
                className="contact-form-input"
                placeholder="Phone Number"
                name="phone"
                aria-label="Phone Number"
                autoComplete="tel"
              />
              <input
                type="text"
                className="contact-form-input"
                placeholder="Subject"
                name="subject"
                aria-label="Subject"
              />
              <textarea
                className="contact-form-textarea"
                name="message"
                aria-label="Message"
                placeholder="Project Information....."
                required
              />
              <button type="submit" className="contact-form-submit">
                Submit
              </button>
            </SubmitForm>
          </div>
        </section>
        <WatchStory videoSrc={site.storyVideo} />
      </div>
    </>
  );
}

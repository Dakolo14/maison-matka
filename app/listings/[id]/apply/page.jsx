import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SubmitForm from "@/components/SubmitForm";
import { getPublishedProperties, getPublishedProperty } from "@/lib/db";
import { isRental, propertyRef } from "@/lib/properties";

export async function generateStaticParams() {
  return (await getPublishedProperties()).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = await getPublishedProperty(id);
  return p ? { title: `Apply: ${p.title} | Maison Matka`, robots: { index: false } } : {};
}

export default async function PropertyApplicationPage({ params }) {
  const { id } = await params;
  const p = await getPublishedProperty(id);
  if (!p) notFound();

  return (
    <>
      <PageHero
        title="Application Form"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Listings", href: "/listings" },
          { label: p.title, href: `/listings/${p.id}` },
          { label: "Apply" },
        ]}
      />
      <section className="application-form-section">
        <div className="container">
          <SubmitForm
            className="application-form"
            successTitle="Application received"
            successMessage={`Thanks for applying for ${p.title}. Our team will review your application and contact you within 2 business days.`}
          >
            <div className="form-job-title">
              <h2>
                Application for: <span>{p.title}</span>
              </h2>
              <p style={{ marginTop: "5px", color: "#666" }}>
                Reference ID: <span>{propertyRef(p)}</span>
              </p>
            </div>
            {/* Personal Details */}
            <div className="form-section">
              <h3 className="section-title">Personal Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">
                    First Name <span className="required">*</span>
                  </label>
                  <input type="text" id="firstName" name="firstName" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">
                    Last Name <span className="required">*</span>
                  </label>
                  <input type="text" id="lastName" name="lastName" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">
                    Email Address <span className="required">*</span>
                  </label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">
                    Phone Number <span className="required">*</span>
                  </label>
                  <input type="tel" id="phone" name="phone" required />
                </div>
              </div>
            </div>
            {/* Application Type (Rent vs Invest) */}
            <div className="form-section">
              <h3 className="section-title">Application Details</h3>
              <div className="form-group">
                <label htmlFor="applicationType">
                  I am applying to: <span className="required">*</span>
                </label>
                <select
                  id="applicationType"
                  name="applicationType"
                  required
                  defaultValue={isRental(p) ? "rent" : "invest"}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="rent">Rent this Property</option>
                  <option value="invest">Invest / Buy this Property</option>
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="offerAmount">Offer Amount / Monthly Rent Budget</label>
                  <input type="text" id="offerAmount" name="offerAmount" placeholder="$" />
                </div>
                <div className="form-group">
                  <label htmlFor="moveInDate">Desired Move-in / Closing Date</label>
                  <input type="date" id="moveInDate" name="moveInDate" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Additional Notes / Proposal</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us more about your offer or rental history..."
                />
              </div>
            </div>
            {/* Documents */}
            <div className="form-section">
              <h3 className="section-title">Documents</h3>
              <div className="form-group">
                <label>Upload ID or Proof of Funds (Optional)</label>
                <div className="file-upload">
                  <div className="file-upload-container">
                    <input
                      type="file"
                      className="file-input"
                      id="documents"
                      name="documents"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <div className="file-upload-text">
                      <p>Drag &amp; drop files or Browse</p>
                      <span className="file-limit">Supported formats: PDF, JPG, PNG (Max 5MB)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="submit-btn">
                Submit Application
              </button>
            </div>
          </SubmitForm>
        </div>
      </section>
    </>
  );
}

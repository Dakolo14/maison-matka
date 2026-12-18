import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import SubmitForm from "@/components/SubmitForm";
import { getJob, jobs } from "@/lib/jobs";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  return job ? { title: `Apply: ${job.title} | Maison Matka Careers`, robots: { index: false } } : {};
}

export default async function JobApplicationPage({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  return (
    <>
      <PageHero
        title="Apply Now"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Careers", href: "/careers" },
          { label: job.title, href: `/careers/${job.slug}` },
          { label: "Apply" },
        ]}
      />
      <section className="application-form-section">
        <div className="container">
          {/* Back Link */}
          <Link href={`/careers/${job.slug}`} className="job-back-link">
            <Icon name="arrow-back-outline" /> Back to Job Details
          </Link>
          <SubmitForm
            className="application-form"
            encType="multipart/form-data"
            successTitle="Application received"
            successMessage={`Thank you for applying for the ${job.title} role. We will review your submission and get back to you soon.`}
          >
            {/* Job Title Header */}
            <div className="form-job-title">
              <h2>
                Apply for <span>{job.title}</span>
              </h2>
            </div>
            {/* Personal Information */}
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
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input type="text" id="address" name="address" placeholder="City, Province" />
              </div>
            </div>
            {/* Professional Information */}
            <div className="form-section">
              <h3 className="section-title">Professional Background</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="experience">
                    Years of Experience <span className="required">*</span>
                  </label>
                  <select id="experience" name="experience" required>
                    <option value="">Select...</option>
                    <option value="0-1">Less than 1 year</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="startDate">Available Start Date</label>
                  <input type="date" id="startDate" name="startDate" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="linkedin">LinkedIn Profile URL</label>
                <input
                  type="url"
                  id="linkedin"
                  name="linkedin"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
              <div className="form-group">
                <label htmlFor="portfolio">Portfolio / Website URL</label>
                <input type="url" id="portfolio" name="portfolio" placeholder="https://yourwebsite.com" />
              </div>
            </div>
            {/* Documents */}
            <div className="form-section">
              <h3 className="section-title">Documents</h3>
              <div className="file-upload">
                <label>
                  Resume / CV <span className="required">*</span>
                </label>
                <div className="file-upload-container">
                  <input
                    type="file"
                    id="resume"
                    name="resume"
                    className="file-input"
                    accept=".pdf,.doc,.docx"
                    required
                  />
                  <div className="file-upload-text">
                    <p>Click to upload or drag and drop</p>
                    <span className="file-limit">PDF, DOC, DOCX (Max 5MB)</span>
                  </div>
                </div>
              </div>
              <div className="file-upload">
                <label>Cover Letter</label>
                <div className="file-upload-container">
                  <input
                    type="file"
                    id="coverLetter"
                    name="coverLetter"
                    className="file-input"
                    accept=".pdf,.doc,.docx"
                  />
                  <div className="file-upload-text">
                    <p>Click to upload or drag and drop</p>
                    <span className="file-limit">PDF, DOC, DOCX (Max 5MB)</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Additional Information */}
            <div className="form-section">
              <h3 className="section-title">Additional Information</h3>
              <div className="form-group">
                <label htmlFor="coverMessage">Why are you interested in this role?</label>
                <textarea
                  id="coverMessage"
                  name="coverMessage"
                  rows="5"
                  placeholder="Tell us about yourself and why you'd be a great fit for this position..."
                />
              </div>
              <div className="form-group">
                <label htmlFor="referral">How did you hear about us?</label>
                <select id="referral" name="referral">
                  <option value="">Select...</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="indeed">Indeed</option>
                  <option value="website">Company Website</option>
                  <option value="referral">Employee Referral</option>
                  <option value="social">Social Media</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            {/* Hidden field for job ID */}
            <input type="hidden" name="jobId" value={job.slug} />
            {/* Submit Button */}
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

import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { getJob, jobs } from "@/lib/jobs";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return {};
  return {
    title: `${job.title} | Maison Matka Careers`,
    description: job.about,
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

function Block({ title, items, children }) {
  return (
    <div className="job-details-block">
      <h3 className="job-block-title">{title}</h3>
      {children}
      {items && (
        <ul className="job-block-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function JobDetailsPage({ params }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const info = [
    ["Department", job.department],
    ["Employment Type", job.type],
    ["Location", job.location],
    ["Openings", job.openings],
  ];

  return (
    <>
      <PageHero
        title={job.title}
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }, { label: job.title }]}
      />

      <section className="job-details-section">
        <div className="container">
          <Link href="/careers" className="job-back-link">
            <Icon name="arrow-back-outline" /> Back to All Jobs
          </Link>

          <div className="job-details-container">
            <div className="job-details-main">
              <div className="job-details-header">
                <div className="job-details-tags">
                  <span className="job-detail-tag department">{job.department}</span>{" "}
                  <span className="job-detail-tag type">{job.type}</span>{" "}
                  <span className="job-detail-tag openings">{job.openings}</span>
                </div>
                <h1 className="job-details-title">{job.title}</h1>
                <p className="job-details-location">
                  <Icon name="location-outline" /> {job.location}
                </p>
              </div>

              <Block title="About the Role">
                <p className="job-block-text">{job.about}</p>
              </Block>
              <Block title="Key Responsibilities" items={job.responsibilities} />
              <Block title="Requirements" items={job.requirements} />
              <Block title="What We Offer" items={job.benefits} />
            </div>

            <aside className="job-details-sidebar">
              <div className="job-apply-card">
                <h4 className="job-apply-title">Interested in this role?</h4>
                <p className="job-apply-text">
                  Join our team and help shape the future of luxury property management.
                </p>
                <Link href={`/careers/${job.slug}/apply`} className="job-apply-btn">
                  Apply Now
                </Link>
              </div>
              <div className="job-info-card">
                {info.map(([label, value]) => (
                  <div className="job-info-item" key={label}>
                    <span className="job-info-label">{label}</span>{" "}
                    <span className="job-info-value">{value}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

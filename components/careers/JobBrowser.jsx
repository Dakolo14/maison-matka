"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export default function JobBrowser({ jobs }) {
  const [q, setQ] = useState("");
  const [department, setDepartment] = useState("");
  const [type, setType] = useState("");

  const departments = useMemo(() => [...new Set(jobs.map((j) => j.department))].sort(), [jobs]);
  const types = useMemo(() => [...new Set(jobs.map((j) => j.type))].sort(), [jobs]);

  const results = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(q.trim().toLowerCase()) &&
      (!department || j.department === department) &&
      (!type || j.type === type),
  );

  return (
    <>
      <div className="career-search-wrapper">
        <div className="career-search-input-wrapper">
          <svg
            className="career-search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <input
            type="search"
            className="career-search-input"
            placeholder="Search jobs..."
            aria-label="Search jobs"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="career-filters">
          <select
            className="career-filter-select"
            aria-label="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <select
            className="career-filter-select"
            aria-label="Job type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="career-job-list">
        {results.map((job) => (
          <div className="career-job-card" key={job.slug}>
            <div className="career-job-left">
              <img src="/images/hiring-job-icon.gif" alt="" className="career-job-icon" />
              <div className="career-job-info">
                <h3 className="career-job-title">
                  <Link href={`/careers/${job.slug}`}>{job.title}</Link>
                </h3>
                <div className="career-job-tags">
                  <span className="career-job-tag department">{job.department}</span>{" "}
                  <span className="career-job-tag type">{job.type}</span>{" "}
                  <span className="career-job-tag openings">{job.openings}</span>
                </div>
              </div>
            </div>
            <div className="career-job-meta">
              <div className="career-job-meta-item">
                <span className="career-job-meta-label">Department</span>{" "}
                <span className="career-job-meta-value">{job.department}</span>
              </div>
              <div className="career-job-meta-item">
                <span className="career-job-meta-label">Type</span>{" "}
                <span className="career-job-meta-value">{job.type}</span>
              </div>
            </div>
            <Link href={`/careers/${job.slug}`} className="career-job-arrow" aria-label={`View ${job.title}`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7"></path>
              </svg>
            </Link>
          </div>
        ))}

        {results.length === 0 && (
          <div className="career-empty-state">
            <img src="/images/no-job.gif" alt="" className="career-empty-icon" />
            <p className="career-empty-text">
              No job openings match your search. Please try different filters.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

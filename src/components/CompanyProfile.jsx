import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  ArrowUpRight,
  Building2
} from "lucide-react";
import "./CompanyProfile.css";

function CompanyProfile({ jobs }) {
  const { companySlug } = useParams();

  // Find all jobs belonging to this company
  const companyJobs = jobs.filter(
    (job) =>
      job.company.toLowerCase().replace(/\s+/g, "-") === companySlug
  );

  // Handle invalid company URL
  if (companyJobs.length === 0) {
    return (
      <div className="company-not-found">
        <Building2 size={45} />
        <h2>Company Not Found</h2>
        <p>We couldn't find this company in CareerConnect.</p>
        <Link to="/">Back to Jobs</Link>
      </div>
    );
  }

  // Get company details from the first matching job
  const company = companyJobs[0];

  // Get unique job categories and locations
  const categories = [...new Set(
    companyJobs.map((job) => job.category)
  )];

  const locations = [...new Set(
    companyJobs.map((job) => job.location)
  )];

  return (
    <div className="company-profile-page">

      {/* Navbar */}
      <header className="company-navbar">
        <Link to="/" className="company-logo">
          Career<span>Connect.</span>
        </Link>

        <Link to="/" className="company-back-link">
          <ArrowLeft size={16} />
          Back to Jobs
        </Link>
      </header>

      <main className="company-container">

        {/* Breadcrumb */}
        <div className="company-breadcrumb">
          <Link to="/">Home</Link> / Companies / {company.company}
        </div>

        {/* Company Header */}
        <section className="company-header-card">

          <div
            className="company-profile-icon"
            style={{ color: company.color }}
          >
            {company.initial}
          </div>

          <div className="company-header-info">
            <span className="company-profile-label">
              COMPANY PROFILE
            </span>

            <h1>{company.company}</h1>

            <div className="company-header-meta">
              <span>
                <MapPin size={16} />
                {locations.join(" · ")}
              </span>

              <span>
                <Briefcase size={16} />
                {companyJobs.length} Open{" "}
                {companyJobs.length === 1 ? "Position" : "Positions"}
              </span>
            </div>
          </div>
        </section>

        <div className="company-profile-layout">

          {/* Main Content */}
          <section className="company-profile-main">

            <div className="company-profile-card">
              <h2>About the Company</h2>
              <p>{company.companyOverview}</p>
            </div>

            <div className="company-profile-card">
              <h2>Available Job Openings</h2>

              <p className="company-jobs-subtitle">
                Explore the opportunities currently listed at{" "}
                {company.company}.
              </p>

              <div className="company-openings-list">
                {companyJobs.map((job) => (
                  <article
                    className="company-opening"
                    key={job.id}
                  >
                    <div className="opening-top">
                      <div>
                        <h3>{job.title}</h3>
                        <p>{job.company}</p>
                      </div>

                      <span className="opening-posted">
                        {job.posted}
                      </span>
                    </div>

                    <div className="opening-meta">
                      <span>
                        <MapPin size={15} />
                        {job.location}
                      </span>

                      <span>
                        <Briefcase size={15} />
                        {job.type}
                      </span>
                    </div>

                    <div className="opening-bottom">
                      <strong>{job.salary}</strong>

                      <div className="opening-actions">
                        <Link
                          to={`/jobs/${job.id}`}
                          className="opening-details-btn"
                        >
                          View Details
                          <ArrowUpRight size={15} />
                        </Link>

                        <Link
                          to={`/apply/${job.id}`}
                          className="opening-apply-btn"
                        >
                          Apply Now
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

          </section>

          {/* Sidebar */}
          <aside className="company-profile-sidebar">

            <div className="company-profile-card">
              <h2>Company Overview</h2>

              <div className="company-sidebar-info">
                <span>Company Name</span>
                <strong>{company.company}</strong>
              </div>

              <div className="company-sidebar-info">
                <span>Job Openings</span>
                <strong>{companyJobs.length}</strong>
              </div>

              <div className="company-sidebar-info">
                <span>Job Categories</span>
                <strong>{categories.join(", ")}</strong>
              </div>

              <div className="company-sidebar-info">
                <span>Job Locations</span>
                <strong>{locations.join(", ")}</strong>
              </div>
            </div>

          </aside>

        </div>
      </main>
    </div>
  );
}

export default CompanyProfile;

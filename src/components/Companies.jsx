import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Briefcase,
  ArrowUpRight,
  Building2
} from "lucide-react";
import "./Companies.css";

function Companies({ jobs }) {
  const [search, setSearch] = useState("");

  // Create a unique list of companies from the jobs array
  const companies = jobs.reduce((result, job) => {
    const existingCompany = result.find(
      (company) => company.name === job.company
    );

    if (!existingCompany) {
      result.push({
        name: job.company,
        initial: job.initial,
        color: job.color,
        location: job.location,
        overview: job.companyOverview,
        jobs: [job]
      });
    } else {
      existingCompany.jobs.push(job);
    }

    return result;
  }, []);

  // Search companies by name or location
  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(search.toLowerCase()) ||
    company.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="companies-page">

      {/* Navigation Bar */}
      <header className="companies-navbar">
        <Link to="/" className="companies-logo">
          Career<span>Connect.</span>
        </Link>

        <Link to="/" className="companies-back-link">
          Back to Jobs
        </Link>
      </header>

      <main className="companies-container">

        {/* Page Heading */}
        <section className="companies-heading">
          <span className="companies-eyebrow">
            EXPLORE EMPLOYERS
          </span>

          <h1>Discover Great Companies</h1>

          <p>
            Explore organizations, learn about their work,
            and discover exciting career opportunities.
          </p>
        </section>

        {/* Search Bar */}
        <div className="companies-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search companies by name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>
              Clear
            </button>
          )}
        </div>

        {/* Company Count */}
        <div className="companies-results-heading">
          <div>
            <h2>Top Companies</h2>
            <p>
              {filteredCompanies.length}{" "}
              {filteredCompanies.length === 1 ? "Company" : "Companies"} Found
            </p>
          </div>
        </div>

        {/* Company Cards */}
        {filteredCompanies.length > 0 ? (
          <div className="companies-grid">

            {filteredCompanies.map((company) => (
              <article
                className="directory-company-card"
                key={company.name}
              >

                <div className="directory-card-top">
                  <div
                    className="directory-company-icon"
                    style={{ color: company.color }}
                  >
                    {company.initial}
                  </div>

                  <span className="company-hiring-label">
                    Hiring
                  </span>
                </div>

                <h3>{company.name}</h3>

                <p className="directory-company-location">
                  <MapPin size={15} />
                  {company.location}
                </p>

                <p className="directory-company-description">
                  {company.overview}
                </p>

                <div className="directory-company-footer">
                  <span>
                    <Briefcase size={15} />
                    {company.jobs.length}{" "}
                    {company.jobs.length === 1 ? "Job" : "Jobs"}
                  </span>

                  <Link
                    to={`/companies/${company.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="company-profile-btn"
                  >
                    View Profile
                    <ArrowUpRight size={16} />
                  </Link>
                </div>

              </article>
            ))}

          </div>
        ) : (
          <div className="companies-empty-state">
            <Building2 size={40} />
            <h3>No Companies Found</h3>
            <p>
              Try searching with another company name or location.
            </p>

            <button onClick={() => setSearch("")}>
              Clear Search
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

export default Companies;

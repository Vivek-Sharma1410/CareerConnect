import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  Clock,
  Users,
  CalendarDays,
  ArrowLeft,
  CheckCircle2,
  Building2,
  ArrowUpRight,
  Bookmark
} from "lucide-react";
import "./JobDetails.css";

function JobDetails({ jobs, savedJobs, onToggleSave }) {
  const { jobId } = useParams();

  const job = jobs.find((item) => item.id === Number(jobId));

  if (!job) {
    return (
      <div className="job-not-found">
        <h2>Job not found!</h2>
        <Link to="/">Back to Jobs</Link>
      </div>
    );
  }

  const similarJobs = jobs.filter(
    (item) => item.id !== job.id && item.category === job.category
  );

  return (
    <div className="job-details-page">
      <header className="details-navbar">
        <Link to="/" className="details-logo">
          Career<span>Connect.</span>
        </Link>
        <Link to="/" className="back-jobs-link">
          <ArrowLeft size={16} /> Back to Jobs
        </Link>
      </header>

      <main className="details-container">
        <div className="details-breadcrumb">
          Home / Jobs / {job.title}
        </div>

        <div className="details-layout">
          <section className="details-main">

            <div className="details-card job-overview">
              <div className="overview-top">
  <div
    className="details-company-logo"
    style={{ color: job.color }}
  >
    {job.initial}
  </div>

  <div className="overview-actions">
    <span className="posted-label">{job.posted}</span>

    <button
      className={`details-save-btn ${
        savedJobs.includes(job.id) ? "saved" : ""
      }`}
      onClick={() => onToggleSave(job.id)}
      aria-pressed={savedJobs.includes(job.id)}
    >
      <Bookmark
        size={17}
        fill={savedJobs.includes(job.id) ? "currentColor" : "none"}
      />
      {savedJobs.includes(job.id) ? "Saved" : "Save Job"}
    </button>
  </div>
</div>

              <h1>{job.title}</h1>
              <h3>{job.company}</h3>

              <div className="overview-meta">
                <span><MapPin size={16} /> {job.location}</span>
                <span><Briefcase size={16} /> {job.type}</span>
                <span><Clock size={16} /> {job.experience}</span>
              </div>

              <div className="overview-bottom">
                <strong>{job.salary}</strong>
                <Link to={`/apply/${job.id}`} className="details-apply-btn">
                  Apply Now <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            <div className="details-card">
              <h2>Job Description</h2>
              <p>{job.description}</p>
            </div>

            <div className="details-card">
              <h2>Key Responsibilities</h2>
              <ul className="details-list">
                {job.responsibilities.map((item, index) => (
                  <li key={index}>
                    <CheckCircle2 size={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="details-card">
              <h2>Required Qualifications</h2>
              <ul className="details-list">
                {job.qualifications.map((item, index) => (
                  <li key={index}>
                    <CheckCircle2 size={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="details-card">
              <h2>Key Skills</h2>
              <div className="details-skills">
                {job.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>

            <div className="details-card">
              <h2>About the Company</h2>
              <div className="company-about-heading">
                <Building2 size={20} />
                <strong>{job.company}</strong>
              </div>
              <p>{job.companyOverview}</p>
            </div>

            {similarJobs.length > 0 && (
              <div className="details-card">
                <h2>Similar Jobs</h2>
                <div className="similar-jobs-list">
                  {similarJobs.map((item) => (
                    <div className="similar-job-item" key={item.id}>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.company} · {item.location}</p>
                      </div>
                      <Link to={`/jobs/${item.id}`}>
                        View <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </section>

          <aside className="details-sidebar">
            <div className="details-card sidebar-card">
              <h2>Job Overview</h2>

              <div className="sidebar-info">
                <Users size={19} />
                <div>
                  <span>Openings</span>
                  <strong>{job.openings} Positions</strong>
                </div>
              </div>

              <div className="sidebar-info">
                <Clock size={19} />
                <div>
                  <span>Experience</span>
                  <strong>{job.experience}</strong>
                </div>
              </div>

              <div className="sidebar-info">
                <CalendarDays size={19} />
                <div>
                  <span>Posted</span>
                  <strong>{job.posted}</strong>
                </div>
              </div>

              <div className="sidebar-info">
                <Briefcase size={19} />
                <div>
                  <span>Job Type</span>
                  <strong>{job.type}</strong>
                </div>
              </div>

              <div className="sidebar-salary">
                <span>Expected Salary</span>
                <strong>{job.salary}</strong>
              </div>

              <Link to={`/apply/${job.id}`} className="sidebar-apply-btn">
                Apply for this Job
              </Link>
            </div>

            <div className="details-card sidebar-company">
              <h2>Company Information</h2>
              <div className="sidebar-company-logo" style={{ color: job.color }}>
                {job.initial}
              </div>
              <h3>{job.company}</h3>
              <p>{job.companyOverview}</p>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}

export default JobDetails;

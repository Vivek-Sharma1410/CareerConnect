import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Bookmark, ArrowUpRight } from "lucide-react";
import "./JobCard.css";

function JobCard({ job, isSaved, onToggleSave }) {

  return (
    <article className="job-card">

      {/* Company Logo */}
      <div className="job-card-top">

        <div
          className="company-logo"
          style={{ color: job.color }}
        >
          {job.initial}
        </div>

        {/* Bookmark Button */}
        <button
          className={`save-btn ${isSaved ? "saved" : ""}`}
          onClick={() => onToggleSave(job.id)}
          aria-label={`Save ${job.title} at ${job.company}`}
          aria-pressed={isSaved}
        >
          <Bookmark
            size={18}
            fill={isSaved ? "currentColor" : "none"}
          />
        </button>

      </div>

      {/* Job Category */}
      <div className="job-tags">
        <span>{job.type}</span>
        <span>{job.category}</span>
      </div>

      {/* Job Information */}
      <h3>{job.title}</h3>

      <Link
  to={`/companies/${job.company.toLowerCase().replace(/\s+/g, "-")}`}
  className="company-name company-name-link"
>
  {job.company}
</Link>

      <div className="job-location">
        <MapPin size={14} />
        {job.location}
      </div>

      {/* Salary and Buttons */}
      <div className="job-card-bottom">

        <strong>{job.salary}</strong>

        <a
          href={`/jobs/${job.id}`}
          className="details-btn"
        >
          View Details
          <ArrowUpRight size={15} />
        </a>

        <a
          href={`/apply/${job.id}`}
          className="apply-btn"
        >
          Apply Now
        </a>

      </div>

    </article>
  );
}

export default JobCard;

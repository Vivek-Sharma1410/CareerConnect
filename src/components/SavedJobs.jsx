import React from "react";
import { Link } from "react-router-dom";
import { Bookmark, ArrowLeft, Briefcase } from "lucide-react";
import JobCard from "./JobCard";
import "./SavedJobs.css";

function SavedJobs({ jobs, savedJobs, onToggleSave }) {

  // Get only the jobs bookmarked by the user
  const bookmarkedJobs = jobs.filter((job) =>
    savedJobs.includes(job.id)
  );

  return (
    <div className="saved-jobs-page">

      {/* Navbar */}
      <header className="saved-navbar">
        <Link to="/" className="saved-logo">
          Career<span>Connect.</span>
        </Link>

        <Link to="/" className="saved-back-link">
          <ArrowLeft size={16} />
          Back to Jobs
        </Link>
      </header>

      <main className="saved-container">

        {/* Page Heading */}
        <div className="saved-heading">
          <div className="saved-heading-icon">
            <Bookmark size={25} />
          </div>

          <div>
            <h1>Saved Jobs</h1>
            <p>
              Keep track of the opportunities you are interested in.
            </p>
          </div>
        </div>

        {/* Saved Jobs Count */}
        <div className="saved-count">
          <Briefcase size={18} />
          <span>
            {bookmarkedJobs.length} Saved{" "}
            {bookmarkedJobs.length === 1 ? "Job" : "Jobs"}
          </span>
        </div>

        {/* Job Cards */}
        {bookmarkedJobs.length > 0 ? (

          <div className="jobs-grid saved-jobs-grid">
            {bookmarkedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={true}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>

        ) : (

          /* Empty State */
          <div className="saved-empty-state">
            <div className="empty-bookmark-icon">
              <Bookmark size={38} />
            </div>

            <h2>No Saved Jobs Yet</h2>

            <p>
              You haven't bookmarked any jobs yet.
              Explore opportunities and save the ones you like.
            </p>

            <Link to="/" className="explore-jobs-btn">
              Explore Jobs
            </Link>
          </div>

        )}

      </main>
    </div>
  );
}

export default SavedJobs;

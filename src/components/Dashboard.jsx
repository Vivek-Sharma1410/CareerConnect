import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  XCircle,
  Bookmark,
  ArrowUpRight,
  UserRound,
} from "lucide-react";
import "./Dashboard.css";

function Dashboard({ session }) {
  const [applications, setApplications] = useState([]);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem("careerConnectApplications") || "[]",
      );

      const userApplications = Array.isArray(stored)
        ? stored.filter(
            (app) => app.email?.toLowerCase() === session?.email?.toLowerCase(),
          )
        : [];

      setApplications(userApplications);

      const saved = JSON.parse(
        localStorage.getItem("careerConnectSavedJobs") || "[]",
      );

      setSavedCount(Array.isArray(saved) ? saved.length : 0);
    } catch (error) {
      console.error("Dashboard data error:", error);
    }
  }, [session]);

  const pending = applications.filter((app) => app.status === "Pending").length;

  const reviewed = applications.filter(
    (app) => app.status === "Reviewed",
  ).length;

  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted",
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected",
  ).length;

  const recentApplications = [...applications]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.submittedAt) -
        new Date(a.createdAt || a.submittedAt),
    )
    .slice(0, 4);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <span className="dashboard-label">JOB SEEKER WORKSPACE</span>
        <h1>Welcome back, {session?.fullName || "Candidate"}!</h1>
        <p>Track your job applications and manage your career journey.</p>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <BriefcaseBusiness />
          <span>Total Applications</span>
          <h2>{applications.length}</h2>
        </div>

        <div className="dashboard-stat">
          <Clock3 />
          <span>Pending</span>
          <h2>{pending}</h2>
        </div>

        <div className="dashboard-stat">
          <CheckCircle2 />
          <span>Shortlisted</span>
          <h2>{shortlisted}</h2>
        </div>

        <div className="dashboard-stat">
          <XCircle />
          <span>Rejected</span>
          <h2>{rejected}</h2>
        </div>
      </div>

      <div className="dashboard-content">
        <section className="dashboard-main">
          <div className="dashboard-section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Your latest job application activity</p>
            </div>
            <Link to="/applications">
              View All <ArrowUpRight size={16} />
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <div className="dashboard-empty">
              <BriefcaseBusiness size={30} />
              <h3>No applications yet</h3>
              <p>Explore available jobs and submit your first application.</p>
              <Link to="/">Explore Jobs</Link>
            </div>
          ) : (
            <div className="dashboard-application-list">
              {recentApplications.map((app) => (
                <div className="dashboard-application" key={app.applicationId}>
                  <div className="dashboard-company-icon">
                    {app.company?.charAt(0) || "C"}
                  </div>

                  <div className="dashboard-application-info">
                    <h3>{app.jobTitle}</h3>
                    <p>
                      {app.company} · {app.location}
                    </p>
                    <small>{app.submittedAt}</small>
                  </div>

                  <span
                    className={`dashboard-status ${(app.status || "Pending").toLowerCase()}`}
                  >
                    {app.status || "Pending"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="dashboard-sidebar">
          <div className="dashboard-profile-card">
            <div className="dashboard-profile-icon">
              <UserRound size={25} />
            </div>
            <h3>{session?.fullName}</h3>
            <p>{session?.email}</p>
            <span>Job Seeker</span>
          </div>

          <Link to="/saved" className="dashboard-quick-link">
            <Bookmark size={20} />
            <div>
              <strong>Saved Jobs</strong>
              <small>{savedCount} saved jobs</small>
            </div>
            <ArrowUpRight size={17} />
          </Link>

          <Link to="/" className="dashboard-quick-link">
            <BriefcaseBusiness size={20} />
            <div>
              <strong>Explore Jobs</strong>
              <small>Find your next opportunity</small>
            </div>
            <ArrowUpRight size={17} />
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;

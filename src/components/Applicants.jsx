
import React, { useEffect, useState } from "react";
import "./Applicants.css";

function Applicants({ session }) {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Load applications belonging to this recruiter's company
  const loadApplications = () => {
    try {
      const stored = JSON.parse(
        localStorage.getItem("careerConnectApplications") || "[]"
      );

      const company = session?.companyName?.trim().toLowerCase();

      const recruiterApplications = Array.isArray(stored)
        ? stored.filter(
            (app) =>
              company &&
              app.company?.trim().toLowerCase() === company
          )
        : [];

      setApplications(recruiterApplications);
    } catch (error) {
      console.error("Error loading applications:", error);
      setApplications([]);
    }
  };

  useEffect(() => {
    loadApplications();
  }, [session?.companyName]);

  // Update application status
  const updateStatus = (applicationId, newStatus) => {
    try {
      const allApplications = JSON.parse(
        localStorage.getItem("careerConnectApplications") || "[]"
      );

      const updatedApplications = allApplications.map((app) => {
        if (app.applicationId !== applicationId) return app;

        return {
          ...app,
          status: newStatus,
          timeline: [
            ...(app.timeline || []),
            {
              status: newStatus,
              date: new Date().toLocaleString("en-IN"),
              note: `Application status updated to ${newStatus}.`,
            },
          ],
        };
      });

      localStorage.setItem(
        "careerConnectApplications",
        JSON.stringify(updatedApplications)
      );

      loadApplications();
    } catch (error) {
      console.error("Unable to update application:", error);
      alert("Unable to update application status.");
    }
  };

  const filteredApplications = applications.filter((app) => {
    const query = search.toLowerCase();

    const matchesSearch =
      app.candidateName?.toLowerCase().includes(query) ||
      app.jobTitle?.toLowerCase().includes(query) ||
      app.email?.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pending = applications.filter(
    (app) => app.status === "Pending"
  ).length;

  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <div className="applicants-page">
      <div className="applicants-header">
        <span className="applicants-label">RECRUITER WORKSPACE</span>
        <h1>Manage Applicants</h1>
        <p>
          Review candidates and manage applications for{" "}
          <strong>{session?.companyName || "your company"}</strong>.
        </p>
      </div>

      <div className="applicant-stats">
        <div className="applicant-stat">
          <span>Total Applications</span>
          <h2>{applications.length}</h2>
        </div>

        <div className="applicant-stat">
          <span>Pending</span>
          <h2>{pending}</h2>
        </div>

        <div className="applicant-stat">
          <span>Shortlisted</span>
          <h2>{shortlisted}</h2>
        </div>

        <div className="applicant-stat">
          <span>Rejected</span>
          <h2>{rejected}</h2>
        </div>
      </div>

      <div className="applicants-toolbar">
        <div>
          <h2>Candidate Applications</h2>
          <p>{filteredApplications.length} applications found</p>
        </div>

        <div className="applicants-controls">
          <input
            type="search"
            placeholder="Search candidate or job..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="applicants-list">
        {filteredApplications.length === 0 ? (
          <div className="applicants-empty">
            <h3>No applications found</h3>
            <p>
              Applications submitted for your company's jobs will
              appear here.
            </p>
          </div>
        ) : (
          filteredApplications.map((app) => (
            <div
              className="applicant-card"
              key={app.applicationId}
            >
              <div className="applicant-card-header">
                <div className="candidate-avatar">
                  {app.candidateName?.charAt(0).toUpperCase() || "C"}
                </div>

                <div className="candidate-main">
                  <h3>{app.candidateName}</h3>
                  <p>{app.jobTitle}</p>
                </div>

                <span
                  className={`applicant-status ${app.status?.toLowerCase()}`}
                >
                  {app.status}
                </span>
              </div>

              <div className="applicant-details">
                <div>
                  <span>Email</span>
                  <strong>{app.email}</strong>
                </div>

                <div>
                  <span>Phone</span>
                  <strong>{app.phone}</strong>
                </div>

                <div>
                  <span>Qualification</span>
                  <strong>{app.qualification}</strong>
                </div>

                <div>
                  <span>Experience</span>
                  <strong>{app.experience}</strong>
                </div>

                <div>
                  <span>College</span>
                  <strong>{app.college}</strong>
                </div>

                <div>
                  <span>CGPA</span>
                  <strong>{app.cgpa || "Not provided"}</strong>
                </div>

                <div>
                  <span>Graduation Year</span>
                  <strong>{app.graduationYear}</strong>
                </div>

                <div>
                  <span>Applied On</span>
                  <strong>{app.submittedAt}</strong>
                </div>
              </div>

              <div className="applicant-skills">
                <span>Skills</span>
                <p>{app.skills || "Not provided"}</p>
              </div>

              <div className="applicant-footer">
                <div className="resume-info">
                  <strong>Resume:</strong> {app.resumeName || "Not available"}
                </div>

                <label>
                  Update Status
                  <select
                    value={app.status || "Pending"}
                    onChange={(e) =>
                      updateStatus(app.applicationId, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </label>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Applicants;

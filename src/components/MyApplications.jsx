import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./MyApplications.css";

function MyApplications() {
  const [applications, setApplications] = useState(() => {
    try {
      const storedApplications = localStorage.getItem(
        "careerConnectApplications"
      );

      return storedApplications
        ? JSON.parse(storedApplications)
        : [];
    } catch (error) {
      console.error("Error loading applications:", error);
      return [];
    }
  });

 
const updateApplicationStatus = (applicationId, newStatus) => {
  const updatedApplications = applications.map((application) => {
    if (application.applicationId === applicationId) {
      const updateDate = new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

      return {
        ...application,
        status: newStatus,
        timeline: [
          ...(application.timeline || []),
          {
            status: newStatus,
            date: updateDate,
            note: `Application status updated to ${newStatus}.`,
          },
        ],
      };
    }

    return application;
  });

  setApplications(updatedApplications);

  localStorage.setItem(
    "careerConnectApplications",
    JSON.stringify(updatedApplications)
  );
};

const getStatusClass = (status) => {
  switch (status) {
    case "Pending":
      return "status-pending";
    case "Reviewed":
      return "status-reviewed";
    case "Shortlisted":
      return "status-shortlisted";
    case "Rejected":
      return "status-rejected";
    default:
      return "status-pending";
  }
};


  return (
    <div className="my-applications-page">
      <div className="applications-header">
        <div>
          <h1>My Applications</h1>
          <p>Track and manage your job applications in one place.</p>
        </div>

        <div className="applications-count">
          <span>{applications.length}</span>
          <p>Total Applications</p>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="applications-empty">
          <h2>No Applications Yet</h2>
          <p>
            You haven't applied for any jobs yet.
            Explore available opportunities and apply for your dream job.
          </p>
          <Link to="/" className="browse-jobs-btn">
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((application) => (
            <div
              className="application-card"
              key={application.applicationId}
            >
              <div className="application-card-top">
                <div>
                  <h2>{application.jobTitle}</h2>
                  <p className="application-company">
                    {application.company}
                  </p>
                </div>

                <div className="application-status-section">
  <span
    className={`application-status ${getStatusClass(
      application.status
    )}`}
  >
    {application.status}
  </span>

  <select
    className="status-update-select"
    value={application.status}
    onChange={(e) =>
      updateApplicationStatus(
        application.applicationId,
        e.target.value
      )
    }
  >
    <option value="Pending">Pending</option>
    <option value="Reviewed">Reviewed</option>
    <option value="Shortlisted">Shortlisted</option>
    <option value="Rejected">Rejected</option>
  </select>
</div>
              </div>

              <div className="application-info">
                <p>
                  <strong>Application ID:</strong>{" "}
                  {application.applicationId}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {application.location}
                </p>

                <p>
                  <strong>Salary:</strong>{" "}
                  {application.salary}
                </p>

                <p>
                  <strong>Applied On:</strong>{" "}
                  {application.submittedAt}
                </p>
              </div>

              <details className="application-timeline">
                <summary>View Application Timeline</summary>

                <div className="timeline-content">
                  {application.timeline?.map((item, index) => (
                    <div className="timeline-item" key={index}>
                      <span className="timeline-dot"></span>

                      <div>
                        <h4>{item.status}</h4>
                        <p>{item.note}</p>
                        <small>{item.date}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyApplications;
 
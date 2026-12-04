import { useState } from "react";
import {
  BriefcaseBusiness,
  MapPin,
  Pencil,
  Trash2,
  X,
  Check,
  Users,
  IndianRupee,
  Clock3,
  Search,
} from "lucide-react";
import "./ManageJobs.css";

function ManageJobs({ jobs = [], session, onUpdateJob, onDeleteJob }) {
  const [search, setSearch] = useState("");
  const [editingJob, setEditingJob] = useState(null);
  const [editData, setEditData] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Only show jobs posted by the currently logged-in recruiter
  const myJobs = jobs.filter((job) => job.recruiterId === session?.id);

  const filteredJobs = myJobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const activeJobs = myJobs.filter((job) => job.status !== "Closed").length;

  const totalOpenings = myJobs.reduce(
    (total, job) => total + Number(job.openings || 0),
    0,
  );

  const handleEditClick = (job) => {
    setEditingJob(job.id);
    setEditData({
      title: job.title,
      location: job.location,
      salary: job.salary,
      experience: job.experience,
      openings: job.openings,
      description: job.description,
      status: job.status || "Active",
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (
      !editData.title.trim() ||
      !editData.location.trim() ||
      !editData.salary.trim() ||
      !editData.experience.trim() ||
      Number(editData.openings) < 1 ||
      !editData.description.trim()
    ) {
      alert("Please fill all required fields correctly.");
      return;
    }

    onUpdateJob(editingJob, {
      ...editData,
      openings: Number(editData.openings),
    });

    setEditingJob(null);
  };

  const handleStatusChange = (job) => {
    onUpdateJob(job.id, {
      status: job.status === "Closed" ? "Active" : "Closed",
    });
  };

  const handleDelete = () => {
    onDeleteJob(confirmDelete);
    setConfirmDelete(null);
  };

  return (
    <div className="manage-jobs-page">
      <div className="manage-jobs-heading">
        <span>RECRUITER WORKSPACE</span>
        <h1>Manage Jobs</h1>
        <p>Track, update and manage your published opportunities.</p>
      </div>

      <div className="manage-jobs-stats">
        <div className="manage-stat-card">
          <BriefcaseBusiness />
          <div>
            <strong>{myJobs.length}</strong>
            <span>Total Jobs</span>
          </div>
        </div>

        <div className="manage-stat-card">
          <Check />
          <div>
            <strong>{activeJobs}</strong>
            <span>Active Jobs</span>
          </div>
        </div>

        <div className="manage-stat-card">
          <Users />
          <div>
            <strong>{totalOpenings}</strong>
            <span>Total Openings</span>
          </div>
        </div>
      </div>

      <div className="manage-jobs-toolbar">
        <div>
          <h2>Your Published Jobs</h2>
          <p>{filteredJobs.length} jobs found</p>
        </div>

        <div className="manage-jobs-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search your jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="manage-jobs-empty">
          <BriefcaseBusiness size={42} />
          <h3>No jobs found</h3>
          <p>
            {myJobs.length === 0
              ? "You haven't published any jobs yet."
              : "Try searching with another keyword."}
          </p>
        </div>
      ) : (
        <div className="manage-jobs-list">
          {filteredJobs.map((job) => (
            <div className="manage-job-card" key={job.id}>
              {editingJob === job.id ? (
                <form className="manage-job-edit-form" onSubmit={handleUpdate}>
                  <div className="manage-edit-heading">
                    <h3>Edit Job Details</h3>
                    <button
                      type="button"
                      onClick={() => setEditingJob(null)}
                      className="manage-icon-button"
                    >
                      <X size={19} />
                    </button>
                  </div>

                  <div className="manage-edit-grid">
                    <label>
                      Job Title
                      <input
                        name="title"
                        value={editData.title}
                        onChange={handleEditChange}
                        required
                      />
                    </label>

                    <label>
                      Location
                      <input
                        name="location"
                        value={editData.location}
                        onChange={handleEditChange}
                        required
                      />
                    </label>

                    <label>
                      Salary Range
                      <input
                        name="salary"
                        value={editData.salary}
                        onChange={handleEditChange}
                        required
                      />
                    </label>

                    <label>
                      Experience
                      <input
                        name="experience"
                        value={editData.experience}
                        onChange={handleEditChange}
                        required
                      />
                    </label>

                    <label>
                      Number of Openings
                      <input
                        type="number"
                        min="1"
                        name="openings"
                        value={editData.openings}
                        onChange={handleEditChange}
                        required
                      />
                    </label>

                    <label>
                      Job Status
                      <select
                        name="status"
                        value={editData.status}
                        onChange={handleEditChange}
                      >
                        <option value="Active">Active</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </label>
                  </div>

                  <label className="manage-edit-description">
                    Job Description
                    <textarea
                      name="description"
                      rows="4"
                      value={editData.description}
                      onChange={handleEditChange}
                      required
                    />
                  </label>

                  <div className="manage-edit-actions">
                    <button type="submit" className="manage-save-button">
                      <Check size={17} /> Save Changes
                    </button>

                    <button
                      type="button"
                      className="manage-cancel-button"
                      onClick={() => setEditingJob(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="manage-job-top">
                    <div className="manage-company-icon">
                      {(job.company || "C").charAt(0).toUpperCase()}
                    </div>

                    <div className="manage-job-title">
                      <h3>{job.title}</h3>
                      <p>{job.company}</p>
                    </div>

                    <span
                      className={`manage-status ${
                        job.status === "Closed" ? "closed" : "active"
                      }`}
                    >
                      {job.status || "Active"}
                    </span>
                  </div>

                  <div className="manage-job-details">
                    <span>
                      <MapPin size={15} /> {job.location}
                    </span>
                    <span>
                      <IndianRupee size={15} /> {job.salary}
                    </span>
                    <span>
                      <Clock3 size={15} /> {job.experience}
                    </span>
                    <span>
                      <Users size={15} /> {job.openings} openings
                    </span>
                  </div>

                  <div className="manage-job-actions">
                    <button
                      className="manage-edit-button"
                      onClick={() => handleEditClick(job)}
                    >
                      <Pencil size={16} /> Edit
                    </button>

                    <button
                      className="manage-status-button"
                      onClick={() => handleStatusChange(job)}
                    >
                      {job.status === "Closed" ? "Reopen Job" : "Close Job"}
                    </button>

                    <button
                      className="manage-delete-button"
                      onClick={() => setConfirmDelete(job.id)}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {confirmDelete !== null && (
        <div className="manage-confirm-overlay">
          <div className="manage-confirm-box">
            <div className="manage-confirm-icon">
              <Trash2 size={25} />
            </div>
            <h3>Delete this job?</h3>
            <p>
              This action cannot be undone. The job will be removed from your
              published listings.
            </p>

            <div className="manage-confirm-actions">
              <button
                className="manage-cancel-button"
                onClick={() => setConfirmDelete(null)}
              >
                Cancel
              </button>
              <button className="manage-confirm-delete" onClick={handleDelete}>
                Delete Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageJobs;

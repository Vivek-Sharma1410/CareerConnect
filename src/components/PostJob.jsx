import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  Building2,
  IndianRupee,
  Clock3,
  Users,
  FileText,
  CheckCircle2,
} from "lucide-react";
import "./PostJob.css";

function PostJob({ session, onJobPosted }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: session?.companyName || "",
    location: "",
    type: "Full-time",
    category: "Development",
    salary: "",
    experience: "",
    openings: "1",
    description: "",
    responsibilities: "",
    qualifications: "",
    skills: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Job title is required.";
    if (!formData.company.trim())
      newErrors.company = "Company name is required.";
    if (!formData.location.trim()) newErrors.location = "Location is required.";
    if (!formData.salary.trim()) newErrors.salary = "Salary range is required.";
    if (!formData.experience.trim())
      newErrors.experience = "Experience is required.";
    if (!formData.openings || Number(formData.openings) < 1) {
      newErrors.openings = "Enter at least one opening.";
    }
    if (!formData.description.trim())
      newErrors.description = "Job description is required.";
    if (!formData.responsibilities.trim())
      newErrors.responsibilities = "Responsibilities are required.";
    if (!formData.qualifications.trim())
      newErrors.qualifications = "Qualifications are required.";
    if (!formData.skills.trim())
      newErrors.skills = "Add at least one required skill.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newJob = {
      id: Date.now(),
      title: formData.title.trim(),
      company: formData.company.trim(),
      initial: formData.company.trim().charAt(0).toUpperCase(),
      color: "#6C4CE3",
      location: formData.location.trim(),
      type: formData.type,
      category: formData.category,
      salary: formData.salary.trim(),
      experience: formData.experience.trim(),
      openings: Number(formData.openings),
      posted: "Just now",
      postedDays: 0,
      description: formData.description.trim(),
      responsibilities: formData.responsibilities
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      qualifications: formData.qualifications
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      skills: formData.skills
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      companyOverview: `${formData.company.trim()} is looking for talented professionals to join its team.`,
      recruiterId: session?.id,
      createdAt: new Date().toISOString(),
    };

    try {
      const storedJobs = JSON.parse(
        localStorage.getItem("careerConnectPostedJobs") || "[]",
      );

      if (!Array.isArray(storedJobs)) {
        throw new Error("Invalid job data.");
      }

      localStorage.setItem(
        "careerConnectPostedJobs",
        JSON.stringify([...storedJobs, newJob]),
      );

      if (onJobPosted) {
        onJobPosted(newJob);
      }

      setSuccess(true);
    } catch (error) {
      console.error("Job posting error:", error);
      setErrors({
        form: "Unable to publish the job. Please try again.",
      });
    }
  };

  if (success) {
    return (
      <div className="post-job-success">
        <div className="post-job-success-icon">
          <CheckCircle2 size={48} />
        </div>
        <h2>Job Published Successfully!</h2>
        <p>Your vacancy is now available in CareerConnect job listings.</p>
        <button onClick={() => navigate("/")}>View Job Listings</button>
      </div>
    );
  }

  return (
    <div className="post-job-page">
      <div className="post-job-heading">
        <span>RECRUITER WORKSPACE</span>
        <h1>Post a New Job</h1>
        <p>Find the right talent for your organization.</p>
      </div>

      <form className="post-job-form" onSubmit={handleSubmit}>
        {errors.form && <div className="post-job-error">{errors.form}</div>}

        <div className="post-job-section-title">
          <BriefcaseBusiness size={20} />
          <h2>Job Information</h2>
        </div>

        <div className="post-job-grid">
          <div className="post-job-field">
            <label>Job Title *</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
            />
            {errors.title && <small>{errors.title}</small>}
          </div>

          <div className="post-job-field">
            <label>Company Name *</label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Enter company name"
            />
            {errors.company && <small>{errors.company}</small>}
          </div>

          <div className="post-job-field">
            <label>Job Location *</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Noida, India or Remote"
            />
            {errors.location && <small>{errors.location}</small>}
          </div>

          <div className="post-job-field">
            <label>Employment Type *</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Internship</option>
              <option>Contract</option>
              <option>Remote</option>
            </select>
          </div>

          <div className="post-job-field">
            <label>Job Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option>Development</option>
              <option>Design</option>
              <option>Management</option>
              <option>Marketing</option>
              <option>Data Science</option>
              <option>Human Resources</option>
              <option>Finance</option>
            </select>
          </div>

          <div className="post-job-field">
            <label>Salary Range *</label>
            <input
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="e.g. ₹6–10 LPA"
            />
            {errors.salary && <small>{errors.salary}</small>}
          </div>

          <div className="post-job-field">
            <label>Experience Required *</label>
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="e.g. 1–3 Years"
            />
            {errors.experience && <small>{errors.experience}</small>}
          </div>

          <div className="post-job-field">
            <label>Number of Openings *</label>
            <input
              type="number"
              min="1"
              name="openings"
              value={formData.openings}
              onChange={handleChange}
              placeholder="e.g. 5"
            />
            {errors.openings && <small>{errors.openings}</small>}
          </div>
        </div>

        <div className="post-job-divider" />

        <div className="post-job-section-title">
          <FileText size={20} />
          <h2>Job Description</h2>
        </div>

        <div className="post-job-field">
          <label>About the Role *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the role and what the candidate will work on..."
            rows="5"
          />
          {errors.description && <small>{errors.description}</small>}
        </div>

        <div className="post-job-field">
          <label>Key Responsibilities *</label>
          <textarea
            name="responsibilities"
            value={formData.responsibilities}
            onChange={handleChange}
            placeholder={
              "Enter one responsibility per line\nDevelop user interfaces\nCollaborate with the team"
            }
            rows="4"
          />
          {errors.responsibilities && <small>{errors.responsibilities}</small>}
        </div>

        <div className="post-job-field">
          <label>Qualifications *</label>
          <textarea
            name="qualifications"
            value={formData.qualifications}
            onChange={handleChange}
            placeholder={
              "Enter one qualification per line\nBachelor's degree in relevant field\nGood problem-solving skills"
            }
            rows="4"
          />
          {errors.qualifications && <small>{errors.qualifications}</small>}
        </div>

        <div className="post-job-field">
          <label>Required Skills *</label>
          <input
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="React, JavaScript, HTML, CSS"
          />
          <span className="post-job-hint">Separate skills with commas.</span>
          {errors.skills && <small>{errors.skills}</small>}
        </div>

        <button className="post-job-submit" type="submit">
          Publish Job <BriefcaseBusiness size={18} />
        </button>
      </form>
    </div>
  );
}

export default PostJob;

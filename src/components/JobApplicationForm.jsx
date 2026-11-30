import "./JobApplicationForm.css";
import React, { useState } from "react";

function JobApplicationForm({ job }) {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    qualification: "",
    college: "",
    graduationYear: "",
    cgpa: "",
    experience: "",
    skills: "",
    portfolio: "",
  });

  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [applicationId, setApplicationId] = useState("");
  const [submittedAt, setSubmittedAt] = useState("");
  const [declaration, setDeclaration] = useState(false);

  // Handle input changes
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

  // Handle resume selection
  
const handleResumeChange = (e) => { 
  const file = e.target.files[0];

  if (!file) {
    setResume(null);
    return;
  }

  if (file.type !== "application/pdf") {
    setErrors((prev) => ({
      ...prev,
      resume: "Only PDF files are allowed.",
    }));

    setResume(null);
    e.target.value = "";
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    setErrors((prev) => ({
      ...prev,
      resume: "Resume size must be less than 2 MB.",
    }));

    setResume(null);
    e.target.value = "";
    return;
  }

  setResume(file);

  setErrors((prev) => ({
    ...prev,
    resume: "",
  }));
};


const validateForm = () => {
  const newErrors = {};

  // Personal Information
  if (formData.fullName.trim().length < 3) {
    newErrors.fullName = "Name must contain at least 3 characters.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(formData.email)) {
    newErrors.email = "Please enter a valid email address.";
  }

  if (!/^[0-9]{10}$/.test(formData.phone)) {
    newErrors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!formData.location.trim()) {
    newErrors.location = "Location is required.";
  }

  // Educational Information
  if (!formData.qualification.trim()) {
    newErrors.qualification = "Qualification is required.";
  }

  if (!formData.college.trim()) {
    newErrors.college = "College name is required.";
  }

  const currentYear = new Date().getFullYear();
  const graduationYear = Number(formData.graduationYear);

  if (
    !formData.graduationYear ||
    !Number.isInteger(graduationYear) ||
    graduationYear < 1950 ||
    graduationYear > currentYear
  ) {
    newErrors.graduationYear = "Enter a valid graduation year.";
  }

  const cgpa = Number(formData.cgpa);

  if (
    formData.cgpa === "" ||
    !Number.isFinite(cgpa) ||
    cgpa < 0 ||
    cgpa > 10
  ) {
    newErrors.cgpa = "CGPA must be between 0 and 10.";
  }

  // Professional Information
  if (!formData.experience) {
    newErrors.experience = "Please select experience level.";
  }

  if (!formData.skills.trim()) {
    newErrors.skills = "Please enter your technical skills.";
  }

  if (
    formData.portfolio.trim() &&
    !/^https?:\/\/.+\..+/.test(formData.portfolio.trim())
  ) {
    newErrors.portfolio = "Enter a valid URL starting with http:// or https://.";
  }

  // Resume
  if (!resume) {
    newErrors.resume = "Please upload your resume in PDF format.";
  }
  if (!declaration) {
  newErrors.declaration =
    "Please accept the declaration before submitting.";
}

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


  // Handle form submission
  
const handleSubmit = (e) => {
  e.preventDefault();

  setSuccess(false);

  const isValid = validateForm();

  if (!isValid) {
    return;
  }

  // Generate application reference ID
  const newApplicationId =
    "CC-" + Date.now().toString(36).toUpperCase();

  // Capture submission date and time
  const submissionDate = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  setApplicationId(newApplicationId);
  setSubmittedAt(submissionDate);
  // Get previously submitted applications
let existingApplications = [];

try {
  const savedApplications = localStorage.getItem(
    "careerConnectApplications"
  );

  existingApplications = savedApplications
    ? JSON.parse(savedApplications)
    : [];

  if (!Array.isArray(existingApplications)) {
    existingApplications = [];
  }
} catch (error) {
  console.error("Error reading applications:", error);
}

// Create a new application record
const newApplication = {
  applicationId: newApplicationId,
  jobId: job.id,
  jobTitle: job.title,
  company: job.company,
  location: job.location,
  salary: job.salary,

  candidateName: formData.fullName,
  email: formData.email,
  phone: formData.phone,
  qualification: formData.qualification,
  college: formData.college,
  graduationYear: formData.graduationYear,
  cgpa: formData.cgpa,
  experience: formData.experience,
  skills: formData.skills,
  portfolio: formData.portfolio,

  resumeName: resume.name,
  submittedAt: submissionDate,

  // Initial application status
  status: "Pending",

  // Application status history
  timeline: [
    {
      status: "Pending",
      date: submissionDate,
      note: "Application submitted successfully."
    }
  ]
};

// Save the application in localStorage
try {
  const updatedApplications = [
    ...existingApplications,
    newApplication
  ];

  localStorage.setItem(
    "careerConnectApplications",
    JSON.stringify(updatedApplications)
  );

  console.log("Application saved successfully!");
} catch (error) {
  console.error("Error saving application:", error);
  alert("Unable to save your application. Please try again.");
  return;
}

  console.log("Application ID:", newApplicationId);
  console.log("Submission Date:", submissionDate);
  console.log("Application Data:", formData);
  console.log("Uploaded Resume:", resume);

  setSuccess(true);
};


  return (
    <div className="application-page">

      <h1>Job Application Form</h1>

      <p>Complete your details to apply for this position.</p>

      <div className="selected-job">
        <h3>{job?.title || "Selected Job"}</h3>
        <p>{job?.company || "Company Name"}</p>
      </div>

      {!success && (
      <form onSubmit={handleSubmit}>

        <h2>Personal Information</h2>

        <div className="form-group">
  <input
    type="text"
    name="fullName"
    placeholder="Full Name"
    value={formData.fullName}
    onChange={handleChange}
  />

  {errors.fullName && (
    <span className="error-message">
      {errors.fullName}
    </span>
  )}
</div>

        <div className="form-group">
  <input
    type="email"
    name="email"
    placeholder="Email Address"
    value={formData.email}
    onChange={handleChange}
  />

  {errors.email && (
    <span className="error-message">
      {errors.email}
    </span>
  )}
</div>

        <div className="form-group">
  <input
    type="tel"
    name="phone"
    placeholder="Mobile Number"
    value={formData.phone}
    onChange={handleChange}
  />

  {errors.phone && (
    <span className="error-message">
      {errors.phone}
    </span>
  )}
</div>

        <div className="form-group">
  <input
    type="text"
    name="location"
    placeholder="Current Location"
    value={formData.location}
    onChange={handleChange}
  />

  {errors.location && (
    <span className="error-message">
      {errors.location}
    </span>
  )}
</div>

        <h2>Educational Information</h2>

        
<div className="form-group">
  <input
    type="text"
    name="qualification"
    placeholder="Highest Qualification"
    value={formData.qualification}
    onChange={handleChange}
  />
  {errors.qualification && (
    <span className="error-message">{errors.qualification}</span>
  )}
</div>

<div className="form-group">
  <input
    type="text"
    name="college"
    placeholder="College / University"
    value={formData.college}
    onChange={handleChange}
  />
  {errors.college && (
    <span className="error-message">{errors.college}</span>
  )}
</div>

<div className="form-group">
  <input
    type="number"
    name="graduationYear"
    placeholder="Graduation Year"
    value={formData.graduationYear}
    onChange={handleChange}
  />
  {errors.graduationYear && (
    <span className="error-message">{errors.graduationYear}</span>
  )}
</div>

<div className="form-group">
  <input
    type="number"
    name="cgpa"
    placeholder="CGPA (out of 10)"
    value={formData.cgpa}
    onChange={handleChange}
  />
  {errors.cgpa && (
    <span className="error-message">{errors.cgpa}</span>
  )}
</div>

        <h2>Professional Information</h2>

        
<div className="form-group">
  <select
    name="experience"
    value={formData.experience}
    onChange={handleChange}
  >
    <option value="">Select Experience Level</option>
    <option value="Fresher">Fresher</option>
    <option value="0-2 Years">0-2 Years</option>
    <option value="2-5 Years">2-5 Years</option>
    <option value="5+ Years">5+ Years</option>
  </select>

  {errors.experience && (
    <span className="error-message">{errors.experience}</span>
  )}
</div>


<div className="form-group">
  <input
    type="url"
    name="portfolio"
    placeholder="Portfolio / LinkedIn / GitHub URL (Optional)"
    value={formData.portfolio}
    onChange={handleChange}
  />

  {errors.portfolio && (
    <span className="error-message">{errors.portfolio}</span>
  )}
</div>


        <div className="form-group">
  <textarea
    name="skills"
    placeholder="Enter your technical skills"
    value={formData.skills}
    onChange={handleChange}
  />

  {errors.skills && (
    <span className="error-message">{errors.skills}</span>
  )}
</div>

        <h2>Upload Resume</h2>

        <div className="form-group">
  <input
    type="file"
    accept=".pdf,application/pdf"
    onChange={handleResumeChange}
  />

  {resume && (
    <span className="resume-success">
      Selected: {resume.name}
    </span>
  )}

  {errors.resume && (
    <span className="error-message">{errors.resume}</span>
  )}
</div>

        <div className="declaration-section">

  <label className="declaration-label">
    <input
      type="checkbox"
      checked={declaration}
      onChange={(e) => {
        setDeclaration(e.target.checked);

        setErrors((prev) => ({
          ...prev,
          declaration: "",
        }));
      }}
    />

    <span>
      I hereby declare that all the information provided
      by me is true and accurate to the best of my knowledge.
    </span>
  </label>

  {errors.declaration && (
    <span className="error-message">
      {errors.declaration}
    </span>
  )}

</div>

<button type="submit">
  Submit Application
</button>

      </form>
      )}

    
{success && (
  <div className="success-card">

    <div className="success-icon">
      ✓
    </div>

    <h2>Application Submitted Successfully!</h2>

    <p>
      Your application for <strong>{job?.title}</strong> at{" "}
      <strong>{job?.company}</strong> has been submitted.
    </p>

    <p className="success-note">
      Thank you for choosing CareerConnect.
      We wish you the best for your career!
    </p>

    <div className="application-summary">

      <h3>
        <span>📋</span> Application Summary
      </h3>
      <div className="summary-row application-id-row">
  <span>Application ID</span>
  <strong>{applicationId}</strong>
</div>

<div className="summary-row">
  <span>Submitted On</span>
  <strong>{submittedAt}</strong>
</div>

      <div className="summary-row">
        <span>Candidate Name</span>
        <strong>{formData.fullName}</strong>
      </div>

      <div className="summary-row">
        <span>Email Address</span>
        <strong>{formData.email}</strong>
      </div>

      <div className="summary-row">
        <span>Mobile Number</span>
        <strong>{formData.phone}</strong>
      </div>

      <div className="summary-row">
        <span>Position</span>
        <strong>{job?.title}</strong>
      </div>

      <div className="summary-row">
        <span>Company</span>
        <strong>{job?.company}</strong>
      </div>

      <div className="summary-row">
        <span>Qualification</span>
        <strong>{formData.qualification}</strong>
      </div>

      <div className="summary-row">
        <span>Experience</span>
        <strong>{formData.experience}</strong>
      </div>

      <div className="summary-row">
        <span>Graduation Year</span>
        <strong>{formData.graduationYear}</strong>
      </div>

      <div className="summary-row">
        <span>Resume</span>
        <strong>{resume?.name}</strong>
      </div>

    </div>

    <a href="/" className="back-home-btn">
      Back to Home
    </a>

  </div>
)}


    </div>
  );
}

export default JobApplicationForm;

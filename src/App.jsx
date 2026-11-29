import { useState } from "react";
import {
  Search,
  MapPin,
  Upload,
  Bookmark,
  Briefcase,
  ArrowUpRight,
  Menu,
  X
} from "lucide-react";

import JobApplicationForm from "./components/JobApplicationForm";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import "./App.css";

// ================= JOB DATA =================

const jobs = [
  {
    id: 1,
    company: "Google",
    initial: "G",
    color: "#4285F4",
    title: "Project Manager",
    location: "Gurugram, India",
    type: "Full-time",
    category: "Management",
    salary: "₹12–18 LPA"
  },
  {
    id: 2,
    company: "Microsoft",
    initial: "M",
    color: "#00A4EF",
    title: "Senior Manager",
    location: "Bangalore, India",
    type: "Full-time",
    category: "Management",
    salary: "₹18–25 LPA"
  },
  {
    id: 3,
    company: "Adobe",
    initial: "A",
    color: "#EB1000",
    title: "Product Designer",
    location: "Mumbai, India",
    type: "Full-time",
    category: "Design",
    salary: "₹10–16 LPA"
  },
  {
    id: 4,
    company: "Amazon",
    initial: "a",
    color: "#FF9900",
    title: "Web Engineer",
    location: "Remote",
    type: "Remote",
    category: "Development",
    salary: "₹14–20 LPA"
  },
  {
    id: 5,
    company: "Netflix",
    initial: "N",
    color: "#E50914",
    title: "UI Designer",
    location: "Delhi, India",
    type: "Full-time",
    category: "Design",
    salary: "₹8–14 LPA"
  }
];

// ================= CATEGORIES =================

const categories = [
  "UI Designer",
  "UX Designer",
  "Graphics Designer",
  "Product Designer",
  "Marketing",
  "Front-end",
  "3D Illustrator"
];

// ================= APPLICATION PAGE =================

function ApplicationPage() {
  const { jobId } = useParams();

  const selectedJob = jobs.find(
    (job) => job.id === Number(jobId)
  );

  if (!selectedJob) {
    return <h2>Job not found!</h2>;
  }

  return <JobApplicationForm job={selectedJob} />;
}

function HomePage() {
  // ================= STATES =================

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  // ================= SEARCH AND FILTER =================

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.category.toLowerCase().includes(search.toLowerCase());

    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  // ================= BOOKMARK FUNCTION =================

  const toggleSave = (id) => {
    setSavedJobs((previous) =>
      previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="website">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <a href="#home" className="logo">
          Career<span>Connect.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${mobileMenu ? "active" : ""}`}>

          <a href="#home" onClick={() => setMobileMenu(false)}>
            Home
          </a>

          <a href="#categories" onClick={() => setMobileMenu(false)}>
            Category
          </a>

          <a href="#companies" onClick={() => setMobileMenu(false)}>
            Companies
          </a>

          <a href="#jobs" onClick={() => setMobileMenu(false)}>
            Latest Jobs
          </a>

          <a href="#jobs" onClick={() => setMobileMenu(false)}>
            Post a Job
          </a>

          <a href="#login" onClick={() => setMobileMenu(false)}>
            Login / Register
          </a>

        </div>

        <a href="#apply" className="upload-btn">
          <Upload size={15} />
          Upload CV
        </a>

      </nav>


      {/* ================= HERO SECTION ================= */}

      <main id="home">

        <section className="hero">

          {/* LEFT SIDE CONTENT */}

          <div className="hero-content">

            <div className="hero-tag">
              <span className="live-dot"></span>
              YOUR NEXT CAREER STARTS HERE
            </div>

            <h1>
              Find your <span>dream job</span> from the world's leading
              companies.
            </h1>

            <p>
              Discover opportunities that match your passion and skills.
              Explore thousands of jobs from top companies and take
              the next step in your career.
            </p>

            <div className="hero-actions">

              <a href="#jobs" className="primary-btn">
                Explore Jobs
                <ArrowUpRight size={18} />
              </a>

              <a href="#categories" className="secondary-btn">
                Explore Categories
              </a>

            </div>

            {/* CATEGORY BUTTONS */}

            <div className="category-tags" id="categories">

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSearch(category);

                    document.getElementById("jobs")?.scrollIntoView({
                      behavior: "smooth"
                    });
                  }}
                >
                  {category}
                </button>
              ))}

            </div>

          </div>


          {/* ================= REAL IPHONE DUO IMAGE ================= */}

         
{/* ================= PREMIUM HERO VISUAL ================= */}

<div className="hero-visual">

  {/* Background glow */}
  <div className="phone-glow"></div>

  {/* Decorative stars */}
  <span className="hero-star star-left">✦</span>
  <span className="hero-star star-right">✧</span>

  {/* iPhone Duo Image */}
  <img
    src="/images/iphone-duo.png"
    alt="CareerConnect Foldable iPhone Duo"
    className="duo-product-image"
  />

  {/* Active Jobs Card */}
  <div className="hero-floating-card active-jobs-card">
    <div className="mini-card-icon purple-icon">
      <Briefcase size={18} />
    </div>
    <div>
      <h3>25,000+</h3>
      <p>Active Jobs</p>
    </div>
  </div>

  {/* Companies Card */}
  <div className="hero-floating-card companies-card">
    <div className="mini-card-icon blue-icon">
      <Briefcase size={18} />
    </div>
    <div>
      <h3>10,000+</h3>
      <p>Companies</p>
    </div>
  </div>

  {/* Hiring Now Card */}
  <div className="hiring-card">
    <span className="hiring-dot"></span>
    <span>Top companies are hiring</span>
  </div>

  {/* Floating Company Bubbles */}
  <div className="company-bubble bubble-google">G</div>
  <div className="company-bubble bubble-microsoft">M</div>
  <div className="company-bubble bubble-adobe">A</div>

</div>
</section>



        {/* ================= TRENDING JOBS ================= */}

        <section className="trending-section" id="jobs">

          {/* SECTION HEADING */}

          <div className="trending-header">

            <div>

              <span className="section-label">
                CAREER OPPORTUNITIES
              </span>

              <h2>
                Today's Trending Jobs
              </h2>

              <p>
                Explore exciting opportunities from leading companies.
              </p>

            </div>

            <a href="#jobs" className="view-all">
              View all jobs
              <ArrowUpRight size={16} />
            </a>

          </div>


          {/* SEARCH AND LOCATION FILTER */}

          <div className="job-search">

            <div className="search-input">

              <Search size={17} />

              <input
                type="text"
                placeholder="Job title, company or skill"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            <div className="search-input location-input">

              <MapPin size={17} />

              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

            </div>

            <button className="search-btn">
              Search Jobs
            </button>

          </div>


          {/* JOB LISTING CARDS */}

          <div className="jobs-grid">

            {filteredJobs.map((job) => (

              <article className="job-card" key={job.id}>

                <div className="job-card-top">

                  <div
                    className="company-logo"
                    style={{ color: job.color }}
                  >
                    {job.initial}
                  </div>

                  {/* BOOKMARK BUTTON */}

                  <button
                    className={`save-btn ${
                      savedJobs.includes(job.id) ? "saved" : ""
                    }`}
                    onClick={() => toggleSave(job.id)}
                    aria-label={`Save ${job.title} at ${job.company}`}
                    aria-pressed={savedJobs.includes(job.id)}
                  >

                    <Bookmark
                      size={18}
                      fill={
                        savedJobs.includes(job.id)
                          ? "currentColor"
                          : "none"
                      }
                    />

                  </button>

                </div>


                <div className="job-tags">

                  <span>
                    {job.type}
                  </span>

                  <span>
                    {job.category}
                  </span>

                </div>


                <h3>
                  {job.title}
                </h3>

                <p className="company-name">
                  {job.company}
                </p>


                <div className="job-location">

                  <MapPin size={14} />

                  {job.location}

                </div>


                <div className="job-card-bottom">

                  <strong>
                    {job.salary}
                  </strong>

                  <a
                    href={`/apply/${job.id}`}
                    className="apply-btn"
                  >
                     Apply Now
                  </a>

                </div>

              </article>

            ))}

          </div>


          {/* EMPTY SEARCH RESULT */}

          {filteredJobs.length === 0 && (

            <div className="empty-state">

              <Briefcase size={35} />

              <h3>
                No jobs found
              </h3>

              <p>
                Try another job title or location.
              </p>

            </div>

          )}

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="footer" id="companies">

        <a href="#home" className="logo">
          Career<span>Connect.</span>
        </a>

        <p>
          Connecting talented people with amazing opportunities.
        </p>

        <span>
          © 2026 CareerConnect. All rights reserved.
        </span>

      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/apply/:jobId" element={<ApplicationPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

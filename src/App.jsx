import { useState, useEffect } from "react";
import JobCard from "./components/JobCard";
import SavedJobs from "./components/SavedJobs";
import CompanyProfile from "./components/CompanyProfile";
import Companies from "./components/Companies";
import MyApplications from "./components/MyApplications";
import {
  Search,
  MapPin,
  Upload,
  Briefcase,
  ArrowUpRight,
  Menu,
  X
} from "lucide-react";

import JobApplicationForm from "./components/JobApplicationForm";
import JobDetails from "./components/JobDetails";
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  Link
} from "react-router-dom";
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
    salary: "₹12–18 LPA",
    experience: "2–5 Years",
openings: 5,
posted: "2 days ago",

description:
  "We are looking for a skilled Project Manager to plan, coordinate and successfully deliver projects. The ideal candidate should have strong leadership and communication skills.",

responsibilities: [
  "Plan, organize and manage project activities.",
  "Coordinate with teams and stakeholders.",
  "Monitor project timelines and budgets.",
  "Identify risks and ensure timely project delivery."
],

qualifications: [
  "Bachelor's degree in Computer Science, Management or related field.",
  "2–5 years of relevant experience.",
  "Knowledge of project management methodologies."
],

skills: [
  "Project Management",
  "Leadership",
  "Communication",
  "Problem Solving",
  "Team Coordination"
],

companyOverview:
  "Google is a global technology company focused on organizing information and developing innovative products and services."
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
    salary: "₹18–25 LPA",
    experience: "3–6 Years",
openings: 4,
posted: "3 days ago",

description:
  "Microsoft is looking for an experienced Senior Manager to lead teams, manage business operations and drive strategic initiatives.",

responsibilities: [
  "Lead and manage cross-functional teams.",
  "Develop business strategies and project plans.",
  "Monitor team performance and productivity.",
  "Coordinate with senior stakeholders."
],

qualifications: [
  "Bachelor's or Master's degree in a relevant field.",
  "3–6 years of management experience.",
  "Strong leadership and decision-making abilities."
],

skills: [
  "Team Leadership",
  "Strategic Planning",
  "Communication",
  "Project Management",
  "Decision Making"
],

companyOverview:
  "Microsoft is a global technology company known for software, cloud computing, productivity tools and digital solutions."
  },
  {
    id: 3,
company: "Accenture",
initial: "A",
color: "#A100FF",
title: "Product Designer",
location: "Mumbai, India",
type: "Full-time",
category: "Design",
salary: "₹10–16 LPA",
experience: "1–4 Years",
openings: 6,
posted: "1 day ago",

description:
  "Accenture is looking for a creative Product Designer to develop intuitive digital experiences and user-friendly product interfaces.",
responsibilities: [
  "Design user-friendly interfaces for digital products.",
  "Create wireframes, prototypes and mockups.",
  "Collaborate with developers and product managers.",
  "Conduct user research and improve design experiences."
],

qualifications: [
  "Bachelor's degree in Design or a related field.",
  "1–4 years of design experience.",
  "A portfolio demonstrating design skills."
],

skills: [
  "UI Design",
  "UX Design",
  "Figma",
  "Prototyping",
  "Wireframing"
],

companyOverview:
  "Accenture is a global professional services company specializing in technology, consulting and digital transformation."
  },
  {
    id: 4,
    company: "Amazon",
    initial: "A",
    color: "#FF9900",
    title: "Web Engineer",
    location: "Remote",
    type: "Remote",
    category: "Development",
    salary: "₹14–20 LPA",
    experience: "1–3 Years",
openings: 8,
posted: "4 days ago",

description:
  "We are looking for a Web Engineer to develop responsive and scalable web applications and deliver excellent user experiences.",

responsibilities: [
  "Develop and maintain web applications.",
  "Write clean and reusable code.",
  "Work with designers and backend developers.",
  "Debug applications and improve performance."
],

qualifications: [
  "Bachelor's degree in Computer Science or related field.",
  "Knowledge of HTML, CSS and JavaScript.",
  "Understanding of responsive web development."
],

skills: [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Git",
  "Problem Solving"
],

companyOverview:
  "Amazon is a global technology and e-commerce company operating across online retail, cloud computing and digital services."
  },
  {
    id: 5,
company: "Infosys",
initial: "I",
color: "#0879D9",
title: "UI Designer",
location: "Bangalore, India",
type: "Full-time",
category: "Design",
salary: "₹8–14 LPA",
experience: "1–3 Years",
openings: 3,
posted: "5 days ago",

description:
  "Infosys is looking for a creative UI Designer to design engaging interfaces and improve digital experiences across web and mobile applications.",
responsibilities: [
  "Create attractive and consistent user interfaces.",
  "Develop design systems and reusable components.",
  "Collaborate with product and engineering teams.",
  "Improve layouts based on user feedback."
],

qualifications: [
  "Bachelor's degree in Design or a related field.",
  "1–3 years of UI design experience.",
  "Strong understanding of visual design principles."
],

skills: [
  "UI Design",
  "Figma",
  "Visual Design",
  "Typography",
  "Prototyping"
],

companyOverview:
  "Infosys is a global technology services and consulting company providing digital transformation, IT and business solutions."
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

function HomePage({ savedJobs, toggleSave }) {
  // ================= STATES =================

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  // Advanced Search Filters
const [categoryFilter, setCategoryFilter] = useState("");
const [typeFilter, setTypeFilter] = useState("");
const [experienceFilter, setExperienceFilter] = useState("");
const [salaryFilter, setSalaryFilter] = useState("");
// Job Sorting
const [sortOption, setSortOption] = useState("latest");

  // ================= SEARCH AND FILTER =================

  const filteredJobs = jobs.filter((job) => {

  // Search by title, company, category or skills
  const matchesSearch =
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.category.toLowerCase().includes(search.toLowerCase()) ||
    job.skills.some((skill) =>
      skill.toLowerCase().includes(search.toLowerCase())
    );

  // Filter by location
  const matchesLocation = job.location
    .toLowerCase()
    .includes(location.toLowerCase());

  // Filter by category
  const matchesCategory =
    !categoryFilter || job.category === categoryFilter;

  // Filter by employment type
  const matchesType =
    !typeFilter || job.type === typeFilter;

  // Filter by experience
  const matchesExperience =
    !experienceFilter ||
    job.experience === experienceFilter;

  // Extract minimum salary from salary string
  const minimumSalary = Number(job.salary.match(/\d+/)?.[0] || 0);

  // Filter by salary range
  const matchesSalary =
    !salaryFilter ||
    (salaryFilter === "8-10" &&
      minimumSalary >= 8 && minimumSalary < 10) ||
    (salaryFilter === "10-15" &&
      minimumSalary >= 10 && minimumSalary < 15) ||
    (salaryFilter === "15+" && minimumSalary >= 15);

  return (
    matchesSearch &&
    matchesLocation &&
    matchesCategory &&
    matchesType &&
    matchesExperience &&
    matchesSalary
  );
});
// Sort the filtered jobs without changing the original jobs array
const sortedJobs = [...filteredJobs].sort((a, b) => {

  if (sortOption === "latest") {
    const daysA = Number(a.posted.match(/\d+/)?.[0] || 999);
    const daysB = Number(b.posted.match(/\d+/)?.[0] || 999);

    return daysA - daysB;
  }

  if (sortOption === "salary-low") {
    const salaryA = Number(a.salary.match(/\d+/)?.[0] || 0);
    const salaryB = Number(b.salary.match(/\d+/)?.[0] || 0);

    return salaryA - salaryB;
  }

  if (sortOption === "salary-high") {
    const salaryA = Number(a.salary.match(/\d+/)?.[0] || 0);
    const salaryB = Number(b.salary.match(/\d+/)?.[0] || 0);

    return salaryB - salaryA;
  }

  if (sortOption === "company") {
    return a.company.localeCompare(b.company);
  }

  return 0;
});

  // ================= BOOKMARK FUNCTION =================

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

          <a href="#jobs" onClick={() => setMobileMenu(false)}>
            Latest Jobs
          </a>
          <Link
  to="/companies"
  onClick={() => setMobileMenu(false)}
>
  Companies
</Link>
          <Link
  to="/saved"
  onClick={() => setMobileMenu(false)}
>
  Saved Jobs ({savedJobs.length})
</Link>
<Link to="/applications">My Applications</Link>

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


{/* ================= ADVANCED JOB FILTERS ================= */}

<div className="advanced-filters">

  <div className="filter-heading">
    <h3>Filter Jobs</h3>

    <button
      className="clear-filters-btn"
      onClick={() => {
        setSearch("");
        setLocation("");
        setCategoryFilter("");
        setTypeFilter("");
        setExperienceFilter("");
        setSalaryFilter("");
      }}
    >
      Clear All Filters
    </button>
  </div>

  <div className="filter-grid">

    {/* Category Filter */}
    <div className="filter-group">
      <label>Job Category</label>
      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Management">Management</option>
        <option value="Design">Design</option>
        <option value="Development">Development</option>
      </select>
    </div>

    {/* Employment Type Filter */}
    <div className="filter-group">
      <label>Employment Type</label>
      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
      >
        <option value="">All Types</option>
        <option value="Full-time">Full-time</option>
        <option value="Remote">Remote</option>
      </select>
    </div>

    {/* Experience Filter */}
    <div className="filter-group">
      <label>Experience</label>
      <select
        value={experienceFilter}
        onChange={(e) => setExperienceFilter(e.target.value)}
      >
        <option value="">Any Experience</option>
        <option value="1–3 Years">1–3 Years</option>
        <option value="1–4 Years">1–4 Years</option>
        <option value="2–5 Years">2–5 Years</option>
        <option value="3–6 Years">3–6 Years</option>
      </select>
    </div>

    {/* Salary Filter */}
    <div className="filter-group">
      <label>Minimum Salary</label>
      <select
        value={salaryFilter}
        onChange={(e) => setSalaryFilter(e.target.value)}
      >
        <option value="">Any Salary</option>
        <option value="8-10">₹8–10 LPA</option>
        <option value="10-15">₹10–15 LPA</option>
        <option value="15+">₹15+ LPA</option>
      </select>
    </div>

  </div>
</div>

{/* ================= JOB SORTING ================= */}

<div className="job-sort-bar">

  <div className="job-results-info">
    <strong>{sortedJobs.length} Jobs Found</strong>
    <span>Explore opportunities matching your preferences.</span>
  </div>

  <div className="sort-control">
    <label htmlFor="job-sort">Sort By:</label>

    <select
      id="job-sort"
      value={sortOption}
      onChange={(e) => setSortOption(e.target.value)}
    >
      <option value="latest">Latest Jobs</option>
      <option value="salary-low">Salary: Low to High</option>
      <option value="salary-high">Salary: High to Low</option>
      <option value="company">Company Name: A–Z</option>
    </select>
  </div>

</div>


          {/* JOB LISTING CARDS */}

          <div className="jobs-grid">

           {sortedJobs.map((job) => (
  <JobCard
    key={job.id}
    job={job}
    isSaved={savedJobs.includes(job.id)}
    onToggleSave={toggleSave}
  />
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
  // Load saved jobs from localStorage when the app starts
  const [savedJobs, setSavedJobs] = useState(() => {
    const storedJobs = localStorage.getItem("careerConnectSavedJobs");
    return storedJobs ? JSON.parse(storedJobs) : [];
  });

  // Save updated jobs whenever savedJobs changes
  useEffect(() => {
    localStorage.setItem(
      "careerConnectSavedJobs",
      JSON.stringify(savedJobs)
    );
  }, [savedJobs]);

  // Add or remove a job from saved jobs
  const toggleSave = (id) => {
    setSavedJobs((previous) =>
      previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id]
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              savedJobs={savedJobs}
              toggleSave={toggleSave}
            />
          }
        />
        <Route
  path="/applications"
  element={<MyApplications />}
/>
        <Route
  path="/saved"
  element={
    <SavedJobs
      jobs={jobs}
      savedJobs={savedJobs}
      onToggleSave={toggleSave}
    />
  }
/>
<Route
  path="/companies"
  element={<Companies jobs={jobs} />}
/>
<Route
  path="/companies/:companySlug"
  element={<CompanyProfile jobs={jobs} />}
/>
        <Route
          path="/jobs/:jobId"
          element={
            <JobDetails
              jobs={jobs}
              savedJobs={savedJobs}
              onToggleSave={toggleSave}
            />
          }
        />

        <Route
          path="/apply/:jobId"
          element={<ApplicationPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
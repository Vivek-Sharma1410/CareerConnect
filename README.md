# CareerConnect

**A React-based job portal that connects job seekers with recruiters through a simple, role-based interface.**

CareerConnect is a frontend-focused job portal developed as a four-member college project. It demonstrates the main workflows of a recruitment platform: exploring jobs, applying for positions, tracking applications, and managing job postings and candidates.

> **Project status:** Frontend demonstration project. Application data, demo accounts, saved jobs, and recruiter-posted jobs are stored in the browser using `localStorage`. There is currently no backend server or production database.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Application Workflows](#application-workflows)
- [Testing](#testing)
- [Current Limitations](#current-limitations)
- [Team Project](#team-project)
- [Future Enhancements](#future-enhancements)

## Overview

CareerConnect provides separate experiences for two account roles:

- **Job Seeker:** discover job opportunities, save jobs, submit applications, and follow application statuses.
- **Recruiter:** publish job openings, manage published jobs, review candidates, and update application statuses.

The interface is designed to be responsive across desktop, tablet, and mobile screen sizes.

## Features

### Job Seeker

- Register and log in using the Job Seeker role.
- Browse job listings and view job details.
- Search jobs by title, company, category, skills, and location.
- Filter listings by category, employment type, experience, and minimum salary.
- Sort jobs by latest, salary, or company name.
- Save and unsave jobs.
- Submit applications through a validated application form.
- View submitted applications and their status history.
- Open a personal dashboard with application summaries and recent activity.

### Recruiter

- Register and log in using the Recruiter role.
- Publish new job opportunities.
- View, search, edit, close, and delete jobs posted by the recruiter.
- Review applications submitted to the recruiter's company.
- Search and filter applicants.
- Update candidate application statuses.
- Maintain an application status timeline.

### Shared experience

- Role-aware navigation and protected recruiter/job-seeker pages.
- Session persistence using browser storage.
- Responsive layouts for desktop, tablet, and mobile.
- Company directory and company profile pages.

## Screenshots

Screenshots below show the current application interface.

### Home page

![CareerConnect home page](docs/screenshots/02-trending-jobs.webp)


### Trending jobs, search, and filters

![Trending jobs and filters](docs/screenshots/01-homepage.webp)

### Login and registration

![Authentication page](docs/screenshots/03-authentication.webp)

### Job Seeker dashboard

![Job Seeker dashboard](docs/screenshots/04-job-seeker-dashboard.webp)

### My Applications

![My Applications page](docs/screenshots/05-my-applications.webp)

### Recruiter — Manage Jobs

![Recruiter Manage Jobs page](docs/screenshots/06-manage-jobs.webp)

### Recruiter — Post a Job

![Post a Job page](docs/screenshots/07-post-a-job-top.webp)

![Post a Job form](docs/screenshots/08-post-a-job-form.webp)

### Companies Directory

![Companies Directory](docs/screenshots/09-companies-directory.webp)

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Application logic |
| React | Component-based user interface |
| Vite | Development server and build tooling |
| React Router | Client-side navigation and routing |
| Lucide React | Interface icons |
| Browser `localStorage` | Demo persistence for accounts, sessions, jobs, saved jobs, and applications |
| Git and GitHub | Version control and project hosting |

## Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) (which includes npm)
- [Git](https://git-scm.com/)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

### 1. Clone the repository

```bash
git clone https://github.com/Vivek-Sharma1410/CareerConnect.git
```

### 2. Open the project folder

```bash
cd CareerConnect
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Vite prints a local development URL in the terminal. Open that URL in your browser. The default is usually:

```text
http://localhost:5173/
```

## Project Structure

The main source files are organized as follows:

```text
CareerConnect/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Applicants.jsx
│   │   ├── Applicants.css
│   │   ├── Auth.jsx
│   │   ├── Auth.css
│   │   ├── Companies.jsx
│   │   ├── Companies.css
│   │   ├── CompanyProfile.jsx
│   │   ├── CompanyProfile.css
│   │   ├── Dashboard.jsx
│   │   ├── Dashboard.css
│   │   ├── JobApplicationForm.jsx
│   │   ├── JobApplicationForm.css
│   │   ├── JobCard.jsx
│   │   ├── JobCard.css
│   │   ├── JobDetails.jsx
│   │   ├── JobDetails.css
│   │   ├── ManageJobs.jsx
│   │   ├── ManageJobs.css
│   │   ├── MyApplications.jsx
│   │   ├── MyApplications.css
│   │   ├── PostJob.jsx
│   │   ├── PostJob.css
│   │   ├── SavedJobs.jsx
│   │   └── SavedJobs.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── docs/
│   └── screenshots/
├── index.html
├── package.json
└── README.md
```

*This is the documented high-level structure. Your local repository may contain additional configuration files.*

## Application Workflows

### Job Seeker workflow

1. Register or log in as a Job Seeker.
2. Browse, search, filter, and sort available jobs.
3. Open a job's details.
4. Save the job or submit an application.
5. Visit **My Applications** or the dashboard to review application progress.
6. Check status updates made by the recruiter.

### Recruiter workflow

1. Register or log in as a Recruiter and provide a company name.
2. Open **Post a Job** and publish a job listing.
3. Use **Manage Jobs** to view and maintain published listings.
4. Open **Applicants** to review applications for the recruiter's company.
5. Update an applicant's status.
6. The job seeker can see the updated status in their application tracking page.

## Testing

The project was manually tested in the browser during development. The completed checks included:

- Core page navigation and major user flows.
- Job search, filters, and sorting.
- Job saving and application submission.
- Recruiter job publishing and job management.
- Applicant review and application status updates.
- Data persistence after page refresh.
- Authentication, role-based navigation, and access restrictions.
- Responsive behavior at desktop, tablet, and mobile sizes.

These are manual project checks, not a claim of automated test-suite coverage.

## Current Limitations

- The project is currently frontend-only.
- Browser `localStorage` is used instead of a shared backend database.
- Demo authentication is not suitable for production use. Client-side password hashing does not replace secure server-side authentication.
- Data is local to the browser and is not synchronized between different users or devices.
- Resume handling is limited in this demo; the application record retains the selected resume filename rather than uploading it to a server.
- Job listings and company information include demonstration content and should not be interpreted as verified live vacancies.

## Team Project

CareerConnect was developed as a four-member academic project. The implementation brings together the following functional areas:

| Module | Responsibility |
|---|---|
| Job Application Form | Candidate details, form validation, resume selection, and application submission |
| Job Listings | Job cards, job details, and company/job information |
| Search, Filtering & Application Tracking | Search controls, filters, sorting, saved jobs, and application tracking |
| Authentication & Recruiter/Job Seeker Workflows | Registration, login, role-aware access, dashboards, job posting, job management, and applicant review |

The project was implemented collaboratively for academic demonstration. Team members can present and explain their assigned functional areas.

## Future Enhancements

- Add a backend API and database.
- Implement secure server-side authentication and authorization.
- Store resumes using a secure file-upload service.
- Add recruiter and job-seeker profile editing.
- Add email notifications for application status changes.
- Add pagination and more advanced job discovery.
- Add automated unit and end-to-end tests.
- Deploy the application for public access.

---

**Repository:** [Vivek-Sharma1410/CareerConnect](https://github.com/Vivek-Sharma1410/CareerConnect)

*Built as an academic project to practice frontend development, React component design, routing, state management, and browser-based data persistence.*

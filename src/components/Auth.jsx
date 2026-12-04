import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Building2,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import "./Auth.css";

function Auth({ onLogin }) {
  const navigate = useNavigate();
  async function hashPassword(password) {
  const encodedPassword = new TextEncoder().encode(password);

  const hashBuffer = await crypto.subtle.digest(
    "SHA-256",
    encodedPassword
  );

  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
  const [authMessage, setAuthMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [activeTab, setActiveTab] = useState("login");
  const [role, setRole] = useState("seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    companyName: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (activeTab === "register" && !formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (
      activeTab === "register" &&
      role === "recruiter" &&
      !formData.companyName.trim()
    ) {
      newErrors.companyName = "Please enter your company name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (
      activeTab === "register" &&
      formData.password.length < 8
    ) {
      newErrors.password = "Password must contain at least 8 characters.";
    }

    if (
      activeTab === "register" &&
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  setAuthMessage("");
  setMessageType("");

  if (!validateForm()) return;

  try {
    const savedUsers = localStorage.getItem("careerConnectUsers");
    const users = savedUsers ? JSON.parse(savedUsers) : [];

    if (!Array.isArray(users)) {
      throw new Error("Invalid account data.");
    }

    const email = formData.email.trim().toLowerCase();
    const passwordHash = await hashPassword(formData.password);

    // ================= REGISTRATION =================
    if (activeTab === "register") {
      const existingUser = users.find(
        (user) => user.email === email
      );

      if (existingUser) {
        setAuthMessage("An account with this email already exists.");
        setMessageType("error");
        return;
      }

      const newUser = {
        id: "USER-" + Date.now(),
        fullName: formData.fullName.trim(),
        email,
        passwordHash,
        role,
        companyName:
          role === "recruiter"
            ? formData.companyName.trim()
            : "",
        createdAt: new Date().toISOString(),
      };

      // Save the new account
      localStorage.setItem(
        "careerConnectUsers",
        JSON.stringify([...users, newUser])
      );

      setAuthMessage(
        "Registration successful! You can now log in."
      );
      setMessageType("success");

      setActiveTab("login");

      setFormData((prev) => ({
        ...prev,
        password: "",
        confirmPassword: "",
      }));

    } else {
      // ================= LOGIN =================
      const existingUser = users.find(
        (user) =>
          user.email === email &&
          user.passwordHash === passwordHash &&
          user.role === role
      );

      if (!existingUser) {
        setAuthMessage(
          "Invalid email, password or account role."
        );
        setMessageType("error");
        return;
      }

      const session = {
        id: existingUser.id,
        fullName: existingUser.fullName,
        email: existingUser.email,
        role: existingUser.role,
        companyName: existingUser.companyName,
        loginAt: new Date().toISOString(),
      };

      // Update the application session
      onLogin(session);

      setAuthMessage(
        `Welcome back, ${existingUser.fullName}! Login successful.`
      );
      setMessageType("success");

      navigate("/");
    }

  } catch (error) {
    console.error("Authentication error:", error);

    setAuthMessage(
      "Something went wrong. Please try again."
    );
    setMessageType("error");
  }
};

// Switch between Login and Register tabs
const changeTab = (tab) => {
  setActiveTab(tab);
  setErrors({});
  setAuthMessage("");
  setMessageType("");
  setShowPassword(false);
};

  return (
    <div className="auth-page">
      <div className="auth-wrapper">

        {/* Left Branding Panel */}
        <section className="auth-visual">

          <Link to="/" className="auth-brand">
            Career<span>Connect.</span>
          </Link>

          <div className="auth-visual-content">
            <div className="auth-eyebrow">
              <Sparkles size={14} />
              YOUR FUTURE STARTS HERE
            </div>

            <h1>
              Discover opportunities.
              <span>Build your future.</span>
            </h1>

            <p className="auth-visual-description">
              Connect with leading companies, discover exciting
              opportunities and take the next step in your career.
            </p>

            <div className="auth-benefits">
              <div>
                <CheckCircle2 size={19} />
                <span>Explore thousands of opportunities</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Connect with top companies</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Manage your career journey</span>
              </div>
            </div>
          </div>

          <div className="auth-illustration">
            <div className="illustration-glow"></div>

            <div className="illustration-main-card">
              <div className="illustration-card-header">
                <div className="illustration-logo">
                  <BriefcaseBusiness size={20} />
                </div>
                <span>CareerConnect</span>
                <Sparkles size={17} />
              </div>

              <h3>Find your dream job</h3>
              <p>Opportunities made for you.</p>

              <div className="illustration-job">
                <div className="illustration-company-logo google">
                  G
                </div>
                <div>
                  <strong>Product Designer</strong>
                  <small>Google · Full-time</small>
                </div>
                <span>↗</span>
              </div>

              <div className="illustration-job">
                <div className="illustration-company-logo microsoft">
                  M
                </div>
                <div>
                  <strong>UI Designer</strong>
                  <small>Microsoft · Remote</small>
                </div>
                <span>↗</span>
              </div>

              <div className="illustration-job">
                <div className="illustration-company-logo amazon">
                  A
                </div>
                <div>
                  <strong>Frontend Developer</strong>
                  <small>Amazon · Full-time</small>
                </div>
                <span>↗</span>
              </div>
            </div>

            <div className="floating-note note-top">
              <CheckCircle2 size={17} />
              Your next opportunity awaits!
            </div>

            <div className="floating-note note-bottom">
              <Sparkles size={17} />
              Explore. Connect. Grow.
            </div>
          </div>

          <div className="auth-visual-footer">
            © 2026 CareerConnect. All rights reserved.
          </div>
        </section>

        {/* Right Authentication Panel */}
        <section className="auth-form-panel">

          <div className="auth-form-container">

            <div className="auth-mobile-brand">
              <Link to="/" className="auth-brand">
                Career<span>Connect.</span>
              </Link>
            </div>

            <div className="auth-heading">
              <span className="auth-small-label">
                {activeTab === "login"
                  ? "WELCOME BACK"
                  : "JOIN OUR COMMUNITY"}
              </span>

              <h2>
                {activeTab === "login"
                  ? "Welcome back!"
                  : "Create your account"}
              </h2>

              <p>
                {activeTab === "login"
                  ? "Enter your details to access your account."
                  : "Start your career journey with CareerConnect."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                type="button"
                className={activeTab === "login" ? "active" : ""}
                onClick={() => changeTab("login")}
              >
                Login
              </button>

              <button
                type="button"
                className={activeTab === "register" ? "active" : ""}
                onClick={() => changeTab("register")}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>

            {authMessage && (
  <div className={`auth-message ${messageType}`}>
    {authMessage}
  </div>
)}

              {activeTab === "register" && (
                <>
                  <div className="auth-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    {errors.fullName && (
                      <small className="auth-error">
                        {errors.fullName}
                      </small>
                    )}
                  </div>

                  <div className="auth-role-section">
                    <label>Register as</label>

                    <div className="auth-role-options">
                      <button
                        type="button"
                        className={role === "seeker" ? "selected" : ""}
                        onClick={() => setRole("seeker")}
                      >
                        <UserRound size={19} />
                        <span>Job Seeker</span>
                      </button>

                      <button
                        type="button"
                        className={role === "recruiter" ? "selected" : ""}
                        onClick={() => setRole("recruiter")}
                      >
                        <Building2 size={19} />
                        <span>Recruiter</span>
                      </button>
                    </div>
                  </div>

                  {role === "recruiter" && (
                    <div className="auth-field">
                      <label>Company Name</label>
                      <input
                        type="text"
                        name="companyName"
                        placeholder="Enter your company name"
                        value={formData.companyName}
                        onChange={handleChange}
                      />
                      {errors.companyName && (
                        <small className="auth-error">
                          {errors.companyName}
                        </small>
                      )}
                    </div>
                  )}
                </>
              )}

              {activeTab === "login" && (
                <div className="auth-role-section">
                  <label>Login as</label>

                  <div className="auth-role-options">
                    <button
                      type="button"
                      className={role === "seeker" ? "selected" : ""}
                      onClick={() => setRole("seeker")}
                    >
                      <UserRound size={19} />
                      <span>Job Seeker</span>
                    </button>

                    <button
                      type="button"
                      className={role === "recruiter" ? "selected" : ""}
                      onClick={() => setRole("recruiter")}
                    >
                      <Building2 size={19} />
                      <span>Recruiter</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <small className="auth-error">{errors.email}</small>
                )}
              </div>

              <div className="auth-field">
                <label>Password</label>

                <div className="auth-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {errors.password && (
                  <small className="auth-error">{errors.password}</small>
                )}
              </div>

              {activeTab === "register" && (
                <div className="auth-field">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  {errors.confirmPassword && (
                    <small className="auth-error">
                      {errors.confirmPassword}
                    </small>
                  )}
                </div>
              )}

              <button type="submit" className="auth-submit-btn">
                {activeTab === "login" ? "Login to Account" : "Create Account"}
                <ArrowRight size={18} />
              </button>

            </form>

            <div className="auth-divider">
              <span>YOUR CAREER JOURNEY STARTS HERE</span>
            </div>

            <p className="auth-footer">
              By continuing, you agree to CareerConnect's Terms of Service
              and Privacy Policy.
            </p>

            <Link to="/" className="auth-back-home">
              ← Back to Home
            </Link>

          </div>
        </section>

      </div>
    </div>
  );
}

export default Auth;

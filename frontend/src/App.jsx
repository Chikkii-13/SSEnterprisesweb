
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  Outlet
} from "react-router-dom";

import "./index.css";
import "./App.css";

import CustomerDashboard from "./pages/CustomerDashboard";
import BookParcel from "./pages/BookParcel";
import TrackParcel from "./pages/TrackParcel";
import MyBooking from "./pages/MyBooking";
import RateCard from "./pages/RateCard";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import DeliveryNetwork from "./pages/DeliveryNetwork";
import AboutUs from "./pages/AboutUs";

// LOGIN AND REGISTER

function Login() {
  const navigate = useNavigate();

  const [page, setPage] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    emergency: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email = form.email.trim().toLowerCase();

    if (page === "register") {
      if (!form.name.trim()) {
        setError("Enter your full name.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setError("Enter a valid email address.");
        return;
      }

      if (!/^[0-9]{10}$/.test(form.mobile)) {
        setError("Enter a valid mobile number.");
        return;
      }

      if (!/^[0-9]{10}$/.test(form.emergency)) {
        setError("Enter a valid emergency number.");
        return;
      }

      if (form.password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }

      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    try {
      setLoading(true);

      const endpoint =
        page === "register"
          ? "http://127.0.0.1:5000/api/auth/register"
          : "http://127.0.0.1:5000/api/auth/login";

      const payload =
        page === "register"
          ? {
            fullName: form.name.trim(),
            email,
            mobile: form.mobile,
            emergencyContact: form.emergency,
            password: form.password,
            confirmPassword: form.confirmPassword
          }
          : {
            email,
            password: form.password
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (page === "register") {
        alert("Registration successful! Please login.");

        setForm({
          name: "",
          email,
          mobile: "",
          emergency: "",
          password: "",
          confirmPassword: ""
        });

        setPage("login");
        return;
      }

      if (!data.token || !data.user) {
        throw new Error("Login response is missing authentication details.");
      }

      localStorage.setItem("ssToken", data.token);

      localStorage.setItem(
        "ssCurrentUser",
        JSON.stringify({
          id: data.user.id,
          name: data.user.fullName,
          email: data.user.email,
          mobile: data.user.mobile,
          emergency: data.user.emergencyContact,
          role: data.user.role
        })
      );

      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="main-card">

        <section className="brand-panel">
          <div className="brand-top">
            <div className="brand-icon">SS</div>
            <span>SS ENTERPRISES</span>
          </div>

          <div className="brand-content">
            <div className="delivery-icon">📦</div>

            <p className="small-heading">
              SMART COURIER SOLUTIONS
            </p>

            <h1>
              Delivering Trust,
              <br />
              Every Single Mile.
            </h1>

            <p className="brand-description">
              Your trusted partner for secure parcel delivery,
              shipment tracking and reliable logistics solutions.
            </p>
          </div>

          <div className="brand-footer">
            <span>● Reliable Service</span>
            <span>● Secure Delivery</span>
          </div>
        </section>

        <section className="form-panel">

          <div className="mobile-brand">
            <div className="brand-icon">SS</div>
            <span>SS ENTERPRISES</span>
          </div>

          <div className="form-content">

            <div className="welcome-text">
              <p className="eyebrow">
                {page === "login"
                  ? "WELCOME BACK"
                  : "JOIN OUR COMMUNITY"}
              </p>

              <h2>
                {page === "login"
                  ? "Sign in to your account"
                  : "Create your account"}
              </h2>

              <p>
                {page === "login"
                  ? "Enter your details to continue."
                  : "Fill in your details to get started."}
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {page === "register" && (
                <div className="input-group">
                  <label>Full Name *</label>
                  <input
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="input-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {page === "register" && (
                <>
                  <div className="input-group">
                    <label>Mobile Number *</label>
                    <input
                      type="tel"
                      name="mobile"
                      maxLength="10"
                      placeholder="10-digit mobile number"
                      value={form.mobile}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label>Emergency Contact *</label>
                    <input
                      type="tel"
                      name="emergency"
                      maxLength="10"
                      placeholder="Emergency contact number"
                      value={form.emergency}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </>
              )}

              <div className="input-group">
                <label>Password *</label>

                <div className="password-box">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="show-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {page === "register" && (
                <div className="input-group">
                  <label>Confirm Password *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="submit-button"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : page === "login"
                    ? "Sign In →"
                    : "Create Account →"}
              </button>

            </form>

            <div className="switch-page">
              {page === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => {
                  setPage(page === "login" ? "register" : "login");
                  setError("");
                }}
              >
                {page === "login" ? "Register Now" : "Sign In"}
              </button>
            </div>

            <div className="form-footer">
              © 2026 SS Enterprises. All rights reserved.
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}

// PROTECTED ROUTE

function ProtectedRoute({ role }) {
  const currentUser = JSON.parse(
    localStorage.getItem("ssCurrentUser") || "null"
  );

  const token = localStorage.getItem("ssToken");

  if (!currentUser || !token || currentUser.role !== role) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

// CUSTOMER AND ADMIN LAYOUT

function Navigation() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("ssCurrentUser") || "null"
  );

  const isAdmin = user?.role === "admin";

  const logout = () => {
    localStorage.removeItem("ssCurrentUser");
    localStorage.removeItem("ssToken");
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-layout">

      <header className="top-navbar">

        <NavLink
          to={isAdmin ? "/admin" : "/dashboard"}
          className="navbar-brand"
        >
          <div className="navbar-logo">SS</div>

          <div className="navbar-brand-text">
            <h2>SS ENTERPRISES</h2>
            <span>Shravani Express Services</span>
          </div>
        </NavLink>

        <nav className="top-nav-links">

          {isAdmin ? (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Admin Dashboard
            </NavLink>
          ) : (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/book-parcel"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Book Parcel
              </NavLink>

              <NavLink
                to="/track-parcel"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Track Shipment
              </NavLink>

              <NavLink
                to="/my-booking"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                My Bookings
              </NavLink>

              <NavLink
                to="/delivery-network"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Our Network
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                About Us
              </NavLink>
              <NavLink
                to="/rate-card"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Rate Card
              </NavLink>
            </>
          )}

        </nav>

        <div className="navbar-actions">

          {!isAdmin && (
            <>
              <NavLink
                to="/profile"
                className="navbar-profile"
                title="My Profile"
              >
                My Profile
              </NavLink>

              <button
                className="navbar-book-button"
                onClick={() => navigate("/book-parcel")}
              >
                Ship Now <span>→</span>
              </button>
            </>
          )}

          {isAdmin && (
            <button
              className="navbar-book-button"
              onClick={() => navigate("/admin")}
            >
              Dashboard
            </button>
          )}

          <button
            onClick={logout}
            className="navbar-logout"
          >
            Logout
          </button>

        </div>

      </header>

      <main className="app-content">
        <Outlet />
      </main>

    </div>
  );
}

// MAIN APP

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />

        {/* CUSTOMER ROUTES */}

        <Route element={<ProtectedRoute role="customer" />}>
          <Route element={<Navigation />}>
            <Route path="/dashboard" element={<CustomerDashboard />} />
            <Route path="/book-parcel" element={<BookParcel />} />
            <Route path="/track-parcel" element={<TrackParcel />} />
            <Route path="/my-booking" element={<MyBooking />} />
            <Route path="/rate-card" element={<RateCard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/delivery-network" element={<DeliveryNetwork />} />
            <Route path="/about" element={<AboutUs />} />
          </Route>
        </Route>

        {/* ADMIN ROUTES */}

        <Route element={<ProtectedRoute role="admin" />}>
          <Route element={<Navigation />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Route>

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

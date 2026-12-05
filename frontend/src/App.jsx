import { useState } from 'react';
import './index.css';
import CustomerDashboard from './pages/CustomerDashboard';
import BookParcel from './pages/BookParcel';
import TrackParcel from './pages/TrackParcel';
import MyBooking from "./pages/MyBooking";
import RateCard from "./pages/RateCard";
import Profile from "./pages/Profile";

function App() {
 /* const [page, setPage] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    emergency: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setError('');
    setMessage('');
  };

  const validEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!validEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (page === 'register') {
      if (!form.name.trim()) {
        setError('Please enter your full name.');
        return;
      }

      if (!/^[0-9]{10}$/.test(form.mobile)) {
        setError('Enter a valid 10-digit mobile number.');
        return;
      }

      if (!/^[0-9]{10}$/.test(form.emergency)) {
        setError('Enter a valid 10-digit emergency number.');
        return;
      }

      if (form.password.length < 8) {
        setError('Password must contain at least 8 characters.');
        return;
      }

      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      setMessage('Registration details are valid! Account creation will be connected to the backend next.');
    } else {
      if (!form.password) {
        setError('Please enter your password.');
        return;
      }

      setMessage('Login form is ready. Authentication will be connected to the backend next.');
    }
  };

  const changePage = (newPage) => {
    setPage(newPage);
    setError('');
    setMessage('');
    setShowPassword(false);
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
            <p className="small-heading">SMART COURIER SOLUTIONS</p>
            <h1>Delivering Trust,<br />
              Every Single Mile.</h1>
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
                {page === 'login' ? 'WELCOME BACK' : 'JOIN OUR COMMUNITY'}
              </p>

              <h2>
                {page === 'login' ? 'Sign in to your account' : 'Create your account'}
              </h2>

              <p>
                {page === 'login'
                  ? 'Enter your details to continue.'
                  : 'Fill in your details to get started with us.'}
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {page === 'register' && (
                <>
                  <div className="input-group">
                    <label>Full Name <span>*</span></label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </>
              )}

              <div className="input-group">
                <label>Email Address <span>*</span></label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {page === 'register' && (
                <>
                  <div className="input-group">
                    <label>Mobile Number <span>*</span></label>
                    <input
                      type="tel"
                      name="mobile"
                      placeholder="Enter 10-digit mobile number"
                      value={form.mobile}
                      onChange={handleChange}
                      maxLength="10"
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label>Emergency Contact Number <span>*</span></label>
                    <input
                      type="tel"
                      name="emergency"
                      placeholder="Enter emergency number"
                      value={form.emergency}
                      onChange={handleChange}
                      maxLength="10"
                      required
                    />
                  </div>
                </>
              )}

              <div className="input-group">
                <label>Password <span>*</span></label>
                <div className="password-box">
                  <input
                    type={showPassword ? 'text' : 'password'}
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
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {page === 'register' && (
                <div className="input-group">
                  <label>Confirm Password <span>*</span></label>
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

              {error && <div className="error-message">{error}</div>}
              {message && <div className="success-message">{message}</div>}

              <button type="submit" className="submit-button">
                {page === 'login' ? 'Sign In →' : 'Create Account →'}
              </button>

            </form>

            <div className="switch-page">
              {page === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}

              <button
                type="button"
                onClick={() => changePage(
                  page === 'login' ? 'register' : 'login'
                )}
              >
                {page === 'login' ? 'Register Now' : 'Sign In'}
              </button>
            </div>

            <div className="form-footer">
              © 2026 SS Enterprises. All rights reserved.
            </div>

          </div>
        </section>

      </div>
    </div>
  );*/
   return <Profile />;
}

export default App;
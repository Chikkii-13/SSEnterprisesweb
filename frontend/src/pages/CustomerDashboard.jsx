import React from "react";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  return (
    <div className="customer-dashboard">

      <aside className="customer-sidebar">
        <div className="customer-logo">
          <div className="logo-icon">SS</div>
          <div>
            <h2>SS ENTERPRISES</h2>
            <span>COURIER SERVICES</span>
          </div>
        </div>

        <div className="sidebar-menu">
          <p className="menu-heading">MENU</p>

          <button className="menu-item active">▦ Dashboard</button>
          <button className="menu-item">＋ Book a Parcel</button>
          <button className="menu-item">⌕ Track Parcel</button>
          <button className="menu-item">▤ My Bookings</button>
          <button className="menu-item">₹ Rate Card</button>

          <p className="menu-heading account-heading">ACCOUNT</p>

          <button className="menu-item">♙ My Profile</button>
          <button className="menu-item">↪ Logout</button>
        </div>

        <div className="sidebar-bottom">
          <p>Delivering Trust,</p>
          <p>Every Mile.</p>
        </div>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to SS Enterprises Courier Services</p>
          </div>

          <div className="customer-profile">
            <div className="profile-circle">U</div>
            <div>
              <h4>Customer</h4>
              <span>My Account</span>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>WELCOME TO SS ENTERPRISES</span>
            <h2>Your parcels, our responsibility.</h2>
            <p>
              Book your shipments, track deliveries and
              manage all your courier services in one place.
            </p>
          </div>
          <div className="banner-icon">📦</div>
        </section>

        <section className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <p>Total Bookings</p>
            <h2>0</h2>
            <span>All your parcel bookings</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <p>In Transit</p>
            <h2>0</h2>
            <span>Parcels on the way</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✓</div>
            <p>Delivered</p>
            <h2>0</h2>
            <span>Successfully delivered</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon">₹</div>
            <p>Pending Payments</p>
            <h2>₹0</h2>
            <span>Outstanding amount</span>
          </div>
        </section>

        <section className="dashboard-content">

          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <p>What would you like to do today?</p>

            <div className="action-grid">
              <button className="action-card">
                <span>＋</span>
                <h3>Book a Parcel</h3>
                <p>Create a new courier booking</p>
              </button>

              <button className="action-card">
                <span>⌕</span>
                <h3>Track Parcel</h3>
                <p>Check your parcel delivery status</p>
              </button>

              <button className="action-card">
                <span>₹</span>
                <h3>View Rate Card</h3>
                <p>Check courier charges</p>
              </button>

              <button className="action-card">
                <span>▤</span>
                <h3>My Bookings</h3>
                <p>View your booking history</p>
              </button>
            </div>
          </div>

          <div className="recent-bookings">
            <div className="section-title">
              <div>
                <h2>Recent Bookings</h2>
                <p>Your latest parcel activity</p>
              </div>
            </div>

            <div className="empty-bookings">
              <div>📭</div>
              <h3>No bookings yet</h3>
              <p>Your parcel bookings will appear here.</p>
            </div>
          </div>

        </section>

        <footer className="dashboard-footer">
          © 2026 SS Enterprises. All Rights Reserved.
        </footer>

      </main>
    </div>
  );
}

export default CustomerDashboard;
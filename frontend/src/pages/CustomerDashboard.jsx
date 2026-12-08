
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerDashboard.css";
import Footer from "../components/Footer";

const API_URL = "http://127.0.0.1:5000/api/parcels";

function CustomerDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("ssCurrentUser") || "null"
  );

  const customerName = user?.fullName || user?.name || "Customer";
  const firstName = customerName.split(" ")[0];

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = useCallback(async () => {
    const token = localStorage.getItem("ssToken");

    if (!token) {
      setError("Please login to view your bookings.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/my-bookings`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        cache: "no-store"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch bookings.");
      }

      const bookingList = Array.isArray(data)
        ? data
        : data.bookings || data.parcels || [];

      setBookings(bookingList);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();

    const handleFocus = () => fetchBookings();
    window.addEventListener("focus", handleFocus);

    return () => window.removeEventListener("focus", handleFocus);
  }, [fetchBookings]);

  const getStatus = (booking) =>
    String(booking.status || "Pending").toLowerCase();

  const totalBookings = bookings.length;

  const inTransit = bookings.filter(
    (booking) => getStatus(booking) === "in transit"
  ).length;

  const delivered = bookings.filter(
    (booking) => getStatus(booking) === "delivered"
  ).length;

  const pendingPayments = bookings
    .filter((booking) => {
      const paymentStatus = String(
        booking.paymentStatus || booking.payment_status || ""
      ).toLowerCase();

      return !["paid", "completed", "success"].includes(paymentStatus);
    })
    .reduce(
      (total, booking) =>
        total + Number(booking.price || booking.amount || 0),
      0
    );

  const stats = [
    {
      icon: "▣",
      title: "Total Shipments",
      value: totalBookings,
      note: "All your bookings",
      color: "brown"
    },
    {
      icon: "↗",
      title: "In Transit",
      value: inTransit,
      note: "Currently on the way",
      color: "orange"
    },
    {
      icon: "✓",
      title: "Delivered",
      value: delivered,
      note: "Successfully delivered",
      color: "green"
    },
    {
      icon: "₹",
      title: "Pending Payment",
      value: `₹${pendingPayments}`,
      note: "Outstanding amount",
      color: "gold"
    }
  ];

  const actions = [
    {
      icon: "+",
      title: "Book a Parcel",
      description: "Create a new shipment",
      path: "/book-parcel",
      color: "brown"
    },
    {
      icon: "⌕",
      title: "Track Parcel",
      description: "Follow your delivery",
      path: "/track-parcel",
      color: "orange"
    },
    {
      icon: "₹",
      title: "Rate Card",
      description: "Check courier charges",
      path: "/rate-card",
      color: "gold"
    },
    {
      icon: "▤",
      title: "My Bookings",
      description: "View all shipments",
      path: "/my-booking",
      color: "green"
    }
  ];

  const recentBookings = bookings.slice(0, 4);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  const getStatusClass = (status) => {
    const value = String(status || "Pending").toLowerCase();

    if (value === "delivered") return "delivered";
    if (value === "cancelled") return "cancelled";
    if (value === "in transit") return "in-transit";

    return "pending";
  };

  return (
    <div className="customer-dashboard">

      <main className="dashboard-main">

        {/* TOP NAVIGATION */}

        <header className="dashboard-topbar">
          <div className="topbar-heading">
            <span className="topbar-eyebrow">
              SHRAVAANI EXPRESS SERVICES
            </span>
            <h1>My Dashboard</h1>
          </div>

          <div className="topbar-right">
            <div className="topbar-date">
              <span>◷</span>
              {today}
            </div>

            <button
              type="button"
              className="topbar-profile"
              onClick={() => navigate("/profile")}
            >
              <span className="topbar-avatar">
                {customerName.charAt(0).toUpperCase()}
              </span>

              <span className="topbar-profile-info">
                <strong>{customerName}</strong>
                <small>Customer Account</small>
              </span>

              <span className="topbar-chevron">⌄</span>
            </button>
          </div>
        </header>

        {/* WELCOME BANNER */}

        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span className="welcome-overline">
              WELCOME TO YOUR DELIVERY SPACE
            </span>

            <h2>
              Hello, {firstName}.
              <br />
              <em>Your journey, our responsibility.</em>
            </h2>

            <p>
              From your doorstep to destinations across India,
              we make every delivery simple, reliable and special.
            </p>

            <div className="welcome-actions">
              <button
                type="button"
                className="primary-dashboard-button"
                onClick={() => navigate("/book-parcel")}
              >
                Book a Parcel <span>→</span>
              </button>

              <button
                type="button"
                className="text-dashboard-button"
                onClick={() => navigate("/track-parcel")}
              >
                Track Shipment
              </button>
            </div>
          </div>

          <div className="welcome-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-package">▣</div>
            <span className="art-star star-one">✦</span>
            <span className="art-star star-two">✧</span>
            <span className="art-caption">DELIVERING TRUST SINCE 2006</span>
          </div>

          <div className="welcome-bottom-label">
            SS ENTERPRISES · YOUR TRUSTED COURIER PARTNER
          </div>
        </section>

        {/* STATISTICS */}

        <section className="dashboard-stats-section">
          <div className="dashboard-section-heading">
            <div>
              <span className="section-overline">YOUR ACCOUNT</span>
              <h2>Shipment Overview</h2>
              <p>Everything about your courier activity, in one place.</p>
            </div>

            <span className="live-indicator">
              <i />
              LIVE SUMMARY
            </span>
          </div>

          <div className="dashboard-stats">
            {stats.map((stat, index) => (
              <div
                className="dashboard-stat-card"
                key={stat.title}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`dashboard-stat-icon ${stat.color}`}>
                  {stat.icon}
                </div>

                <div className="dashboard-stat-info">
                  <span>{stat.title}</span>
                  <strong>{stat.value}</strong>
                  <small>{stat.note}</small>
                </div>

                <span className="stat-card-decoration">✦</span>
              </div>
            ))}
          </div>
        </section>

        {/* RECENT BOOKINGS */}

        <section className="dashboard-panel bookings-panel">
          <div className="dashboard-panel-heading">
            <div>
              <span className="section-overline">YOUR PARCEL HISTORY</span>
              <h2>Recent Shipments</h2>
              <p>Keep an eye on your latest bookings.</p>
            </div>

            <button
              type="button"
              className="dashboard-view-all"
              onClick={() => navigate("/my-booking")}
            >
              View All Bookings <span>→</span>
            </button>
          </div>

          {loading ? (
            <div className="dashboard-empty-state">
              <div className="empty-state-symbol">◌</div>
              <h3>Loading your shipments</h3>
              <p>Please wait while we fetch your booking records.</p>
            </div>
          ) : error ? (
            <div className="dashboard-empty-state">
              <div className="empty-state-symbol">!</div>
              <h3>Unable to load bookings</h3>
              <p>{error}</p>
              <button
                type="button"
                className="dashboard-retry-button"
                onClick={fetchBookings}
              >
                Try Again
              </button>
            </div>
          ) : recentBookings.length === 0 ? (
            <div className="dashboard-empty-state">
              <div className="empty-state-symbol">▣</div>
              <h3>Your first shipment starts here</h3>
              <p>
                You haven't booked a parcel yet. Your shipments
                will appear here once you make your first booking.
              </p>
              <button
                type="button"
                className="dashboard-retry-button"
                onClick={() => navigate("/book-parcel")}
              >
                + Book Your First Parcel
              </button>
            </div>
          ) : (
            <div className="dashboard-booking-list">
              {recentBookings.map((booking, index) => {
                const reference =
                  booking.trackingNumber ||
                  booking.awbNumber ||
                  booking.bookingId ||
                  "Reference unavailable";

                const receiver =
                  booking.receiverName ||
                  booking.receiver ||
                  booking.senderName ||
                  "Courier shipment";

                const amount = booking.price ?? booking.amount ?? 0;

                return (
                  <div
                    className="dashboard-booking-row"
                    key={booking._id || booking.id || index}
                  >
                    <div className="booking-package-icon">▣</div>

                    <div className="dashboard-booking-info">
                      <strong>{reference}</strong>
                      <span>{receiver}</span>
                    </div>

                    <div className="dashboard-booking-meta">
                      <span
                        className={`dashboard-booking-status ${getStatusClass(
                          booking.status
                        )}`}
                      >
                        {booking.status || "Pending"}
                      </span>
                      <strong>₹{amount}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* QUICK ACTIONS */}

        <section className="dashboard-quick-section">
          <div className="dashboard-section-heading">
            <div>
              <span className="section-overline">MADE FOR YOUR CONVENIENCE</span>
              <h2>What would you like to do?</h2>
              <p>Access your most-used services quickly.</p>
            </div>
          </div>

          <div className="dashboard-action-list">
            {actions.map((action) => (
              <button
                type="button"
                className="dashboard-action"
                key={action.title}
                onClick={() => navigate(action.path)}
              >
                <span className={`dashboard-action-icon ${action.color}`}>
                  {action.icon}
                </span>

                <span className="dashboard-action-text">
                  <strong>{action.title}</strong>
                  <small>{action.description}</small>
                </span>

                <span className="dashboard-action-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        {/* SUPPORT */}

        <section className="dashboard-support">
          <div className="support-emblem">✦</div>

          <div className="support-copy">
            <span>WE'RE HERE FOR YOU</span>
            <h3>Need help with a delivery?</h3>
            <p>
              Our team is ready to help with your courier enquiries.
              Your trust means everything to us.
            </p>
          </div>

          <div className="support-promise">
            CARE IN EVERY DELIVERY
          </div>
        </section>

        <Footer />

      </main>
    </div>
  );
}

export default CustomerDashboard;

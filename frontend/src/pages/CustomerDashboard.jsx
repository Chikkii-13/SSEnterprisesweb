
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerDashboard.css";
import Footer from "../components/Footer";

const API_URL = "http://127.0.0.1:5000/api/parcels";

function CustomerDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("ssCurrentUser") || "null"
  );

  const token = localStorage.getItem("ssToken");

  const customerName =
    user?.fullName || user?.name || "Customer";

  const firstName = customerName.split(" ")[0];

  // FETCH CUSTOMER BOOKINGS
  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        setBookings([]);
        setError("Please login to view your bookings.");
        return;
      }

      const response = await fetch(
        `${API_URL}/my-bookings`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          },
          cache: "no-store"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch bookings."
        );
      }

      const customerBookings = Array.isArray(data)
        ? data
        : Array.isArray(data.bookings)
        ? data.bookings
        : [];

      setBookings(customerBookings);

      console.log(
        "Customer dashboard bookings:",
        customerBookings
      );

    } catch (err) {
      console.error("Dashboard booking error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();

    const handleFocus = () => {
      fetchBookings();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [fetchBookings]);

  // DYNAMIC STATISTICS
  const totalBookings = bookings.length;

  const inTransit = bookings.filter(
    booking =>
      booking.status?.toLowerCase() === "in transit"
  ).length;

  const delivered = bookings.filter(
    booking =>
      booking.status?.toLowerCase() === "delivered"
  ).length;

  const pendingPayments = bookings
    .filter(booking => {
      const paymentStatus = (
        booking.paymentStatus || booking.payment || "Pending"
      ).toLowerCase();

      return !["paid", "completed", "success"].includes(
        paymentStatus
      );
    })
    .reduce(
      (total, booking) =>
        total + Number(booking.price || booking.amount || 0),
      0
    );

  const stats = [
    {
      icon: "📦",
      title: "Total Bookings",
      value: totalBookings,
      note: "All parcel bookings",
      color: "stat-brown"
    },
    {
      icon: "🚚",
      title: "In Transit",
      value: inTransit,
      note: "Currently on the way",
      color: "stat-orange"
    },
    {
      icon: "✓",
      title: "Delivered",
      value: delivered,
      note: "Successfully delivered",
      color: "stat-green"
    },
    {
      icon: "₹",
      title: "Pending Payments",
      value: `₹${pendingPayments}`,
      note: "Outstanding amount",
      color: "stat-gold"
    }
  ];

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  const formatDate = date => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusClass = status => {
    const value = (status || "").toLowerCase();

    if (value === "delivered") return "delivered";
    if (value.includes("cancel")) return "cancelled";

    if (
      value.includes("transit") ||
      value.includes("delivery") ||
      value.includes("picked")
    ) {
      return "transit";
    }

    return "pending";
  };

  // LATEST THREE BOOKINGS
  const recentBookings = bookings.slice(0, 3);

  return (
    <div className="customer-dashboard">

      {/* TOP HEADER */}

      <header className="customer-header">

        <div className="header-title">
          <span className="header-eyebrow">
            CUSTOMER PORTAL
          </span>

          <h1>Dashboard</h1>

          <p>Manage your shipments and deliveries.</p>
        </div>

        <div className="header-right">

          <div className="date-display">
            <span>📅</span>
            {today}
          </div>

          <div
            className="customer-profile"
            onClick={() => navigate("/profile")}
          >
            <div className="profile-circle">
              {customerName.charAt(0).toUpperCase()}
            </div>

            <div className="profile-info">
              <h4>{customerName}</h4>
              <span>Customer Account</span>
            </div>

            <span className="profile-arrow">⌄</span>
          </div>

        </div>

      </header>

      {/* WELCOME BANNER */}

      <section className="welcome-banner">

        <div className="welcome-content">

          <span className="welcome-label">
            WELCOME BACK, {firstName.toUpperCase()}!
          </span>

          <h2>
            Your parcels,<br />
            our responsibility.
          </h2>

          <p>
            Book shipments, track deliveries and manage
            your courier services with ease.
          </p>

          <button
            className="welcome-button"
            onClick={() => navigate("/book-parcel")}
          >
            Book a Shipment <span>→</span>
          </button>

        </div>

        <div className="welcome-decoration">

          <div className="decoration-circle">
            <span>📦</span>
          </div>

          <div className="decoration-small">✦</div>
          <div className="decoration-line"></div>

          <p>DELIVERING TRUST, EVERY MILE.</p>

        </div>

      </section>

      {/* STATISTICS */}

      <section className="stats-section">

        <div className="section-heading">
          <div>
            <h2>Shipment Overview</h2>
            <p>Your courier activity at a glance</p>
          </div>

          <button
            className="dashboard-refresh"
            onClick={fetchBookings}
            disabled={loading}
          >
            ↻ Refresh
          </button>
        </div>

        <div className="dashboard-stats">

          {stats.map((stat, index) => (

            <div className="stat-card" key={index}>

              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>

              <div className="stat-details">
                <p>{stat.title}</p>

                <h2>
                  {loading ? "..." : stat.value}
                </h2>

                <span>{stat.note}</span>
              </div>

            </div>

          ))}

        </div>

      </section>

      {/* MAIN DASHBOARD CONTENT */}

      <section className="dashboard-content">

        {/* QUICK ACTIONS */}

        <div className="quick-actions">

          <div className="section-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Everything you need in one place</p>
            </div>
          </div>

          <div className="action-grid">

            {[
              {
                icon: "＋",
                title: "Book a Parcel",
                description: "Create a new courier shipment",
                path: "/book-parcel",
                className: "action-brown"
              },
              {
                icon: "⌕",
                title: "Track Parcel",
                description: "Check your shipment status",
                path: "/track-parcel",
                className: "action-orange"
              },
              {
                icon: "₹",
                title: "View Rate Card",
                description: "Explore courier charges",
                path: "/rate-card",
                className: "action-gold"
              },
              {
                icon: "▤",
                title: "My Bookings",
                description: "View all your parcel bookings",
                path: "/my-booking",
                className: "action-green"
              }
            ].map((action, index) => (

              <button
                className="action-card"
                key={index}
                onClick={() => navigate(action.path)}
              >

                <div className={`action-icon ${action.className}`}>
                  {action.icon}
                </div>

                <h3>{action.title}</h3>

                <p>{action.description}</p>

                <span className="action-arrow">→</span>

              </button>

            ))}

          </div>

        </div>

        {/* RECENT BOOKINGS */}

        <div className="recent-bookings">

          <div className="section-heading booking-heading">

            <div>
              <h2>Recent Bookings</h2>
              <p>Keep track of your latest shipments</p>
            </div>

            <button
              className="view-all-button"
              onClick={() => navigate("/my-booking")}
            >
              View All →
            </button>

          </div>

          <div className="recent-booking-content">

            {loading ? (

              <div className="empty-bookings">
                <h3>Loading bookings...</h3>
                <p>Retrieving your shipment records.</p>
              </div>

            ) : error ? (

              <div className="empty-bookings">
                <h3>Unable to load bookings</h3>
                <p>{error}</p>

                <button
                  className="empty-book-button"
                  onClick={fetchBookings}
                >
                  Try Again
                </button>
              </div>

            ) : recentBookings.length > 0 ? (

              recentBookings.map(booking => (

                <div
                  className="recent-booking-card"
                  key={booking._id || booking.bookingId}
                  onClick={() => navigate("/my-booking")}
                >

                  <div className="recent-booking-icon">
                    📦
                  </div>

                  <div className="recent-booking-info">

                    <h3>
                      {booking.bookingId || "Parcel Booking"}
                    </h3>

                    <p>
                      {booking.receiverName || "Receiver"} ·{" "}
                      {booking.destinationCity || "Destination"}
                    </p>

                    <span>
                      {formatDate(
                        booking.bookingDate || booking.createdAt
                      )}
                    </span>

                  </div>

                  <span
                    className={`recent-booking-status ${getStatusClass(
                      booking.status
                    )}`}
                  >
                    {booking.status || "Booking Requested"}
                  </span>

                </div>

              ))

            ) : (

              <div className="empty-bookings">

                <div className="empty-icon">📭</div>

                <h3>No bookings yet</h3>

                <p>
                  Your recent courier bookings will appear here
                  once you book your first parcel.
                </p>

                <button
                  onClick={() => navigate("/book-parcel")}
                  className="empty-book-button"
                >
                  + Book Your First Parcel
                </button>

              </div>

            )}

          </div>

        </div>

      </section>

      {/* SUPPORT BANNER */}

      <section className="support-banner">

        <div className="support-icon">☎</div>

        <div>
          <h3>Need assistance with your shipment?</h3>
          <p>
            Contact SS Enterprises for courier-related support.
          </p>
        </div>

        <div className="support-tag">
          WE ARE HERE TO HELP
        </div>

      </section>

      <Footer />

    </div>
  );
}

export default CustomerDashboard;

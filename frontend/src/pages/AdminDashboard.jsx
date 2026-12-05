
import React, { useEffect, useMemo, useState } from "react";
import "./AdminDashboard.css";
import PODManagement from "./PODManagement";
import Footer from "../components/Footer";

function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function AdminDashboard() {
  const [bookings, setBookings] = useState(() => readStorage("ssBookings"));
  const [pods, setPods] = useState(() => readStorage("ssPODs"));

  useEffect(() => {
    const refreshData = () => {
      setBookings(readStorage("ssBookings"));
      setPods(readStorage("ssPODs"));
    };

    window.addEventListener("storage", refreshData);
    window.addEventListener("ssDataUpdated", refreshData);

    return () => {
      window.removeEventListener("storage", refreshData);
      window.removeEventListener("ssDataUpdated", refreshData);
    };
  }, []);

  const stats = useMemo(() => {
    const delivered = bookings.filter(
      (booking) =>
        String(booking.status || "").toLowerCase() === "delivered"
    ).length;

    const inTransit = bookings.filter((booking) =>
      String(booking.status || "").toLowerCase().includes("transit")
    ).length;

    const pending = bookings.filter((booking) => {
      const status = String(booking.status || "").toLowerCase();
      return (
        status.includes("pending") ||
        status.includes("requested") ||
        status.includes("booked")
      );
    }).length;

    const revenue = bookings.reduce(
      (total, booking) =>
        total + Number(booking.amount || booking.price || 0),
      0
    );

    return {
      total: bookings.length,
      delivered,
      inTransit,
      pending,
      revenue
    };
  }, [bookings]);

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort((a, b) => {
        const dateA = new Date(a.bookingDate || a.date || 0).getTime();
        const dateB = new Date(b.bookingDate || b.date || 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 6);
  }, [bookings]);

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("deliver")) return "status-delivered";
    if (value.includes("transit")) return "status-transit";
    if (value.includes("cancel") || value.includes("return")) {
      return "status-cancelled";
    }

    return "status-pending";
  };

  return (
    <div className="admin-dashboard-page">

      {/* HEADER */}
      <header className="admin-welcome-header">
        <div>
          <span className="admin-eyebrow">
            SS ENTERPRISES / OWNER PANEL
          </span>

          <h1>Admin Dashboard</h1>

          <p>
            Manage your courier bookings, business activity and POD records
            from one place.
          </p>
        </div>

        <div className="admin-date-card">
          <span className="admin-date-icon">◷</span>
          <div>
            <small>Today</small>
            <strong>
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
              })}
            </strong>
          </div>
        </div>
      </header>

      {/* BRAND BANNER */}
      <section className="admin-hero-banner">
        <div className="admin-hero-content">
          <span className="admin-hero-tag">WELCOME TO YOUR BUSINESS PANEL</span>

          <h2>
            SS ENTERPRISES
            <span>SHRAVAANI EXPRESS SERVICES</span>
          </h2>

          <p>
            Every shipment matters. Keep your bookings organised and your
            business records up to date.
          </p>
        </div>

        <div className="admin-hero-monogram">SS</div>

        <div className="admin-hero-decoration decoration-one" />
        <div className="admin-hero-decoration decoration-two" />
      </section>

      {/* STATISTICS */}
      <section className="admin-stats-grid">

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon">▤</span>
            <span className="admin-stat-caption">ALL TIME</span>
          </div>
          <p>Total Bookings</p>
          <h2>{stats.total}</h2>
          <small>Customer parcel bookings</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon green">✓</span>
            <span className="admin-stat-caption">COMPLETED</span>
          </div>
          <p>Delivered</p>
          <h2>{stats.delivered}</h2>
          <small>Successfully delivered bookings</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon blue">➜</span>
            <span className="admin-stat-caption">ON THE WAY</span>
          </div>
          <p>In Transit</p>
          <h2>{stats.inTransit}</h2>
          <small>Shipments currently in transit</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon orange">◷</span>
            <span className="admin-stat-caption">ACTION NEEDED</span>
          </div>
          <p>Pending</p>
          <h2>{stats.pending}</h2>
          <small>Bookings awaiting completion</small>
        </div>

      </section>

      {/* BUSINESS OVERVIEW */}
      <section className="admin-overview-grid">

        <div className="admin-overview-card">
          <div className="admin-section-heading">
            <div>
              <span className="admin-section-eyebrow">BUSINESS ACTIVITY</span>
              <h2>Shipment Overview</h2>
            </div>
            <span className="admin-overview-symbol">▥</span>
          </div>

          <div className="admin-progress-item">
            <div>
              <span>Delivered</span>
              <strong>{stats.delivered}</strong>
            </div>
            <div className="admin-progress-track">
              <div
                className="admin-progress-fill delivered-fill"
                style={{
                  width: `${stats.total ? (stats.delivered / stats.total) * 100 : 0}%`
                }}
              />
            </div>
          </div>

          <div className="admin-progress-item">
            <div>
              <span>In Transit</span>
              <strong>{stats.inTransit}</strong>
            </div>
            <div className="admin-progress-track">
              <div
                className="admin-progress-fill transit-fill"
                style={{
                  width: `${stats.total ? (stats.inTransit / stats.total) * 100 : 0}%`
                }}
              />
            </div>
          </div>

          <div className="admin-progress-item">
            <div>
              <span>Pending</span>
              <strong>{stats.pending}</strong>
            </div>
            <div className="admin-progress-track">
              <div
                className="admin-progress-fill pending-fill"
                style={{
                  width: `${stats.total ? (stats.pending / stats.total) * 100 : 0}%`
                }}
              />
            </div>
          </div>

          <p className="admin-overview-note">
            Overview is calculated from the bookings currently saved in your
            system.
          </p>
        </div>

        <div className="admin-revenue-card">
          <span className="admin-section-eyebrow">BOOKING VALUE</span>
          <div className="admin-revenue-icon">₹</div>
          <h2>₹{stats.revenue.toLocaleString("en-IN")}</h2>
          <p>Total value recorded across customer bookings</p>

          <div className="admin-revenue-bottom">
            <span>MANAGED BY</span>
            <strong>SS ENTERPRISES</strong>
          </div>
        </div>

      </section>

      {/* RECENT BOOKINGS */}
      <section className="admin-recent-panel">
        <div className="admin-section-heading">
          <div>
            <span className="admin-section-eyebrow">CUSTOMER ACTIVITY</span>
            <h2>Recent Bookings</h2>
            <p>Latest parcel bookings received from customers.</p>
          </div>

          <span className="admin-count-label">
            {bookings.length} TOTAL
          </span>
        </div>

        <div className="admin-table-container">
          <table className="admin-booking-table">
            <thead>
              <tr>
                <th>BOOKING ID</th>
                <th>RECEIVER</th>
                <th>DESTINATION</th>
                <th>BOOKING DATE</th>
                <th>WEIGHT</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {recentBookings.length > 0 ? (
                recentBookings.map((booking, index) => (
                  <tr key={booking.id || booking.awb || index}>
                    <td className="admin-booking-id">
                      {booking.awb || booking.id || "—"}
                    </td>
                    <td>{booking.receiverName || booking.receiver || "—"}</td>
                    <td>
                      {booking.destinationCity || booking.destination || "—"}
                    </td>
                    <td>
                      {formatDate(booking.bookingDate || booking.date)}
                    </td>
                    <td>{booking.weight || "—"}</td>
                    <td>
                      ₹{Number(
                        booking.amount || booking.price || 0
                      ).toLocaleString("en-IN")}
                    </td>
                    <td>
                      <span
                        className={`admin-status ${getStatusClass(booking.status)}`}
                      >
                        {booking.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="admin-empty-row">
                    No customer bookings available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* POD REGISTER AND EXCEL GENERATOR */}
      <section className="admin-pod-section">
        <div className="admin-pod-intro">
          <span className="admin-section-eyebrow">RECORD MANAGEMENT</span>
          <h2>Manual POD Register</h2>
          <p>
            Enter your POD details manually, maintain your records and generate
            daily or monthly Excel reports.
          </p>
        </div>

        <PODManagement />
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default AdminDashboard;

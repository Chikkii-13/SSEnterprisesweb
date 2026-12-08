
import React, { useCallback, useEffect, useMemo, useState } from "react";
import "./AdminDashboard.css";
import PODManagement from "./PODManagement";
import Footer from "../components/Footer";

const API_URL = "http://127.0.0.1:5000/api";

const STATUS_OPTIONS = [
  "Booking Requested",
  "Confirmed",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
  "Cancelled"
];

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [customerSearch, setCustomerSearch] = useState("");
  const [bookingSearch, setBookingSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [updatingBooking, setUpdatingBooking] = useState("");

  // FETCH BOOKINGS AND CUSTOMERS

  const fetchDashboardData = useCallback(async () => {
    const token = localStorage.getItem("ssToken");

    if (!token) {
      setErrorMessage("Please login again as administrator.");
      setLoading(false);
      return;
    }

    try {
      setErrorMessage("");

      const headers = {
        Authorization: `Bearer ${token}`,
        "Cache-Control": "no-cache"
      };

      const [bookingResponse, customerResponse] = await Promise.all([
        fetch(`${API_URL}/parcels/all`, {
          method: "GET",
          headers,
          cache: "no-store"
        }),

        fetch(`${API_URL}/auth/customers`, {
          method: "GET",
          headers,
          cache: "no-store"
        })
      ]);

      const bookingData = await bookingResponse.json();
      const customerData = await customerResponse.json();

      if (!bookingResponse.ok) {
        throw new Error(
          bookingData.message || "Unable to load parcel bookings."
        );
      }

      if (!customerResponse.ok) {
        throw new Error(
          customerData.message || "Unable to load registered customers."
        );
      }

      setBookings(
        Array.isArray(bookingData.bookings)
          ? bookingData.bookings
          : []
      );

      setCustomers(
        Array.isArray(customerData.customers)
          ? customerData.customers
          : []
      );

    } catch (error) {
      console.error("Admin dashboard fetch error:", error);
      setErrorMessage(error.message || "Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();

    const handleFocus = () => {
      fetchDashboardData();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [fetchDashboardData]);

  // DASHBOARD STATISTICS

  const stats = useMemo(() => {
    const delivered = bookings.filter(
      booking => booking.status === "Delivered"
    ).length;

    const inTransit = bookings.filter(
      booking =>
        ["Picked Up", "In Transit", "Out for Delivery"].includes(
          booking.status
        )
    ).length;

    const pending = bookings.filter(
      booking =>
        ["Booking Requested", "Confirmed"].includes(booking.status)
    ).length;

    const revenue = bookings.reduce(
      (total, booking) => total + Number(booking.price || 0),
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

  // RECENT BOOKINGS

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort(
        (a, b) =>
          new Date(b.bookingDate || 0) -
          new Date(a.bookingDate || 0)
      )
      .slice(0, 6);
  }, [bookings]);

  // SEARCH ALL BOOKINGS

  const filteredBookings = useMemo(() => {
    const search = bookingSearch.toLowerCase().trim();

    if (!search) return bookings;

    return bookings.filter(booking =>
      [
        booking.bookingId,
        booking.senderName,
        booking.receiverName,
        booking.destinationCity,
        booking.senderCity,
        booking.pickupAddress,
        booking.deliveryAddress,
        booking.senderPin,
        booking.destinationPin,
        booking.senderMobile,
        booking.receiverMobile,
        booking.customerEmail
      ].some(value =>
        String(value || "").toLowerCase().includes(search)
      )
    );
  }, [bookings, bookingSearch]);

  // SEARCH CUSTOMERS

  const filteredCustomers = useMemo(() => {
    const search = customerSearch.toLowerCase().trim();

    return customers.filter(customer =>
      [
        customer.fullName,
        customer.email,
        customer.mobile,
        customer.emergencyContact
      ].some(value =>
        String(value || "").toLowerCase().includes(search)
      )
    );
  }, [customers, customerSearch]);

  // CUSTOMER BOOKING COUNT

  const getCustomerBookings = email => {
    return bookings.filter(
      booking =>
        (booking.customerEmail || "").toLowerCase() ===
        (email || "").toLowerCase()
    ).length;
  };

  // FORMAT PICKUP ADDRESS

  const getPickupAddress = booking => {
    return [
      booking.pickupAddress,
      booking.senderCity,
      booking.senderPin
    ].filter(Boolean).join(", ") || "Address not available";
  };

  // FORMAT DELIVERY ADDRESS

  const getDeliveryAddress = booking => {
    return [
      booking.deliveryAddress,
      booking.destinationCity,
      booking.destinationCountry,
      booking.destinationPin
    ].filter(Boolean).join(", ") || "Address not available";
  };

  // UPDATE BOOKING STATUS

  const handleStatusChange = async (booking, newStatus) => {
    if (!booking._id || !newStatus) return;

    const token = localStorage.getItem("ssToken");

    try {
      setUpdatingBooking(booking._id);

      const response = await fetch(
        `${API_URL}/parcels/${booking._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            status: newStatus
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update booking status.");
      }

      setBookings(previous =>
        previous.map(item =>
          item._id === booking._id
            ? { ...item, status: newStatus }
            : item
        )
      );

      alert("Booking status updated successfully!");

    } catch (error) {
      console.error("Status update error:", error);
      alert(error.message || "Unable to update booking status.");
    } finally {
      setUpdatingBooking("");
    }
  };

  // DEACTIVATE CUSTOMER

  const handleDeleteCustomer = async customer => {
    const confirmDelete = window.confirm(
      `Are you sure you want to deactivate ${customer.fullName}'s account? Their booking history will be retained.`
    );

    if (!confirmDelete) return;

    const token = localStorage.getItem("ssToken");

    try {
      const response = await fetch(
        `${API_URL}/auth/customers/${customer._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to deactivate customer.");
      }

      setCustomers(previous =>
        previous.filter(item => item._id !== customer._id)
      );

      alert("Customer account deactivated successfully.");

    } catch (error) {
      console.error("Customer deactivation error:", error);
      alert(error.message || "Unable to deactivate customer.");
    }
  };

  // FORMAT DATE

  const formatDate = value => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // STATUS DESIGN

  const getStatusClass = status => {
    const value = String(status || "").toLowerCase();

    if (value.includes("deliver")) return "status-delivered";

    if (value.includes("transit") || value.includes("picked")) {
      return "status-transit";
    }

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
            Manage customers, parcel bookings, business activity and POD records.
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

      {/* ERROR MESSAGE */}

      {errorMessage && (
        <div className="admin-error-message">
          {errorMessage}
          <button type="button" onClick={fetchDashboardData}>
            Retry
          </button>
        </div>
      )}


      {/* BRAND BANNER */}

      <section className="admin-hero-banner">
        <div className="admin-hero-content">
          <span className="admin-hero-tag">
            WELCOME TO YOUR BUSINESS PANEL
          </span>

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

          {[
            { label: "Delivered", value: stats.delivered, className: "delivered-fill" },
            { label: "In Transit", value: stats.inTransit, className: "transit-fill" },
            { label: "Pending", value: stats.pending, className: "pending-fill" }
          ].map(item => (
            <div className="admin-progress-item" key={item.label}>
              <div>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
              <div className="admin-progress-track">
                <div
                  className={`admin-progress-fill ${item.className}`}
                  style={{
                    width: `${stats.total ? (item.value / stats.total) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
          ))}

          <p className="admin-overview-note">
            Overview is calculated from your MongoDB bookings.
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
                <th>PICKUP ADDRESS</th>
                <th>DELIVERY ADDRESS</th>
                <th>BOOKING DATE</th>
                <th>WEIGHT</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {recentBookings.length ? recentBookings.map(booking => (
                <tr key={booking._id}>
                  <td className="admin-booking-id">
                    {booking.bookingId || "—"}
                  </td>

                  <td>{booking.receiverName || "—"}</td>

                  <td style={{ minWidth: "220px", maxWidth: "280px", whiteSpace: "normal" }}>
                    {getPickupAddress(booking)}
                  </td>

                  <td style={{ minWidth: "220px", maxWidth: "280px", whiteSpace: "normal" }}>
                    {getDeliveryAddress(booking)}
                  </td>

                  <td>{formatDate(booking.bookingDate)}</td>
                  <td>{booking.weight || "—"} KG</td>

                  <td>
                    ₹{Number(booking.price || 0).toLocaleString("en-IN")}
                  </td>

                  <td>
                    <span className={`admin-status ${getStatusClass(booking.status)}`}>
                      {booking.status || "Booking Requested"}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="8" className="admin-empty-row">
                    {loading ? "Loading bookings..." : "No customer bookings available yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ALL PARCEL BOOKINGS */}

      <section className="admin-customers-panel">
        <div className="admin-section-heading">
          <div>
            <span className="admin-section-eyebrow">SHIPMENT MANAGEMENT</span>
            <h2>All Parcel Bookings</h2>
            <p>View sender and receiver addresses and update booking status.</p>
          </div>

          <span className="admin-count-label">
            {bookings.length} BOOKINGS
          </span>
        </div>

        <div className="admin-customer-search">
          <input
            type="text"
            placeholder="Search booking ID, name, mobile, address or destination..."
            value={bookingSearch}
            onChange={e => setBookingSearch(e.target.value)}
          />
        </div>

        <div className="admin-table-container">
          <table className="admin-booking-table">
            <thead>
              <tr>
                <th>BOOKING ID</th>
                <th>SENDER</th>
                <th>SENDER MOBILE</th>
                <th>PICKUP ADDRESS</th>
                <th>RECEIVER</th>
                <th>RECEIVER MOBILE</th>
                <th>DELIVERY ADDRESS</th>
                <th>DATE</th>
                <th>WEIGHT</th>
                <th>UPDATE STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.length ? filteredBookings.map(booking => (
                <tr key={booking._id}>
                  <td className="admin-booking-id">
                    {booking.bookingId || "—"}
                  </td>

                  <td>{booking.senderName || "—"}</td>

                  <td>{booking.senderMobile || "—"}</td>

                  <td style={{ minWidth: "220px", maxWidth: "280px", whiteSpace: "normal" }}>
                    {getPickupAddress(booking)}
                  </td>

                  <td>{booking.receiverName || "—"}</td>

                  <td>{booking.receiverMobile || "—"}</td>

                  <td style={{ minWidth: "220px", maxWidth: "280px", whiteSpace: "normal" }}>
                    {getDeliveryAddress(booking)}
                  </td>

                  <td>{formatDate(booking.bookingDate)}</td>

                  <td>{booking.weight || "—"} KG</td>

                  <td>
                    <select
                      value={booking.status || "Booking Requested"}
                      disabled={updatingBooking === booking._id}
                      onChange={e =>
                        handleStatusChange(booking, e.target.value)
                      }
                      aria-label={`Update status for ${booking.bookingId}`}
                    >
                      {STATUS_OPTIONS.map(status => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingBooking === booking._id && (
                      <small>Updating...</small>
                    )}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="10" className="admin-empty-row">
                    {loading ? "Loading bookings..." : "No matching parcel bookings found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* MANAGE CUSTOMERS */}

      <section className="admin-customers-panel">
        <div className="admin-section-heading">
          <div>
            <span className="admin-section-eyebrow">CUSTOMER MANAGEMENT</span>
            <h2>Manage Customers</h2>
            <p>View registered customers, booking activity and deactivate accounts.</p>
          </div>

          <span className="admin-count-label">
            {customers.length} CUSTOMERS
          </span>
        </div>

        <div className="admin-customer-search">
          <input
            type="text"
            placeholder="Search by customer name, email or mobile..."
            value={customerSearch}
            onChange={e => setCustomerSearch(e.target.value)}
          />
        </div>

        <div className="admin-table-container">
          <table className="admin-booking-table">
            <thead>
              <tr>
                <th>CUSTOMER NAME</th>
                <th>EMAIL ADDRESS</th>
                <th>MOBILE NUMBER</th>
                <th>EMERGENCY CONTACT</th>
                <th>TOTAL BOOKINGS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length ? filteredCustomers.map(customer => (
                <tr key={customer._id}>
                  <td className="admin-customer-name">
                    {customer.fullName || "—"}
                  </td>

                  <td>{customer.email || "—"}</td>
                  <td>{customer.mobile || "—"}</td>
                  <td>{customer.emergencyContact || "—"}</td>

                  <td>
                    <span className="admin-customer-booking-count">
                      {getCustomerBookings(customer.email)}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="admin-delete-customer"
                      onClick={() => handleDeleteCustomer(customer)}
                    >
                      Deactivate Customer
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="admin-empty-row">
                    {loading
                      ? "Loading customers..."
                      : customerSearch
                        ? "No matching customers found."
                        : "No registered customers available yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* POD REGISTER */}

      <section className="admin-pod-section">
        <div className="admin-pod-intro">
          <span className="admin-section-eyebrow">RECORD MANAGEMENT</span>
          <h2>Manual POD Register</h2>
          <p>
            Enter POD details manually, maintain records and generate
            daily or monthly Excel reports.
          </p>
        </div>

        <PODManagement />
      </section>

      <Footer />
    </div>
  );
}

export default AdminDashboard;

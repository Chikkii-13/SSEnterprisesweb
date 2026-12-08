
import React, { useCallback, useEffect, useState } from "react";
import "./MyBooking.css";
import Footer from "../components/Footer";

const API_URL = "http://127.0.0.1:5000/api/parcels";

const STATUS_OPTIONS = [
  "Booking Requested",
  "Confirmed",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
  "Cancelled"
];

function MyBooking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("ssCurrentUser") || "null");
  const isAdmin = user?.role === "admin";

  // FETCH LATEST BOOKINGS FROM MONGODB
  const fetchBookings = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      setError("");

      const token = localStorage.getItem("ssToken");

      if (!token) {
        throw new Error("Please login to view bookings.");
      }

      const endpoint = isAdmin
        ? `${API_URL}/all`
        : `${API_URL}/my-bookings`;

      const response = await fetch(endpoint, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Cache-Control": "no-cache"
        },
        cache: "no-store"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load bookings.");
      }

      const latestBookings = Array.isArray(data)
        ? data
        : Array.isArray(data.bookings)
        ? data.bookings
        : [];

      setBookings(latestBookings);

    } catch (err) {
      console.error("Booking fetch error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAdmin]);

  // INITIAL LOAD + AUTOMATIC REFRESH
  useEffect(() => {
    fetchBookings();

    const handleFocus = () => {
      fetchBookings(false);
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchBookings(false);
      }
    };

    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [fetchBookings]);

  // ADMIN STATUS UPDATE
  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      const token = localStorage.getItem("ssToken");

      if (!token) {
        throw new Error("Please login again.");
      }

      setUpdatingId(bookingId);

      const response = await fetch(`${API_URL}/${bookingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update booking.");
      }

      await fetchBookings(false);
      alert("Booking status updated successfully!");

    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // ADMIN DELETE BOOKING
  const handleDelete = async booking => {
    const confirmed = window.confirm(
      `Are you sure you want to delete booking ${booking.bookingId || booking._id}?`
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("ssToken");

      const response = await fetch(`${API_URL}/${booking._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete booking.");
      }

      setBookings(previous =>
        previous.filter(item => item._id !== booking._id)
      );

      alert("Booking deleted successfully!");

    } catch (err) {
      alert(err.message);
    }
  };

  const formatDate = date => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const formatAmount = amount => {
    if (amount === undefined || amount === null) return "—";
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  };

  const totalBookings = bookings.length;

  // COUNT ALL ACTIVE SHIPMENTS
  const inTransit = bookings.filter(booking => {
    const status = String(booking.status || "").toLowerCase();

    return [
      "picked up",
      "in transit",
      "out for delivery"
    ].includes(status);
  }).length;

  const delivered = bookings.filter(
    booking =>
      String(booking.status || "").toLowerCase() === "delivered"
  ).length;

  const getStatusClass = (status = "") => {
    const value = status.toLowerCase();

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

  return (
    <div className="mybooking-page">

      {/* HEADER */}
      <div className="booking-header">
        <div className="booking-heading-content">
          <span className="booking-eyebrow">
            <span className="eyebrow-line"></span>
            {isAdmin ? "OWNER / SHIPMENT MANAGEMENT" : "SHIPMENT MANAGEMENT"}
          </span>

          <h1>
            {isAdmin ? (
              <>All <span>Bookings</span></>
            ) : (
              <>My <span>Bookings</span></>
            )}
          </h1>

          <p>
            {isAdmin
              ? "Manage and monitor every customer shipment."
              : "Every shipment, every destination, all organised in one place."}
          </p>
        </div>

        <div className="booking-header-right">
          <div className="booking-total">
            <div className="total-icon">▤</div>
            <div>
              <strong>{totalBookings}</strong>
              <span>Total Shipments</span>
            </div>
          </div>
        </div>
      </div>

      {isAdmin && (
        <div className="owner-access-note">
          <strong>Owner Access — Shravani</strong>
          <span>You are viewing bookings from all customers.</span>
        </div>
      )}

      {/* SUMMARY */}
      <div className="booking-summary">

        <div className="summary-card total-card">
          <div className="summary-top">
            <span className="summary-icon">▤</span>
            <span className="summary-caption">ALL TIME</span>
          </div>
          <div>
            <h2>{totalBookings}</h2>
            <span className="summary-title">Total Bookings</span>
            <p>Complete shipment history</p>
          </div>
        </div>

        <div className="summary-card transit-card">
          <div className="summary-top">
            <span className="summary-icon">↗</span>
            <span className="summary-caption">ON THE WAY</span>
          </div>
          <div>
            <h2>{inTransit}</h2>
            <span className="summary-title">In Transit</span>
            <p>Picked up, in transit and out for delivery</p>
          </div>
        </div>

        <div className="summary-card delivered-card">
          <div className="summary-top">
            <span className="summary-icon">✓</span>
            <span className="summary-caption">COMPLETED</span>
          </div>
          <div>
            <h2>{delivered}</h2>
            <span className="summary-title">Delivered</span>
            <p>Successfully completed shipments</p>
          </div>
        </div>

      </div>

      {/* BOOKING HISTORY */}
      <section className="booking-list">

        <div className="booking-list-header">
          <div>
            <span className="booking-section-label">
              {isAdmin ? "ALL CUSTOMER SHIPMENTS" : "YOUR SHIPMENTS"}
            </span>
            <h2>Booking History</h2>
            <p>
              {isAdmin
                ? "Review bookings and manage shipment progress."
                : "Review your parcel details, shipment progress and payments."}
            </p>
          </div>

          <div className="history-actions">
            <span className="history-count">
              {totalBookings} Records
            </span>

            <button
              type="button"
              className="booking-refresh-button"
              onClick={() => fetchBookings(false)}
              disabled={refreshing || loading}
            >
              {refreshing ? "Refreshing..." : "↻ Refresh"}
            </button>
          </div>
        </div>

        <div className="booking-list-content">

          {loading ? (
            <div className="empty-bookings">
              <h3>Loading bookings...</h3>
              <p>Please wait while we retrieve your shipment records.</p>
            </div>
          ) : error ? (
            <div className="empty-bookings">
              <h3>Unable to load bookings</h3>
              <p>{error}</p>
              <button
                className="booking-retry-button"
                onClick={() => fetchBookings()}
              >
                Try Again
              </button>
            </div>
          ) : bookings.length > 0 ? (
            bookings.map(booking => {
              const bookingStatus = booking.status || "Booking Requested";
              const bookingId = booking.bookingId || booking._id;
              const receiver = booking.receiverName || booking.receiver || "—";
              const destination = booking.destinationCity || booking.destination || "—";
              const weight = booking.weight ? `${booking.weight} kg` : "—";
              const amount = booking.price ?? booking.amount;

              return (
                <article className="booking-card" key={booking._id || bookingId}>

                  <div className="booking-card-top">
                    <div className="awb-info">
                      <div className="booking-label-row">
                        <span className="booking-label">AWB NUMBER</span>
                        <span className="booking-mini-dot"></span>
                        <span className="booking-date">
                          {formatDate(booking.bookingDate || booking.createdAt)}
                        </span>
                      </div>

                      <h3>{bookingId}</h3>

                      {isAdmin && (
                        <span className="admin-customer-email">
                          Customer: {booking.customerEmail || "—"}
                        </span>
                      )}
                    </div>

                    <div className="booking-badges">
                      <span className={`booking-status ${getStatusClass(bookingStatus)}`}>
                        <span className="status-dot"></span>
                        {bookingStatus}
                      </span>

                      <span className="payment-status unpaid">
                        ₹ {booking.paymentStatus || booking.payment || "Pending"}
                      </span>
                    </div>
                  </div>

                  <div className="booking-divider"></div>

                  <div className="booking-details">

                    <div className="booking-detail">
                      <span className="detail-icon">♙</span>
                      <div>
                        <span>RECEIVER</span>
                        <strong>{receiver}</strong>
                      </div>
                    </div>

                    <div className="booking-detail">
                      <span className="detail-icon">⌖</span>
                      <div>
                        <span>DESTINATION</span>
                        <strong>{destination}</strong>
                      </div>
                    </div>

                    <div className="booking-detail">
                      <span className="detail-icon">▣</span>
                      <div>
                        <span>PARCEL WEIGHT</span>
                        <strong>{weight}</strong>
                      </div>
                    </div>

                    <div className="booking-detail amount-detail">
                      <span className="detail-icon">₹</span>
                      <div>
                        <span>BOOKING AMOUNT</span>
                        <strong className="booking-amount">
                          {formatAmount(amount)}
                        </strong>
                      </div>
                    </div>

                  </div>

                  {/* ADMIN CONTROLS ONLY */}
                  {isAdmin && (
                    <div className="admin-booking-actions">
                      <label>
                        Update Shipment Status
                        <select
                          value={bookingStatus}
                          disabled={updatingId === booking._id}
                          onChange={event =>
                            handleStatusChange(booking._id, event.target.value)
                          }
                        >
                          {STATUS_OPTIONS.map(status => (
                            <option value={status} key={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </label>

                      <button
                        type="button"
                        className="admin-delete-booking"
                        onClick={() => handleDelete(booking)}
                        disabled={updatingId === booking._id}
                      >
                        Delete Booking
                      </button>
                    </div>
                  )}

                  <div className="booking-card-footer">
                    <span>
                      <span className="footer-check">✓</span>
                      Shipment recorded successfully
                    </span>

                    <span className="booking-reference">
                      REF: {bookingId}
                    </span>
                  </div>

                </article>
              );
            })
          ) : (
            <div className="empty-bookings">
              <div className="empty-icon">▤</div>
              <h3>No bookings yet</h3>
              <p>
                Your courier booking history will appear here once
                a parcel has been booked.
              </p>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default MyBooking;

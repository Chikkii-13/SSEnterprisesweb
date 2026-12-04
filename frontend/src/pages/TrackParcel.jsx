import React, { useState } from "react";
import "./TrackParcel.css";

function TrackParcel() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingType, setTrackingType] = useState("AWB");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [trackingData, setTrackingData] = useState(null);

  const handleTrack = async (e) => {
    e.preventDefault();

    if (!trackingNumber.trim()) {
      setError("Please enter your POD / AWB number.");
      return;
    }

    setLoading(true);
    setError("");
    setTrackingData(null);

    try {
      // Backend API connection will be added here.
      const response = await fetch(
        "http://localhost:5000/api/tracking/track",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            trackingNumber: trackingNumber.trim(),
            trackingType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to track parcel.");
      }

      setTrackingData(data);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Tracking service is not connected yet. Please try again later."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const events = trackingData?.events || [];

  return (
    <div className="tracking-page">

      {/* SIDEBAR */}

      <aside className="tracking-sidebar">

        <div className="tracking-logo">
          <div className="tracking-logo-icon">SS</div>
          <div>
            <h2>SS ENTERPRISES</h2>
            <span>COURIER SERVICES</span>
          </div>
        </div>

        <p className="tracking-menu-title">MENU</p>

        <button className="tracking-menu-item">▦ Dashboard</button>
        <button className="tracking-menu-item">＋ Book a Parcel</button>
        <button className="tracking-menu-item active">⌕ Track Parcel</button>
        <button className="tracking-menu-item">▤ My Bookings</button>
        <button className="tracking-menu-item">₹ Rate Card</button>

        <p className="tracking-menu-title account-title">ACCOUNT</p>

        <button className="tracking-menu-item">♙ My Profile</button>
        <button className="tracking-menu-item">↪ Logout</button>

        <div className="tracking-sidebar-footer">
          Delivering Trust,
          <br />
          Every Mile.
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="tracking-main">

        <header className="tracking-header">
          <div>
            <h1>Track Your Parcel</h1>
            <p>Track your shipment directly through SS Enterprises.</p>
          </div>

          <div className="tracking-user">
            <div className="tracking-user-icon">U</div>
            <span>Customer</span>
          </div>
        </header>

        {/* BANNER */}

        <section className="tracking-banner">
          <div>
            <span>SS ENTERPRISES COURIER SERVICES</span>
            <h2>Know where your parcel is.</h2>
            <p>
              Enter your tracking number and view your shipment
              journey and delivery updates.
            </p>
          </div>

          <div className="tracking-banner-icon">🚚</div>
        </section>

        {/* TRACKING FORM */}

        <section className="tracking-search-card">

          <div className="tracking-search-icon">⌕</div>

          <h2>Track Your Shipment</h2>

          <p>
            Enter the POD or AWB number mentioned on your
            courier booking receipt.
          </p>

          <form onSubmit={handleTrack}>

            <div className="tracking-type-options">

              <label className={trackingType === "AWB" ? "selected" : ""}>
                <input
                  type="radio"
                  name="trackingType"
                  value="AWB"
                  checked={trackingType === "AWB"}
                  onChange={(e) => setTrackingType(e.target.value)}
                />
                AWB Number
              </label>

              <label className={trackingType === "POD" ? "selected" : ""}>
                <input
                  type="radio"
                  name="trackingType"
                  value="POD"
                  checked={trackingType === "POD"}
                  onChange={(e) => setTrackingType(e.target.value)}
                />
                POD Number
              </label>

            </div>

            <label className="tracking-input-label">
              Enter {trackingType} Number
            </label>

            <div className="tracking-input-group">

              <input
                type="text"
                placeholder={`Enter your ${trackingType} number`}
                value={trackingNumber}
                onChange={(e) => {
                  setTrackingNumber(e.target.value);
                  setError("");
                  setTrackingData(null);
                }}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Tracking..." : "Track Parcel →"}
              </button>

            </div>

          </form>

          {error && (
            <div className="tracking-error">
              {error}
            </div>
          )}

          <div className="tracking-help">
            <strong>Need help?</strong>
            <p>
              You can find your POD or AWB number on your
              courier receipt.
            </p>
          </div>

        </section>

        {/* TRACKING RESULTS */}

        {trackingData && (
          <section className="tracking-result-card">

            <div className="tracking-result-header">
              <div>
                <span>SHIPMENT TRACKING DETAILS</span>
                <h2>{trackingData.trackingNumber || trackingNumber}</h2>
              </div>

              <span className="tracking-status">
                {trackingData.status || "Status unavailable"}
              </span>
            </div>

            <div className="tracking-details-grid">

              <div>
                <span>Current Location</span>
                <strong>
                  {trackingData.currentLocation || "Not available"}
                </strong>
              </div>

              <div>
                <span>Booking Date</span>
                <strong>
                  {trackingData.bookingDate || "Not available"}
                </strong>
              </div>

              <div>
                <span>Expected Delivery</span>
                <strong>
                  {trackingData.expectedDelivery || "Not available"}
                </strong>
              </div>

            </div>

            <h3 className="tracking-history-title">
              Shipment History
            </h3>

            {events.length > 0 ? (
              <div className="tracking-timeline">
                {events.map((event, index) => (
                  <div className="timeline-item" key={index}>
                    <div className="timeline-dot"></div>

                    <div>
                      <h4>{event.status}</h4>
                      <p>{event.location || "Location unavailable"}</p>
                      <span>
                        {event.date || ""}
                        {event.date && event.time ? " • " : ""}
                        {event.time || ""}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-events">
                No shipment history is available.
              </p>
            )}

          </section>
        )}

        {/* INFORMATION CARDS */}

        <section className="tracking-info-grid">

          <div className="tracking-info-card">
            <div className="info-icon">📦</div>
            <h3>Shipment Booked</h3>
            <p>Your shipment booking is recorded.</p>
          </div>

          <div className="tracking-info-card">
            <div className="info-icon">🚛</div>
            <h3>In Transit</h3>
            <p>Your parcel is moving through the courier network.</p>
          </div>

          <div className="tracking-info-card">
            <div className="info-icon">✓</div>
            <h3>Delivered</h3>
            <p>Your parcel has reached its destination.</p>
          </div>

        </section>

        <footer className="tracking-footer">
          © 2026 SS Enterprises. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
}

export default TrackParcel;
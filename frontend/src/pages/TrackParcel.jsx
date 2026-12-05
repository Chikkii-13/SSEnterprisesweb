
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TrackParcel.css";
import Footer from "../components/Footer";

function TrackParcel() {
  const navigate = useNavigate();

  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();

    if (!trackingNumber.trim()) {
      setError("Please enter your AWB number.");
      return;
    }

    setLoading(true);
    setError("");
    setTrackingData(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/tracking/track",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            trackingNumber: trackingNumber.trim(),
            trackingType: "AWB",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to retrieve tracking details."
        );
      }

      setTrackingData(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const status = trackingData?.status || "Status unavailable";

  const statusClass = status.toLowerCase().includes("deliver")
    ? "status-delivered"
    : status.toLowerCase().includes("transit")
    ? "status-transit"
    : "status-pending";

  return (
    <div className="track-page">

      {/* HEADER */}

      <header className="track-header">
        <div className="track-brand">
          <div className="track-logo">SS</div>

          <div>
            <h2>SS ENTERPRISES</h2>
            <span>COURIER & LOGISTICS</span>
          </div>
        </div>

        <button
          className="track-home"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </header>

      {/* TRACKING HERO */}

      <section className="track-hero">

        <div className="track-hero-content">

          <span className="track-small-title">
            SS ENTERPRISES · COURIER SERVICES
          </span>

          <h1>Track Your Shipment</h1>

          <p>
            Your shipment journey, just one search away.
            Enter your AWB number to view the latest available updates.
          </p>

          <div className="track-trust">
            <span>✓ Secure Tracking</span>
            <span>✓ Shipment Updates</span>
            <span>✓ POD Access</span>
          </div>

        </div>

        <div className="track-hero-art">
          <div className="track-art-circle">
            📦
          </div>
          <span>DELIVERING TRUST, EVERY MILE.</span>
        </div>

      </section>

      {/* SEARCH CARD */}

      <section className="track-search-card">

        <div className="search-card-heading">
          <div className="search-icon">⌕</div>

          <div>
            <h2>Track Your Parcel</h2>
            <p>Enter your consignment or AWB number below.</p>
          </div>
        </div>

        <form onSubmit={handleTrack} className="track-form">

          <label className="track-input-label">
            AWB / CONSIGNMENT NUMBER
          </label>

          <div className="track-input-row">

            <input
              type="text"
              placeholder="e.g. Enter your AWB number"
              value={trackingNumber}
              onChange={(e) => {
                setTrackingNumber(e.target.value);
                setError("");
              }}
            />

            <button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="track-spinner"></span>
                  Searching...
                </>
              ) : (
                <>TRACK PARCEL <span>→</span></>
              )}
            </button>

          </div>

          <p className="track-input-hint">
            Please check your AWB number before submitting.
          </p>

        </form>

        {error && (
          <div className="track-error">
            <span>!</span>
            {error}
          </div>
        )}

      </section>

      {/* TRACKING RESULTS */}

      {trackingData && (
        <section className="tracking-result">

          {/* RESULT HEADER */}

          <div className="result-heading">
            <div>
              <span className="result-eyebrow">SHIPMENT INFORMATION</span>
              <h2>Tracking Summary</h2>
              <p>Here are the latest details available for your shipment.</p>
            </div>

            <span className={`result-status ${statusClass}`}>
              {status}
            </span>
          </div>

          {/* CONSIGNMENT DETAILS */}

          <div className="result-number">

            <div className="consignment-top">
              <div>
                <span className="result-label">CONSIGNMENT NUMBER</span>
                <h2>
                  {trackingData.trackingNumber || trackingNumber}
                </h2>
              </div>

              <div className="courier-chip">
                <span>COURIER PARTNER</span>
                <strong>{trackingData.carrier || "Trackon"}</strong>
              </div>
            </div>

            <div className="reference-number">
              Reference: {trackingData.referenceNumber || "Not available"}
            </div>

            <div className="result-divider"></div>

            <div className="shipment-info">

              <div className="shipment-info-item">
                <span>⌖</span>
                <div>
                  <label>Current Location</label>
                  <strong>
                    {trackingData.currentLocation || "Not available"}
                  </strong>
                </div>
              </div>

              <div className="shipment-info-item">
                <span>▦</span>
                <div>
                  <label>Booking Date</label>
                  <strong>
                    {trackingData.bookingDate || "Not available"}
                  </strong>
                </div>
              </div>

              <div className="shipment-info-item">
                <span>◷</span>
                <div>
                  <label>Expected Delivery</label>
                  <strong>
                    {trackingData.expectedDelivery || "Not available"}
                  </strong>
                </div>
              </div>

            </div>

          </div>

          {/* TRACKING HISTORY */}

          <div className="tracking-history">

            <div className="history-heading">
              <div>
                <span className="result-eyebrow">SHIPMENT JOURNEY</span>
                <h2>Tracking History</h2>
                <p>Latest available shipment updates.</p>
              </div>

              <span className="history-count">
                {trackingData.events?.length || 0} Updates
              </span>
            </div>

            {trackingData.events?.length > 0 ? (

              <div className="tracking-timeline">

                {trackingData.events.map((event, index) => (

                  <div className="timeline-item" key={index}>

                    <div className="timeline-marker">
                      <div className="timeline-dot"></div>
                      {index !== trackingData.events.length - 1 && (
                        <div className="timeline-line"></div>
                      )}
                    </div>

                    <div className="timeline-content">

                      <div className="timeline-event-top">
                        <h3>{event.status || "Shipment Update"}</h3>
                        {index === 0 && (
                          <span className="latest-update">LATEST</span>
                        )}
                      </div>

                      <p className="timeline-location">
                        ⌖ {event.location || "Location not available"}
                      </p>

                      <span className="timeline-date">
                        {event.date || ""}
                        {event.time ? ` · ${event.time}` : ""}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div className="no-history">
                <span>◷</span>
                <h3>No tracking updates available</h3>
                <p>There are no shipment events available for this AWB yet.</p>
              </div>

            )}

          </div>

          {/* PROOF OF DELIVERY */}

          <div className="pod-section">

            <div className="pod-heading">
              <div className="pod-icon">✓</div>

              <div>
                <h2>Proof of Delivery</h2>
                <p>Delivery confirmation documents for this shipment.</p>
              </div>
            </div>

            {trackingData.proofOfDelivery?.length > 0 ? (

              <div className="pod-list">

                {trackingData.proofOfDelivery.map((pod, index) => (

                  <div className="pod-item" key={index}>
                    <div className="pod-file-icon">PDF</div>

                    <div className="pod-file-details">
                      <strong>Proof of Delivery {index + 1}</strong>
                      <span>Shipment delivery document</span>
                    </div>

                    <a
                      href={pod.url}
                      target="_blank"
                      rel="noreferrer"
                      className="pod-view-button"
                    >
                      View POD →
                    </a>
                  </div>

                ))}

              </div>

            ) : (

              <div className="pod-unavailable">
                <span>▤</span>
                <div>
                  <strong>Proof of Delivery not available</strong>
                  <p>
                    The courier tracking service has not provided
                    a POD document for this shipment.
                  </p>
                </div>
              </div>

            )}

          </div>

        </section>
      )}

      {/* FOOTER */}


      <Footer />

    </div>
  );
}

export default TrackParcel;

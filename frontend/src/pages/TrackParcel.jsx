import React, { useState } from "react";
import axios from "axios";
import "./TrackParcel.css";

function TrackParcel() {
  const [trackingType, setTrackingType] = useState("awb");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();

    if (!trackingNumber.trim()) {
      setError("Please enter your tracking number.");
      return;
    }

    setLoading(true);
    setError("");
    setTrackingData(null);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/tracking/track",
        {
          trackingNumber: trackingNumber.trim(),
          trackingType: trackingType
        }
      );

      if (response.data.success) {
        setTrackingData(response.data);
      } else {
        setError(response.data.message || "Tracking details not found.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch tracking details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="track-page">
      <div className="track-container">

        <div className="track-heading">
          <span className="track-small-title">SS ENTERPRISES</span>
          <h1>Track Your Parcel</h1>
          <p>Track your shipment with your AWB or Order Reference Number.</p>
        </div>

        <div className="track-card">

          <h2>Shipment Tracking</h2>

          <form onSubmit={handleTrack}>

            <div className="tracking-options">

              <label className={trackingType === "awb" ? "selected" : ""}>
                <input
                  type="radio"
                  name="trackingType"
                  value="awb"
                  checked={trackingType === "awb"}
                  onChange={() => {
                    setTrackingType("awb");
                    setTrackingData(null);
                    setError("");
                  }}
                />
                <span>AWB No.</span>
              </label>

              <label className={trackingType === "reference" ? "selected" : ""}>
                <input
                  type="radio"
                  name="trackingType"
                  value="reference"
                  checked={trackingType === "reference"}
                  onChange={() => {
                    setTrackingType("reference");
                    setTrackingData(null);
                    setError("");
                  }}
                />
                <span>Order/Ref. No.</span>
              </label>

            </div>

            <label className="track-input-label">
              Enter {trackingType === "awb" ? "AWB Number" : "Reference Number"}
            </label>

            <input
              type="text"
              className="track-input"
              placeholder={
                trackingType === "awb"
                  ? "Enter your AWB number"
                  : "Enter your Order/Reference number"
              }
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
            />

            <button
              type="submit"
              className="track-button"
              disabled={loading}
            >
              {loading ? "TRACKING..." : "TRACK PARCEL"}
            </button>

          </form>

          {error && (
            <div className="track-error">
              {error}
            </div>
          )}

        </div>

        {trackingData && (
          <div className="tracking-result">

            <div className="result-header">
              <div>
                <span className="result-label">TRACKING NUMBER</span>
                <h2>{trackingData.trackingNumber}</h2>
              </div>

              <span className="status-badge">
                {trackingData.status || "Information unavailable"}
              </span>
            </div>

            <div className="result-details">

              <div className="detail-box">
                <span>Courier</span>
                <strong>{trackingData.carrier || "Trackon"}</strong>
              </div>

              <div className="detail-box">
                <span>Booking Date</span>
                <strong>{trackingData.bookingDate || "Not available"}</strong>
              </div>

              <div className="detail-box">
                <span>Expected Delivery</span>
                <strong>{trackingData.expectedDelivery || "Not available"}</strong>
              </div>

            </div>

            <h3 className="history-heading">Tracking History</h3>

            {trackingData.events && trackingData.events.length > 0 ? (
              <div className="tracking-timeline">
                {trackingData.events.map((event, index) => (
                  <div className="timeline-item" key={index}>
                    <div className="timeline-dot"></div>

                    <div className="timeline-content">
                      <h4>{event.status || "Shipment Update"}</h4>
                      <span>
                        {event.date || ""}
                        {event.time ? ` | ${event.time}` : ""}
                      </span>
                      {event.message && <p>{event.message}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-events">No tracking history is available.</p>
            )}

            {trackingData.proofOfDelivery &&
              trackingData.proofOfDelivery.length > 0 && (
                <div className="pod-section">
                  <h3>Proof of Delivery</h3>

                  {trackingData.proofOfDelivery.map((pod, index) => (
                    <a
                      key={index}
                      href={pod.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View POD {index + 1}
                    </a>
                  ))}
                </div>
              )}

          </div>
        )}

      </div>
    </div>
  );
}

export default TrackParcel;
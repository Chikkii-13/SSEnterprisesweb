
import React, { useState } from "react";
import axios from "axios";
import "./TrackParcel.css";

function TrackParcel() {
  const [trackingType, setTrackingType] = useState("single");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingResults, setTrackingResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();

    const numbers = trackingNumber
      .split(/[\n,]+/)
      .map((number) => number.trim())
      .filter(Boolean);

    if (numbers.length === 0) {
      setError("Please enter an AWB / tracking number.");
      return;
    }

    if (trackingType === "single" && numbers.length > 1) {
      setError("Please enter only one AWB number.");
      return;
    }

    setLoading(true);
    setError("");
    setTrackingResults([]);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/tracking/track",
        { trackingNumbers: numbers }
      );

      if (response.data.success) {
        setTrackingResults(response.data.results || []);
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
          <span className="track-brand">SS ENTERPRISES</span>
          <h1>Track Your Shipment</h1>
          <p>Swift, Safe, Sure — track your parcel with us.</p>
        </div>

        <div className="track-search-card">
          <div className="track-options">
            <button
              type="button"
              className={trackingType === "single" ? "active" : ""}
              onClick={() => {
                setTrackingType("single");
                setTrackingNumber("");
                setTrackingResults([]);
                setError("");
              }}
            >
              AWB / Tracking number
            </button>

            <button
              type="button"
              className={trackingType === "multiple" ? "active" : ""}
              onClick={() => {
                setTrackingType("multiple");
                setTrackingNumber("");
                setTrackingResults([]);
                setError("");
              }}
            >
              Multiple AWBs
            </button>
          </div>

          <p className="track-help">
            Your AWB number is printed on the booking receipt
            (shipper copy).
          </p>

          <form onSubmit={handleTrack}>
            <label className="track-input-label">
              {trackingType === "single"
                ? "AWB / TRACKING NUMBER"
                : "ENTER MULTIPLE AWB NUMBERS"}
            </label>

            {trackingType === "single" ? (
              <input
                type="text"
                className="track-input"
                placeholder="Enter AWB / Tracking number"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
              />
            ) : (
              <textarea
                className="track-input track-textarea"
                placeholder={"Enter AWB numbers\nOne AWB per line"}
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
              />
            )}

            <button
              type="submit"
              className="track-submit"
              disabled={loading}
            >
              {loading ? "PLEASE WAIT..." : "TRACK"}
            </button>
          </form>

          {error && <div className="track-error">{error}</div>}
        </div>

        {trackingResults.map((item, index) => (
          <div className="consignment-card" key={index}>

            <div className="consignment-line"></div>

            <p className="consignment-status">
              {item.error
                ? item.error
                : item.status || "Tracking information not available."}
            </p>

            {!item.error && (
              <>
                <div className="shipment-details">
                  <div>
                    <span>Courier</span>
                    <strong>{item.carrier || "Trackon"}</strong>
                  </div>

                  <div>
                    <span>Current Location</span>
                    <strong>{item.currentLocation || "Not available"}</strong>
                  </div>

                  <div>
                    <span>Booking Date</span>
                    <strong>{item.bookingDate || "Not available"}</strong>
                  </div>

                  <div>
                    <span>Expected Delivery</span>
                    <strong>{item.expectedDelivery || "Not available"}</strong>
                  </div>
                </div>

                <h3 className="history-title">Tracking History</h3>

                {item.events && item.events.length > 0 ? (
                  <div className="tracking-timeline">
                    {item.events.map((event, eventIndex) => (
                      <div className="timeline-item" key={eventIndex}>
                        <div className="timeline-dot"></div>

                        <div>
                          <h4>{event.status}</h4>
                          <p>{event.location}</p>
                          <span>
                            {event.date} {event.time}
                          </span>
                          {event.message && <p>{event.message}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-history">
                    No tracking history available.
                  </p>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrackParcel;

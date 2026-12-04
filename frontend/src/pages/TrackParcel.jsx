
import { useState } from "react";
import "./TrackParcel.css";

function TrackParcel() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingType, setTrackingType] = useState("AWB");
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
            trackingType,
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
      setError(
        err.message || "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="track-page">

      {/* Header */}
      <header className="track-header">
        <div className="track-brand">
          <div className="track-logo">SS</div>

          <div>
            <h2>SS ENTERPRISES</h2>
            <span>COURIER & LOGISTICS</span>
          </div>
        </div>

        <a href="/dashboard" className="track-home">
          Back to Dashboard
        </a>
      </header>

      {/* Tracking Section */}
      <section className="track-hero">

        <span className="track-small-title">
          SS ENTERPRISES COURIER SERVICES
        </span>

        <h1>Track Your Shipment</h1>

        <p>
          Enter your AWB number to check your parcel's
          latest tracking information.
        </p>

        <form onSubmit={handleTrack} className="track-form">

          <div className="track-options">
            <label>
              <input
                type="radio"
                value="AWB"
                checked={trackingType === "AWB"}
                onChange={(e) =>
                  setTrackingType(e.target.value)
                }
              />
              AWB Number
            </label>
          </div>

          <div className="track-input-row">
            <input
              type="text"
              placeholder="Enter your AWB number"
              value={trackingNumber}
              onChange={(e) =>
                setTrackingNumber(e.target.value)
              }
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Tracking..." : "TRACK PARCEL"}
            </button>
          </div>

        </form>

        {error && (
          <div className="track-error">
            {error}
          </div>
        )}

      </section>

      {/* Tracking Results */}
      {trackingData && (
        <section className="tracking-result">

          <div className="result-heading">
            <div>
              <span>SHIPMENT DETAILS</span>
              <h2>Tracking Summary</h2>
            </div>

            <span className="result-status">
              {trackingData.status || "Status unavailable"}
            </span>
          </div>

          {/* Shipment Information */}
          <div className="result-number">
            <span>TRACKING NUMBER</span>

            <h2>
              {trackingData.trackingNumber || trackingNumber}
            </h2>

            <p>
              Courier: {trackingData.carrier || "Trackon"}
            </p>
          </div>

          {/* Tracking History */}
          <div className="tracking-history">

            <h2>Shipment Tracking History</h2>

            <p>Latest available shipment updates</p>

            {Array.isArray(trackingData.events) &&
            trackingData.events.length > 0 ? (

              <div className="tracking-timeline">

                {trackingData.events.map((event, index) => (
                  <div
                    className="timeline-item"
                    key={index}
                  >
                    <div className="timeline-dot"></div>

                    <div className="timeline-content">

                      <h3>
                        {event.status || "Shipment Update"}
                      </h3>

                      <span>
                        {event.date || "Date unavailable"}
                        {event.time
                          ? ` • ${event.time}`
                          : ""}
                      </span>

                      {event.location && (
                        <p>{event.location}</p>
                      )}

                    </div>
                  </div>
                ))}

              </div>

            ) : (
              <div className="no-history">
                No tracking updates are available yet.
              </div>
            )}

          </div>

          {/* Proof of Delivery */}
          <div className="pod-section">

            <h2>Proof of Delivery</h2>

            {Array.isArray(trackingData.proofOfDelivery) &&
            trackingData.proofOfDelivery.length > 0 ? (

              trackingData.proofOfDelivery.map((pod, index) => (

                <div
                  className="pod-image-container"
                  key={index}
                >

                  <img
                    src={pod.url}
                    alt="Trackon Proof of Delivery"
                    className="pod-image"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      window.open(
                        pod.url,
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    disabled={!pod.url}
                  >
                    View / Print Proof of Delivery
                  </button>

                </div>

              ))

            ) : (
              <p>
                Proof of Delivery is not available for this shipment.
              </p>
            )}

          </div>

        </section>
      )}

      {/* Footer */}
      <footer className="track-footer">
        <p>
          © SS Enterprises | Courier & Logistics Services
        </p>
      </footer>

    </div>
  );
}

export default TrackParcel;

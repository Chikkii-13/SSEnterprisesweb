
import { useState } from "react";
import "./TrackParcel.css";

function TrackParcel() {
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

  return (
    <div className="track-page">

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
                checked
                readOnly
                name="trackingType"
              />
              AWB / Tracking Number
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

          <div className="result-number">

            <span>CONSIGNMENT NO.</span>

            <h2>
              {trackingData.trackingNumber || trackingNumber}
            </h2>

            <p className="reference-number">
              Ref: {trackingData.referenceNumber || "Not available"}
            </p>

            <div className="result-divider"></div>

            <p>
              Courier: {trackingData.carrier || "Trackon"}
            </p>

            <div className="shipment-info">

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

          </div>

          <div className="tracking-history">

            <h2>Shipment Tracking History</h2>
            <p>Latest available shipment updates</p>

            {trackingData.events &&
            trackingData.events.length > 0 ? (

              <div className="tracking-timeline">

                {trackingData.events.map((event, index) => (

                  <div className="timeline-item" key={index}>

                    <div className="timeline-dot"></div>

                    <div className="timeline-content">

                      <h3>
                        {event.status || "Shipment Update"}
                      </h3>

                      <p>
                        {event.location || "Location not available"}
                      </p>

                      <span>
                        {event.date || ""}
                        {event.time ? ` • ${event.time}` : ""}
                      </span>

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

          {trackingData.proofOfDelivery?.length > 0 && (
            <div className="pod-section">
              <h2>Proof of Delivery</h2>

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

        </section>
      )}

      <footer className="track-footer">
        <p>
          © SS Enterprises | Courier & Logistics Services
        </p>
      </footer>

    </div>
  );
}

export default TrackParcel;

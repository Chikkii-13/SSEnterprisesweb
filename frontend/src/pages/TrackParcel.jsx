
import React from "react";
import "./TrackParcel.css";
import Footer from "../components/Footer";

function TrackParcel() {
  const handleTrack = () => {
    window.open(
      "https://www.trackon.in/",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="track-page">
      <div className="track-container">

        <div className="track-heading">
          <span className="track-brand">SS ENTERPRISES</span>

          <h1>
            Your Shipment.
            <br />
            Your Peace of Mind.
          </h1>

          <p>
            Swift, Safe, Sure — track your parcel with us.
            <br />
            Stay informed about your shipment journey.
          </p>
        </div>

        <div className="track-search-card">
          <div className="track-card-heading">
            <h2>Track Your Shipment</h2>
            <p>
              Want to know where your parcel is?
              Click below to track your shipment.
            </p>
          </div>

          <button
            type="button"
            className="track-submit"
            onClick={handleTrack}
          >
            TRACK SHIPMENT
          </button>

          <p className="track-footer-note">
            You will be redirected to the official Trackon
            website for the latest shipment updates.
          </p>
        </div>

        <div className="track-trust">

          <div className="track-trust-item">
            <div className="trust-icon">01</div>
            <strong>Easy Tracking</strong>
            <span>
              Access your shipment tracking in just one click.
            </span>
          </div>

          <div className="track-trust-item">
            <div className="trust-icon">02</div>
            <strong>Live Updates</strong>
            <span>
              Check the latest available shipment information.
            </span>
          </div>

          <div className="track-trust-item">
            <div className="trust-icon">03</div>
            <strong>Reliable Service</strong>
            <span>
              Stay connected with your parcel journey.
            </span>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default TrackParcel;

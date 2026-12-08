
  import React, { useState } from "react";
  import "./BookParcel.css";
  import Footer from "../components/Footer";

  function BookParcel() {
    const [message, setMessage] = useState("");

    const user = JSON.parse(
      localStorage.getItem("ssCurrentUser") || "null"
    );

    const [formData, setFormData] = useState({
      senderName: user?.name || "",
      senderMobile: user?.mobile || "",
      pickupAddress: "",
      senderCity: "",
      senderPin: "",
      receiverName: "",
      receiverMobile: "",
      deliveryAddress: "",
      destinationCity: "",
      destinationPin: "",
      parcelType: "",
      weight: "",
      length: "",
      width: "",
      height: "",
      deliveryService: "",
      description: "",
      pickup: "home",
      instructions: ""
    });

    const handleChange = (e) => {
      const { name, value } = e.target;

      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));

      setMessage("");
    };

    const handleSubmit = (e) => {
      e.preventDefault();

      const booking = {
        ...formData,
        id: "SS" + Date.now(),
        bookingDate: new Date().toISOString(),
        status: "Booking Requested",
        customerEmail: user?.email || ""
      };

      const existingBookings = JSON.parse(
        localStorage.getItem("ssBookings") || "[]"
      );

      localStorage.setItem(
        "ssBookings",
        JSON.stringify([...existingBookings, booking])
      );

      setMessage(
        `Booking request submitted successfully! Your reference number is ${booking.id}`
      );
    };

    const handleReset = () => {
      setFormData({
        senderName: user?.name || "",
        senderMobile: user?.mobile || "",
        pickupAddress: "",
        senderCity: "",
        senderPin: "",
        receiverName: "",
        receiverMobile: "",
        deliveryAddress: "",
        destinationCity: "",
        destinationPin: "",
        parcelType: "",
        weight: "",
        length: "",
        width: "",
        height: "",
        deliveryService: "",
        description: "",
        pickup: "home",
        instructions: ""
      });

      setMessage("");
    };

    return (
      <div className="booking-page">

        {/* PAGE HEADER */}

        <header className="booking-header">
          <div>
            <span className="booking-eyebrow">
              CUSTOMER PORTAL / SHIPMENTS
            </span>
            <h1>Book a Parcel</h1>
            <p>Complete your shipment details to create a booking request.</p>
          </div>

          <div className="booking-user">
            <div className="booking-user-icon">
              {(user?.name || "C").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || "Customer"}</strong>
              <span>Customer Account</span>
            </div>
          </div>
        </header>

        {/* HERO */}

        <section className="booking-banner">
          <div className="booking-banner-content">
            <span>SS ENTERPRISES COURIER SERVICES</span>
            <h2>Every shipment begins<br />with a promise.</h2>
            <p>
              Send your parcels with confidence. We take care
              of every delivery, every mile.
            </p>
          </div>

          <div className="booking-banner-art">
            <div className="booking-art-circle">📦</div>
            <span>SECURE · RELIABLE · TRUSTED</span>
          </div>
        </section>

        {/* FORM PROGRESS */}

        <div className="booking-progress">
          <div className="progress-heading">
            <div>
              <h3>Shipment Information</h3>
              <p>Fill in all required details marked with *</p>
            </div>
            <span>4 SECTIONS</span>
          </div>

          <div className="progress-steps">
            <span>01 Sender</span>
            <span>02 Receiver</span>
            <span>03 Parcel</span>
            <span>04 Pickup</span>
          </div>
        </div>

        <form className="parcel-form" onSubmit={handleSubmit}>

          {/* SENDER */}

          <section className="form-section">
            <div className="form-section-heading">
              <span className="section-number">01</span>
              <div>
                <h2>Sender Details</h2>
                <p>Who is sending this shipment?</p>
              </div>
            </div>

            <div className="booking-grid">
              <div className="booking-field">
                <label>Sender Name *</label>
                <input
                  name="senderName"
                  value={formData.senderName}
                  onChange={handleChange}
                  placeholder="Enter sender's full name"
                  required
                />
              </div>

              <div className="booking-field">
                <label>Mobile Number *</label>
                <input
                  name="senderMobile"
                  type="tel"
                  value={formData.senderMobile}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="booking-field full-width">
                <label>Pickup Address *</label>
                <textarea
                  name="pickupAddress"
                  value={formData.pickupAddress}
                  onChange={handleChange}
                  placeholder="House number, street, area and landmark"
                  required
                />
              </div>

              <div className="booking-field">
                <label>City *</label>
                <input
                  name="senderCity"
                  value={formData.senderCity}
                  onChange={handleChange}
                  placeholder="Enter city"
                  required
                />
              </div>

              <div className="booking-field">
                <label>PIN Code *</label>
                <input
                  name="senderPin"
                  value={formData.senderPin}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  pattern="[0-9]{6}"
                  maxLength="6"
                  required
                />
              </div>
            </div>
          </section>

          {/* RECEIVER */}

          <section className="form-section">
            <div className="form-section-heading">
              <span className="section-number">02</span>
              <div>
                <h2>Receiver Details</h2>
                <p>Where should we deliver your shipment?</p>
              </div>
            </div>

            <div className="booking-grid">
              <div className="booking-field">
                <label>Receiver Name *</label>
                <input
                  name="receiverName"
                  value={formData.receiverName}
                  onChange={handleChange}
                  placeholder="Enter receiver's full name"
                  required
                />
              </div>

              <div className="booking-field">
                <label>Receiver Mobile Number *</label>
                <input
                  name="receiverMobile"
                  type="tel"
                  value={formData.receiverMobile}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="booking-field full-width">
                <label>Delivery Address *</label>
                <textarea
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  placeholder="Enter complete delivery address"
                  required
                />
              </div>

              <div className="booking-field">
                <label>Destination City *</label>
                <input
                  name="destinationCity"
                  value={formData.destinationCity}
                  onChange={handleChange}
                  placeholder="Enter destination city"
                  required
                />
              </div>

              <div className="booking-field">
                <label>Destination PIN Code *</label>
                <input
                  name="destinationPin"
                  value={formData.destinationPin}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  pattern="[0-9]{6}"
                  maxLength="6"
                  required
                />
              </div>
            </div>
          </section>

          {/* PARCEL */}

          <section className="form-section">
            <div className="form-section-heading">
              <span className="section-number">03</span>
              <div>
                <h2>Parcel Details</h2>
                <p>Tell us about the shipment you want to send.</p>
              </div>
            </div>

            <div className="booking-grid">
              <div className="booking-field">
                <label>Parcel Type *</label>
                <select
                  name="parcelType"
                  value={formData.parcelType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select parcel type</option>
                  <option>Document</option>
                  <option>Small Parcel</option>
                  <option>Box</option>
                  <option>Commercial Goods</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="booking-field">
                <label>Parcel Weight (KG) *</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="e.g. 1.5"
                  min="0.1"
                  step="0.01"
                  required
                />
              </div>

              <div className="full-width">
                <label className="dimension-label">
                  Parcel Dimensions <span>(Optional · CM)</span>
                </label>

                <div className="dimension-grid">
                  <div className="booking-field">
                    <label>Length</label>
                    <input
                      type="number"
                      name="length"
                      value={formData.length}
                      onChange={handleChange}
                      placeholder="Length"
                      min="0"
                    />
                  </div>

                  <div className="booking-field">
                    <label>Width</label>
                    <input
                      type="number"
                      name="width"
                      value={formData.width}
                      onChange={handleChange}
                      placeholder="Width"
                      min="0"
                    />
                  </div>

                  <div className="booking-field">
                    <label>Height</label>
                    <input
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleChange}
                      placeholder="Height"
                      min="0"
                    />
                  </div>
                </div>
              </div>

              <div className="booking-field">
                <label>Delivery Service *</label>
                <select
                  name="deliveryService"
                  value={formData.deliveryService}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select delivery service</option>
                  <option>Standard Delivery</option>
                  <option>Express Delivery</option>
                </select>
              </div>

              <div className="booking-field full-width">
                <label>Parcel Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Briefly describe the contents of your parcel"
                  required
                />
              </div>
            </div>
          </section>

          {/* PICKUP */}

          <section className="form-section">
            <div className="form-section-heading">
              <span className="section-number">04</span>
              <div>
                <h2>Pickup Preference</h2>
                <p>Choose how you would like to hand over your parcel.</p>
              </div>
            </div>

            <div className="pickup-options">

              <label className={`pickup-option ${formData.pickup === "home" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="pickup"
                  value="home"
                  checked={formData.pickup === "home"}
                  onChange={handleChange}
                />
                <span className="pickup-option-icon">⌂</span>
                <div>
                  <strong>Home Pickup</strong>
                  <p>Request collection from your address</p>
                </div>
              </label>

              <label className={`pickup-option ${formData.pickup === "dropoff" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="pickup"
                  value="dropoff"
                  checked={formData.pickup === "dropoff"}
                  onChange={handleChange}
                />
                <span className="pickup-option-icon">⌖</span>
                <div>
                  <strong>Self Drop-off</strong>
                  <p>Bring your parcel to our office</p>
                </div>
              </label>

            </div>

            <div className="booking-field full-width instructions-field">
              <label>Additional Instructions</label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                placeholder="Any special instructions? (Optional)"
              />
            </div>
          </section>

          {/* NOTE */}

          <div className="booking-note">
            <span>ⓘ</span>
            <p>
              <strong>Important:</strong> This is a booking request.
              Final courier charges and shipment confirmation will be
              provided by SS Enterprises after verification.
            </p>
          </div>

          {message && (
            <div className="booking-success">
              <span>✓</span>
              {message}
            </div>
          )}

          {/* ACTIONS */}

          <div className="booking-actions">
            <button
              type="button"
              className="booking-reset"
              onClick={handleReset}
            >
              Clear Form
            </button>

            <button type="submit" className="booking-submit">
              Submit Booking <span>→</span>
            </button>
          </div>

        </form>

  <Footer />
      </div>
    );
  }

  export default BookParcel;

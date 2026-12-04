import React, { useState } from "react";
import "./BookParcel.css";

function BookParcel() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Booking details submitted successfully! Backend connection is pending.");
  };

  return (
    <div className="booking-page">

      <aside className="booking-sidebar">
        <div className="booking-logo">
          <div className="booking-logo-icon">SS</div>
          <div>
            <h2>SS ENTERPRISES</h2>
            <span>COURIER SERVICES</span>
          </div>
        </div>

        <p className="booking-menu-title">MENU</p>
        <button className="booking-menu-item">▦ Dashboard</button>
        <button className="booking-menu-item active">＋ Book a Parcel</button>
        <button className="booking-menu-item">⌕ Track Parcel</button>
        <button className="booking-menu-item">▤ My Bookings</button>
        <button className="booking-menu-item">₹ Rate Card</button>

        <p className="booking-menu-title account-title">ACCOUNT</p>
        <button className="booking-menu-item">♙ My Profile</button>
        <button className="booking-menu-item">↪ Logout</button>

        <div className="booking-sidebar-footer">
          Delivering Trust,<br />Every Mile.
        </div>
      </aside>

      <main className="booking-main">

        <header className="booking-header">
          <div>
            <h1>Book a Parcel</h1>
            <p>Enter your shipment details to create a new booking.</p>
          </div>
          <div className="booking-user">
            <div className="booking-user-icon">U</div>
            <span>Customer</span>
          </div>
        </header>

        <div className="booking-banner">
          <div>
            <span>SS ENTERPRISES COURIER SERVICES</span>
            <h2>Send your parcel with confidence.</h2>
            <p>Fill in the details carefully to book your shipment.</p>
          </div>
          <div className="booking-banner-icon">📦</div>
        </div>

        <form className="parcel-form" onSubmit={handleSubmit}>

          {/* SENDER DETAILS */}

          <section className="form-section">
            <div className="form-section-heading">
              <span>01</span>
              <div>
                <h2>Sender Details</h2>
                <p>Information about the person sending the parcel</p>
              </div>
            </div>

            <div className="booking-grid">
              <div className="booking-field">
                <label>Sender Name *</label>
                <input type="text" placeholder="Enter sender's full name" required />
              </div>

              <div className="booking-field">
                <label>Mobile Number *</label>
                <input type="tel" placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}" maxLength="10" required />
              </div>

              <div className="booking-field full-width">
                <label>Pickup Address *</label>
                <textarea placeholder="Enter complete pickup address" required />
              </div>

              <div className="booking-field">
                <label>City *</label>
                <input type="text" placeholder="Enter city" required />
              </div>

              <div className="booking-field">
                <label>PIN Code *</label>
                <input type="text" placeholder="Enter PIN code"
                  pattern="[0-9]{6}" maxLength="6" required />
              </div>
            </div>
          </section>

          {/* RECEIVER DETAILS */}

          <section className="form-section">
            <div className="form-section-heading">
              <span>02</span>
              <div>
                <h2>Receiver Details</h2>
                <p>Information about the person receiving the parcel</p>
              </div>
            </div>

            <div className="booking-grid">
              <div className="booking-field">
                <label>Receiver Name *</label>
                <input type="text" placeholder="Enter receiver's full name" required />
              </div>

              <div className="booking-field">
                <label>Receiver Mobile Number *</label>
                <input type="tel" placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}" maxLength="10" required />
              </div>

              <div className="booking-field full-width">
                <label>Delivery Address *</label>
                <textarea placeholder="Enter complete delivery address" required />
              </div>

              <div className="booking-field">
                <label>Destination City *</label>
                <input type="text" placeholder="Enter destination city" required />
              </div>

              <div className="booking-field">
                <label>Destination PIN Code *</label>
                <input type="text" placeholder="Enter PIN code"
                  pattern="[0-9]{6}" maxLength="6" required />
              </div>
            </div>
          </section>

          {/* PARCEL DETAILS */}

          <section className="form-section">
            <div className="form-section-heading">
              <span>03</span>
              <div>
                <h2>Parcel Details</h2>
                <p>Provide information about your shipment</p>
              </div>
            </div>

            <div className="booking-grid">
              <div className="booking-field">
                <label>Parcel Type *</label>
                <select required defaultValue="">
                  <option value="" disabled>Select parcel type</option>
                  <option>Document</option>
                  <option>Small Parcel</option>
                  <option>Box</option>
                  <option>Commercial Goods</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="booking-field">
                <label>Parcel Weight (KG) *</label>
                <input type="number" placeholder="Enter weight"
                  min="0.1" step="0.01" required />
              </div>

              <div className="booking-field">
                <label>Length (CM)</label>
                <input type="number" placeholder="Length" min="0" />
              </div>

              <div className="booking-field">
                <label>Width (CM)</label>
                <input type="number" placeholder="Width" min="0" />
              </div>

              <div className="booking-field">
                <label>Height (CM)</label>
                <input type="number" placeholder="Height" min="0" />
              </div>

              <div className="booking-field">
                <label>Delivery Service *</label>
                <select required defaultValue="">
                  <option value="" disabled>Select service</option>
                  <option>Standard Delivery</option>
                  <option>Express Delivery</option>
                  <option>International Delivery</option>
                </select>
              </div>

              <div className="booking-field full-width">
                <label>Parcel Description *</label>
                <textarea placeholder="Briefly describe the contents of your parcel" required />
              </div>
            </div>
          </section>

          {/* PICKUP DETAILS */}

          <section className="form-section">
            <div className="form-section-heading">
              <span>04</span>
              <div>
                <h2>Pickup Preference</h2>
                <p>Choose how you want to hand over your parcel</p>
              </div>
            </div>

            <div className="pickup-options">
              <label className="pickup-option">
                <input type="radio" name="pickup" value="home" defaultChecked />
                <div>
                  <strong>Home Pickup</strong>
                  <p>Request collection from your address</p>
                </div>
              </label>

              <label className="pickup-option">
                <input type="radio" name="pickup" value="dropoff" />
                <div>
                  <strong>Self Drop-off</strong>
                  <p>Bring your parcel to our office</p>
                </div>
              </label>
            </div>

            <div className="booking-field full-width">
              <label>Additional Instructions</label>
              <textarea placeholder="Any special instructions for your parcel (optional)" />
            </div>
          </section>

          <div className="booking-note">
            <strong>Note:</strong> Final courier charges will be calculated
            according to the applicable rate card and shipment details.
          </div>

          {message && (
            <div className="booking-success">{message}</div>
          )}

          <div className="booking-actions">
            <button type="reset" className="booking-reset">
              Clear Form
            </button>
            <button type="submit" className="booking-submit">
              Submit Booking →
            </button>
          </div>

        </form>

        <footer className="booking-footer">
          © 2026 SS Enterprises. All Rights Reserved.
        </footer>

      </main>
    </div>
  );
}

export default BookParcel;
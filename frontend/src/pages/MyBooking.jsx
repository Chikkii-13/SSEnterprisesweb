
import React from "react";
import "./MyBooking.css";
import Footer from "../components/Footer";

function MyBooking() {
  const bookings = [
    {
      id: 1,
      awb: "TRK123456789",
      receiver: "Rahul Sharma",
      destination: "Pune",
      date: "05 Dec 2026",
      weight: "2 kg",
      amount: "₹180",
      status: "In Transit",
      payment: "Paid"
    },
    {
      id: 2,
      awb: "TRK987654321",
      receiver: "Priya Patel",
      destination: "Nashik",
      date: "03 Dec 2026",
      weight: "1 kg",
      amount: "₹120",
      status: "Delivered",
      payment: "Paid"
    }
  ];

  const totalBookings = bookings.length;
  const inTransit = bookings.filter(b => b.status === "In Transit").length;
  const delivered = bookings.filter(b => b.status === "Delivered").length;

  return (
    <div className="mybooking-page">

      <div className="booking-header">
        <div>
          <span className="booking-eyebrow">SHIPMENT MANAGEMENT</span>
          <h1>My Bookings</h1>
          <p>Keep track of every parcel, all in one place.</p>
        </div>

        <div className="booking-total">
          <span className="total-icon">▤</span>
          <div>
            <strong>{totalBookings}</strong>
            <span>Total Shipments</span>
          </div>
        </div>
      </div>

      <div className="booking-summary">

        <div className="summary-card">
          <div className="summary-icon">▤</div>
          <div>
            <span>Total Bookings</span>
            <h2>{totalBookings}</h2>
            <small>All shipments</small>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon transit-icon">↗</div>
          <div>
            <span>In Transit</span>
            <h2>{inTransit}</h2>
            <small>On the way</small>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon delivered-icon">✓</div>
          <div>
            <span>Delivered</span>
            <h2>{delivered}</h2>
            <small>Successfully delivered</small>
          </div>
        </div>

      </div>

      <div className="booking-list">

        <div className="booking-list-header">
          <div>
            <h2>Booking History</h2>
            <p>View your recent courier shipments and payment details.</p>
          </div>
          <span className="history-count">{totalBookings} Records</span>
        </div>

        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div className="booking-card" key={booking.id}>

              <div className="booking-card-top">
                <div className="awb-info">
                  <span className="booking-label">AWB NUMBER</span>
                  <h3>{booking.awb}</h3>
                  <span className="booking-date">{booking.date}</span>
                </div>

                <div className="booking-badges">
                  <span className={`booking-status ${
                    booking.status === "Delivered" ? "delivered" : "transit"
                  }`}>
                    <span className="status-dot"></span>
                    {booking.status}
                  </span>

                  <span className={`payment-status ${
                    booking.payment === "Paid" ? "paid" : "unpaid"
                  }`}>
                    {booking.payment}
                  </span>
                </div>
              </div>

              <div className="booking-divider"></div>

              <div className="booking-details">

                <div className="booking-detail">
                  <span>RECEIVER</span>
                  <strong>{booking.receiver}</strong>
                </div>

                <div className="booking-detail">
                  <span>DESTINATION</span>
                  <strong>{booking.destination}</strong>
                </div>

                <div className="booking-detail">
                  <span>WEIGHT</span>
                  <strong>{booking.weight}</strong>
                </div>

                <div className="booking-detail">
                  <span>BOOKING AMOUNT</span>
                  <strong className="booking-amount">{booking.amount}</strong>
                </div>

              </div>

            </div>
          ))
        ) : (
          <div className="empty-bookings">
            <div className="empty-icon">▤</div>
            <h3>No bookings yet</h3>
            <p>Your courier booking history will appear here.</p>
          </div>
        )}

      </div>
<Footer/>
    </div>
  );
}

export default MyBooking;

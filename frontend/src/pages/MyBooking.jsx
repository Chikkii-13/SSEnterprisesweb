
import React from "react";
import "./MyBooking.css";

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

  return (
    <div className="mybooking-page">

      <div className="booking-header">
        <div>
          <h1>My Bookings</h1>
          <p>Manage and track all your courier bookings.</p>
        </div>
        <span className="booking-total">
          {bookings.length} Bookings
        </span>
      </div>

      <div className="booking-summary">
        <div className="summary-card">
          <h3>Total Bookings</h3>
          <h2>{bookings.length}</h2>
        </div>

        <div className="summary-card">
          <h3>In Transit</h3>
          <h2>{bookings.filter(b => b.status === "In Transit").length}</h2>
        </div>

        <div className="summary-card">
          <h3>Delivered</h3>
          <h2>{bookings.filter(b => b.status === "Delivered").length}</h2>
        </div>
      </div>

      <div className="booking-list">
        <h2>Booking History</h2>

        {bookings.map((booking) => (
          <div className="booking-card" key={booking.id}>

            <div className="booking-card-top">
              <div>
                <span className="booking-label">AWB Number</span>
                <h3>{booking.awb}</h3>
              </div>

              <span className={`booking-status ${
                booking.status === "Delivered" ? "delivered" : "transit"
              }`}>
                {booking.status}
              </span>
            </div>

            <div className="booking-details">
              <div>
                <span>Receiver</span>
                <strong>{booking.receiver}</strong>
              </div>

              <div>
                <span>Destination</span>
                <strong>{booking.destination}</strong>
              </div>

              <div>
                <span>Booking Date</span>
                <strong>{booking.date}</strong>
              </div>

              <div>
                <span>Weight</span>
                <strong>{booking.weight}</strong>
              </div>

              <div>
                <span>Amount</span>
                <strong>{booking.amount}</strong>
              </div>

              <div>
                <span>Payment</span>
                <strong>{booking.payment}</strong>
              </div>
            </div>

          </div>
        ))}

        {bookings.length === 0 && (
          <p className="empty-bookings">
            You haven't made any bookings yet.
          </p>
        )}
      </div>

    </div>
  );
}

export default MyBooking;

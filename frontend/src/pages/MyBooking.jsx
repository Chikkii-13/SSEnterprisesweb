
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
  const inTransit = bookings.filter(
    (b) => b.status === "In Transit"
  ).length;
  const delivered = bookings.filter(
    (b) => b.status === "Delivered"
  ).length;

  return (
    <div className="mybooking-page">

      {/* PAGE HEADER */}
      <div className="booking-header">
        <div className="booking-heading-content">
          <span className="booking-eyebrow">
            <span className="eyebrow-line"></span>
            SHIPMENT MANAGEMENT
          </span>

          <h1>My <span>Bookings</span></h1>

          <p>
            Every shipment, every destination, all organised in one place.
          </p>
        </div>

        <div className="booking-header-right">
          <div className="booking-total">
            <div className="total-icon">▤</div>
            <div>
              <strong>{totalBookings}</strong>
              <span>Total Shipments</span>
            </div>
          </div>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="booking-summary">

        <div className="summary-card total-card">
          <div className="summary-top">
            <span className="summary-icon">▤</span>
            <span className="summary-caption">ALL TIME</span>
          </div>

          <div>
            <h2>{totalBookings}</h2>
            <span className="summary-title">Total Bookings</span>
            <p>Your complete shipment history</p>
          </div>
        </div>

        <div className="summary-card transit-card">
          <div className="summary-top">
            <span className="summary-icon">↗</span>
            <span className="summary-caption">ON THE WAY</span>
          </div>

          <div>
            <h2>{inTransit}</h2>
            <span className="summary-title">In Transit</span>
            <p>Shipments currently moving</p>
          </div>
        </div>

        <div className="summary-card delivered-card">
          <div className="summary-top">
            <span className="summary-icon">✓</span>
            <span className="summary-caption">COMPLETED</span>
          </div>

          <div>
            <h2>{delivered}</h2>
            <span className="summary-title">Delivered</span>
            <p>Successfully completed shipments</p>
          </div>
        </div>

      </div>

      {/* BOOKING HISTORY */}
      <section className="booking-list">

        <div className="booking-list-header">
          <div>
            <span className="booking-section-label">
              YOUR SHIPMENTS
            </span>
            <h2>Booking History</h2>
            <p>
              Review your parcel details, shipment progress and payments.
            </p>
          </div>

          <span className="history-count">
            {totalBookings} Records
          </span>
        </div>

        <div className="booking-list-content">

          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <article className="booking-card" key={booking.id}>

                {/* CARD TOP */}
                <div className="booking-card-top">

                  <div className="awb-info">
                    <div className="booking-label-row">
                      <span className="booking-label">AWB NUMBER</span>
                      <span className="booking-mini-dot"></span>
                      <span className="booking-date">{booking.date}</span>
                    </div>

                    <h3>{booking.awb}</h3>
                  </div>

                  <div className="booking-badges">

                    <span
                      className={`booking-status ${
                        booking.status === "Delivered"
                          ? "delivered"
                          : "transit"
                      }`}
                    >
                      <span className="status-dot"></span>
                      {booking.status}
                    </span>

                    <span
                      className={`payment-status ${
                        booking.payment === "Paid"
                          ? "paid"
                          : "unpaid"
                      }`}
                    >
                      <span>₹</span> {booking.payment}
                    </span>

                  </div>
                </div>

                <div className="booking-divider"></div>

                {/* BOOKING DETAILS */}
                <div className="booking-details">

                  <div className="booking-detail">
                    <span className="detail-icon">♙</span>
                    <div>
                      <span>RECEIVER</span>
                      <strong>{booking.receiver}</strong>
                    </div>
                  </div>

                  <div className="booking-detail">
                    <span className="detail-icon">⌖</span>
                    <div>
                      <span>DESTINATION</span>
                      <strong>{booking.destination}</strong>
                    </div>
                  </div>

                  <div className="booking-detail">
                    <span className="detail-icon">▣</span>
                    <div>
                      <span>PARCEL WEIGHT</span>
                      <strong>{booking.weight}</strong>
                    </div>
                  </div>

                  <div className="booking-detail amount-detail">
                    <span className="detail-icon">₹</span>
                    <div>
                      <span>BOOKING AMOUNT</span>
                      <strong className="booking-amount">
                        {booking.amount}
                      </strong>
                    </div>
                  </div>

                </div>

                {/* CARD FOOTER */}
                <div className="booking-card-footer">
                  <span>
                    <span className="footer-check">✓</span>
                    Shipment recorded successfully
                  </span>

                  <span className="booking-reference">
                    REF: {booking.id}
                  </span>
                </div>

              </article>
            ))
          ) : (
            <div className="empty-bookings">
              <div className="empty-icon">▤</div>
              <h3>No bookings yet</h3>
              <p>
                Your courier booking history will appear here once
                you book your first parcel.
              </p>
            </div>
          )}

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default MyBooking;

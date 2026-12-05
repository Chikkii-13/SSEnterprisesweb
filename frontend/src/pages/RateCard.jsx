
import React from "react";
import "./RateCard.css";

function RateCard() {
  const rates = [
    { zone: "Local", weight: "Up to 500 gm", price: "₹40" },
    { zone: "Local", weight: "Additional 500 gm", price: "₹20" },
    { zone: "Maharashtra", weight: "Up to 500 gm", price: "₹60" },
    { zone: "Maharashtra", weight: "Additional 500 gm", price: "₹30" },
    { zone: "Rest of India", weight: "Up to 500 gm", price: "₹80" },
    { zone: "Rest of India", weight: "Additional 500 gm", price: "₹40" }
  ];

  return (
    <div className="rate-page">

      <div className="rate-header">
        <div>
          <h1>Courier Rate Card</h1>
          <p>Check our courier delivery charges and pricing details.</p>
        </div>
        <div className="rate-icon">₹</div>
      </div>

      <div className="rate-info">
        <div className="rate-info-card">
          <h3>Local Delivery</h3>
          <h2>₹40</h2>
          <p>Starting price</p>
        </div>

        <div className="rate-info-card">
          <h3>Maharashtra</h3>
          <h2>₹60</h2>
          <p>Starting price</p>
        </div>

        <div className="rate-info-card">
          <h3>Rest of India</h3>
          <h2>₹80</h2>
          <p>Starting price</p>
        </div>
      </div>

      <div className="rate-table-section">
        <h2>Domestic Courier Charges</h2>
        <p className="rate-subtitle">
          Weight-wise courier pricing
        </p>

        <div className="rate-table-wrapper">
          <table className="rate-table">
            <thead>
              <tr>
                <th>Destination</th>
                <th>Weight</th>
                <th>Charges</th>
              </tr>
            </thead>

            <tbody>
              {rates.map((rate, index) => (
                <tr key={index}>
                  <td>{rate.zone}</td>
                  <td>{rate.weight}</td>
                  <td className="rate-price">{rate.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rate-notes">
        <h2>Important Information</h2>
        <ul>
          <li>Charges depend on parcel weight and destination.</li>
          <li>Additional charges may apply for special services.</li>
          <li>Remote area and special handling charges may vary.</li>
          <li>Final charges will be confirmed at the time of booking.</li>
        </ul>
      </div>

      <div className="rate-footer">
        <h3>Need Help With Courier Charges?</h3>
        <p>Contact SS Enterprises for more information about delivery rates.</p>
      </div>

    </div>
  );
}

export default RateCard;

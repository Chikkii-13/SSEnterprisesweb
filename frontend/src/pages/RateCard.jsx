
import React from "react";
import "./RateCard.css";
import Footer from "../components/Footer";

function RateCard() {
  const rates = [
    {
      dest: "LOCAL",
      values: ["27", "27", "27", "31", "34"]
    },
    {
      dest: "THANE / KALYAN / VASAI / PALGHAR / TALOJA",
      values: ["27", "33", "33", "35", "35"]
    },
    {
      dest: "AHMEDABAD / BNG / BENGAL / CH DELHI / HYDERABAD / GOA",
      values: ["40", "49", "73", "97", "39"]
    },
    {
      dest: "KOL",
      values: ["41", "48", "78", "116", "47"]
    },
    {
      dest: "UP / UT / RJ / HR / HP / JAMMU / PUNJAB / AP / GUJ / KR / KERALA / PONDA / CHERRY / TN / TELANGANA / MP / CNG / NAGPUR / YAVATMAL / AMRAVATI / AKOLA / CHANDRAPUR / WARDHA / GONDIA / HINGANGHAT",
      values: ["44", "49", "76", "109/102", "45"]
    },
    {
      dest: "WB / BIHAR / JHARKHAND / ODISHA",
      values: ["48", "54", "83", "128/125", "55"]
    },
    {
      dest: "GUWAHATI / ASSAM / GANGTOK / SHILLONG",
      values: ["52", "64", "85", "123/120", "56"]
    },
    {
      dest: "KASHMIR (ALL BY AIR / SURFACE ONLY CITY)",
      values: ["55", "70", "92", "128/122", "45"]
    },
    {
      dest: "PORT BLAIR / AGARTALA / IMPHAL",
      values: ["110", "110", "172", "287", "N/A"]
    }
  ];

  const weights = [
    "100 GM",
    "250 GM",
    "500 GM",
    "1 KG",
    "UP TO 50 KG"
  ];

  return (
    <div className="rate-page">

      <div className="rate-header">
        <h1>S S ENTERPRISES</h1>
        <h2>COURIER RATE CARD</h2>
        <p>Domestic Courier Charges</p>
      </div>

      <div className="rate-table-container">
        <table className="rate-table">
          <thead>
            <tr>
              <th rowSpan="3" className="dest-heading">DEST</th>
              <th colSpan="4">SURFACE</th>
              <th>AIR</th>
            </tr>


            <tr>
              {weights.map((weight, index) => (
                <th key={index}>{weight}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rates.map((item, index) => (
              <tr key={index}>
                <td className="destination">{item.dest}</td>
                {item.values.map((value, i) => (
                  <td key={i}>₹{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="air-section">
        <h3>IMPORTANT NOTE</h3>
        <p>
          PORT BLAIR / AGARTALA / IMPHAL HAS ONLY AIR SERVICE and 
          applicable rates will be under AIR rate given in the rate card.

        </p>
        <p>
          Fuel Charge : 20% <br />
          GST : 18% 
        </p>
      </div>

      <Footer/>

      <div className="rate-footer">
        <p>Thank you for choosing S S ENTERPRISES.</p>
      </div>

    </div>
  );
}

export default RateCard;

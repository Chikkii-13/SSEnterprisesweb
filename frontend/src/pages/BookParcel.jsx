
import React, { useState } from "react";
import "./BookParcel.css";
import Footer from "../components/Footer";

const API_URL = "http://127.0.0.1:5000/api/parcels";

const indianCities = [
  "Mumbai", "Pune", "Delhi", "New Delhi", "Bengaluru",
  "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Surat",
  "Jaipur", "Lucknow", "Nagpur", "Nashik", "Thane",
  "Navi Mumbai", "Indore", "Bhopal", "Patna", "Chandigarh",
  "Kochi", "Coimbatore", "Visakhapatnam", "Vadodara",
  "Rajkot", "Aurangabad", "Kolhapur", "Solapur",
  "Amritsar", "Ludhiana", "Dehradun", "Goa",
  "Mysuru", "Mangaluru", "Varanasi", "Kanpur",
  "Gurugram", "Noida", "Faridabad", "Other"
];

const countryCities = {
  India: indianCities,

  USA: [
    "New York", "Los Angeles", "Chicago", "Houston",
    "San Francisco", "Washington DC", "Boston", "Miami",
    "Seattle", "Dallas", "Austin", "Las Vegas",
    "San Diego", "Philadelphia", "Orlando", "Other"
  ],

  UK: [
    "London", "Manchester", "Birmingham", "Liverpool",
    "Leeds", "Bristol", "Glasgow", "Edinburgh",
    "Oxford", "Cambridge", "Nottingham", "Other"
  ],

  UAE: [
    "Dubai", "Abu Dhabi", "Sharjah", "Ajman",
    "Al Ain", "Ras Al Khaimah", "Fujairah", "Other"
  ],

  Canada: [
    "Toronto", "Vancouver", "Montreal", "Ottawa",
    "Calgary", "Edmonton", "Winnipeg", "Quebec City",
    "Halifax", "Other"
  ],

  Australia: [
    "Sydney", "Melbourne", "Brisbane", "Perth",
    "Adelaide", "Canberra", "Gold Coast", "Hobart",
    "Other"
  ],

  Singapore: ["Singapore"],

  Germany: [
    "Berlin", "Munich", "Frankfurt", "Hamburg",
    "Cologne", "Stuttgart", "Dusseldorf", "Other"
  ],

  France: [
    "Paris", "Lyon", "Marseille", "Nice",
    "Toulouse", "Bordeaux", "Lille", "Other"
  ],

  Japan: [
    "Tokyo", "Osaka", "Kyoto", "Yokohama",
    "Nagoya", "Sapporo", "Kobe", "Hiroshima", "Other"
  ],

  China: [
    "Beijing", "Shanghai", "Guangzhou", "Shenzhen",
    "Chengdu", "Wuhan", "Hangzhou", "Other"
  ],

  Nepal: [
    "Kathmandu", "Pokhara", "Lalitpur",
    "Biratnagar", "Bhaktapur", "Other"
  ],

  Bangladesh: [
    "Dhaka", "Chittagong", "Khulna",
    "Sylhet", "Rajshahi", "Other"
  ],

  SriLanka: [
    "Colombo", "Kandy", "Galle",
    "Negombo", "Jaffna", "Other"
  ],

  SaudiArabia: [
    "Riyadh", "Jeddah", "Mecca",
    "Medina", "Dammam", "Other"
  ],

  Qatar: [
    "Doha", "Al Rayyan", "Al Wakrah",
    "Lusail", "Other"
  ],

  Malaysia: [
    "Kuala Lumpur", "Penang", "Johor Bahru",
    "Malacca", "Ipoh", "Other"
  ],

  Thailand: [
    "Bangkok", "Phuket", "Pattaya",
    "Chiang Mai", "Krabi", "Other"
  ],

  Italy: [
    "Rome", "Milan", "Venice",
    "Florence", "Naples", "Other"
  ],

  Netherlands: [
    "Amsterdam", "Rotterdam", "The Hague",
    "Utrecht", "Eindhoven", "Other"
  ],

  NewZealand: [
    "Auckland", "Wellington", "Christchurch",
    "Hamilton", "Queenstown", "Other"
  ]
};

const countries = [
  { value: "India", label: "India" },
  { value: "USA", label: "United States" },
  { value: "UK", label: "United Kingdom" },
  { value: "UAE", label: "United Arab Emirates" },
  { value: "Canada", label: "Canada" },
  { value: "Australia", label: "Australia" },
  { value: "Singapore", label: "Singapore" },
  { value: "Germany", label: "Germany" },
  { value: "France", label: "France" },
  { value: "Japan", label: "Japan" },
  { value: "China", label: "China" },
  { value: "Nepal", label: "Nepal" },
  { value: "Bangladesh", label: "Bangladesh" },
  { value: "SriLanka", label: "Sri Lanka" },
  { value: "SaudiArabia", label: "Saudi Arabia" },
  { value: "Qatar", label: "Qatar" },
  { value: "Malaysia", label: "Malaysia" },
  { value: "Thailand", label: "Thailand" },
  { value: "Italy", label: "Italy" },
  { value: "Netherlands", label: "Netherlands" },
  { value: "NewZealand", label: "New Zealand" }
];

function BookParcel() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("ssCurrentUser") || "null"
  );

  const initialFormData = {
    senderName: user?.fullName || user?.name || "",
    senderMobile: user?.mobile || "",
    pickupAddress: "",
    senderCity: "",
    senderPin: "",

    receiverName: "",
    receiverMobile: "",
    deliveryAddress: "",
    destinationCity: "",
    destinationPin: "",

    shipmentCategory: "Domestic",
    destinationCountry: "India",
    transportMode: "Surface",

    parcelType: "",
    weight: "",
    length: "",
    width: "",
    height: "",
    deliveryService: "",
    description: "",
    pickup: "home",
    instructions: ""
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value
      };

      if (name === "shipmentCategory") {
        if (value === "Domestic") {
          updated.destinationCountry = "India";
          updated.destinationCity = "";
        } else {
          updated.destinationCountry = "";
          updated.destinationCity = "";
        }
      }

      if (name === "destinationCountry") {
        updated.destinationCity = "";
      }

      return updated;
    });

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    try {
      setSubmitting(true);
      setMessage("");

      const token = localStorage.getItem("ssToken");

      if (!token) {
        throw new Error("Please login before booking a parcel.");
      }

      const bookingData = {
        ...formData,
        weight: Number(formData.weight),
        length: formData.length ? Number(formData.length) : null,
        width: formData.width ? Number(formData.width) : null,
        height: formData.height ? Number(formData.height) : null
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(bookingData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit booking. Please try again."
        );
      }

      const referenceNumber =
        data.booking?.bookingId ||
        data.parcel?.bookingId ||
        data.bookingId ||
        "";

      setMessage(
        referenceNumber
          ? `Booking request submitted successfully! Your reference number is ${referenceNumber}`
          : data.message || "Booking request submitted successfully!"
      );

      setFormData({
        ...initialFormData,
        senderName: user?.fullName || user?.name || "",
        senderMobile: user?.mobile || ""
      });

    } catch (error) {
      console.error("Booking submission error:", error);
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      ...initialFormData,
      senderName: user?.fullName || user?.name || "",
      senderMobile: user?.mobile || ""
    });
    setMessage("");
  };

  const destinationCities =
    countryCities[formData.destinationCountry] || [];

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
            {(user?.fullName || user?.name || "C")
              .charAt(0)
              .toUpperCase()}
          </div>
          <div>
            <strong>{user?.fullName || user?.name || "Customer"}</strong>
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
          <span>5 SECTIONS</span>
        </div>

        <div className="progress-steps">
          <span>01 Sender</span>
          <span>02 Receiver</span>
          <span>03 Category</span>
          <span>04 Parcel</span>
          <span>05 Pickup</span>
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
              <label>Sender City *</label>
              <select
                name="senderCity"
                value={formData.senderCity}
                onChange={handleChange}
                required
              >
                <option value="">Select sender city</option>
                {indianCities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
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
              <label>Destination Country *</label>
              <select
                name="destinationCountry"
                value={formData.destinationCountry}
                onChange={handleChange}
                required
              >
                {formData.shipmentCategory === "Domestic" ? (
                  <option value="India">India</option>
                ) : (
                  <>
                    <option value="">Select destination country</option>
                    {countries
                      .filter((country) => country.value !== "India")
                      .map((country) => (
                        <option key={country.value} value={country.value}>
                          {country.label}
                        </option>
                      ))}
                  </>
                )}
              </select>
            </div>

            <div className="booking-field">
              <label>Destination City *</label>

              <input
                type="text"
                name="destinationCity"
                value={formData.destinationCity}
                onChange={handleChange}
                placeholder={
                  !formData.destinationCountry
                    ? "Select destination country first"
                    : "Search or enter destination city"
                }
                list="destination-city-options"
                required
                disabled={
                  formData.shipmentCategory === "International" &&
                  !formData.destinationCountry
                }
                autoComplete="off"
              />

              <datalist id="destination-city-options">
                {destinationCities
                  .filter((city) => city !== "Other")
                  .map((city) => (
                    <option key={city} value={city} />
                  ))}
              </datalist>
            </div>

            <div className="booking-field">
              <label>
                {formData.shipmentCategory === "Domestic"
                  ? "Destination PIN Code *"
                  : "Destination Postal Code *"}
              </label>
              <input
                name="destinationPin"
                value={formData.destinationPin}
                onChange={handleChange}
                placeholder={
                  formData.shipmentCategory === "Domestic"
                    ? "6-digit PIN code"
                    : "Enter postal code"
                }
                required
              />
            </div>
          </div>
        </section>

        {/* SHIPMENT CATEGORY */}

        <section className="form-section">
          <div className="form-section-heading">
            <span className="section-number">03</span>
            <div>
              <h2>Shipment Category</h2>
              <p>Select your shipment destination and transport method.</p>
            </div>
          </div>

          <div className="booking-grid">
            <div className="booking-field">
              <label>Shipment Type *</label>
              <select
                name="shipmentCategory"
                value={formData.shipmentCategory}
                onChange={handleChange}
                required
              >
                <option value="Domestic">Domestic – Within India</option>
                <option value="International">International – Outside India</option>
              </select>
            </div>

            <div className="booking-field">
              <label>Transport Mode *</label>
              <select
                name="transportMode"
                value={formData.transportMode}
                onChange={handleChange}
                required
              >
                <option value="Air">Air Transport</option>
                <option value="Surface">Surface Transport</option>
              </select>
            </div>
          </div>
        </section>

        {/* PARCEL */}

        <section className="form-section">
          <div className="form-section-heading">
            <span className="section-number">04</span>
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
            <span className="section-number">05</span>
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
          <div className="booking-success" role="status">
            <span>
              {message.startsWith("Booking request") ? "✓" : "!"}
            </span>
            {message}
          </div>
        )}

        {/* ACTIONS */}

        <div className="booking-actions">
          <button
            type="button"
            className="booking-reset"
            onClick={handleReset}
            disabled={submitting}
          >
            Clear Form
          </button>

          <button
            type="submit"
            className="booking-submit"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Booking"}
            {!submitting && <span> →</span>}
          </button>
        </div>

      </form>

      <Footer />
    </div>
  );
}

export default BookParcel;

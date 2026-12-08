
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DeliveryNetwork.css";
import Footer from "../components/Footer";

const domesticCities = [
  "Mumbai", "Pune", "Delhi", "Bengaluru",
  "Hyderabad", "Chennai", "Kolkata", "Ahmedabad",
  "Jaipur", "Lucknow", "Nagpur", "Nashik",
  "Surat", "Indore", "Chandigarh", "Goa"
];

const internationalCountries = [
  "United Arab Emirates",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Singapore",
  "Germany",
  "France",
  "Japan",
  "Nepal",
  "Saudi Arabia",
  "Malaysia"
];

const destinationDetails = {
  Mumbai: {
    country: "India",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1200",
    description: "Discover Mumbai, India's vibrant financial capital, known for its iconic coastline, historic landmarks and lively streets.",
    attractions: ["Gateway of India", "Marine Drive", "Elephanta Caves"],
    type: "Domestic Destination"
  },
  Pune: {
    country: "India",
    image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=1200",
    description: "Pune is known for its educational institutions, cultural heritage and growing business community.",
    attractions: ["Shaniwar Wada", "Aga Khan Palace", "Sinhagad Fort"],
    type: "Domestic Destination"
  },
  Delhi: {
    country: "India",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200",
    description: "Explore India's capital, a city filled with historic monuments, vibrant markets and modern landmarks.",
    attractions: ["India Gate", "Red Fort", "Qutub Minar"],
    type: "Domestic Destination"
  },
  Bengaluru: {
    country: "India",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=1200",
    description: "Bengaluru is a major technology and business hub, known for its pleasant atmosphere and modern city life.",
    attractions: ["Lalbagh Botanical Garden", "Bangalore Palace", "Cubbon Park"],
    type: "Domestic Destination"
  },
  Hyderabad: {
    country: "India",
    image: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?w=1200",
    description: "Hyderabad blends historic architecture with a thriving technology and business sector.",
    attractions: ["Charminar", "Golconda Fort", "Hussain Sagar"],
    type: "Domestic Destination"
  },
  Chennai: {
    country: "India",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200",
    description: "Chennai is a coastal city known for its culture, heritage, industries and beautiful beaches.",
    attractions: ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George"],
    type: "Domestic Destination"
  },
  Kolkata: {
    country: "India",
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?w=1200",
    description: "Kolkata is celebrated for its colonial architecture, literature, art and cultural heritage.",
    attractions: ["Victoria Memorial", "Howrah Bridge", "Dakshineswar Temple"],
    type: "Domestic Destination"
  },
  Ahmedabad: {
    country: "India",
    image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=1200",
    description: "Ahmedabad is a growing commercial centre with a rich heritage and vibrant local culture.",
    attractions: ["Sabarmati Ashram", "Adalaj Stepwell", "Kankaria Lake"],
    type: "Domestic Destination"
  },
  Jaipur: {
    country: "India",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1200",
    description: "Jaipur, the Pink City, is famous for its royal palaces, colourful markets and historic forts.",
    attractions: ["Hawa Mahal", "Amber Fort", "City Palace"],
    type: "Domestic Destination"
  },
  Lucknow: {
    country: "India",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1200",
    description: "Lucknow is known for its elegant architecture, traditional cuisine and cultural heritage.",
    attractions: ["Bara Imambara", "Rumi Darwaza", "Chota Imambara"],
    type: "Domestic Destination"
  },
  Nagpur: {
    country: "India",
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1200",
    description: "Nagpur is an important central Indian city known for its oranges, lakes and growing commercial activity.",
    attractions: ["Deekshabhoomi", "Futala Lake", "Ambazari Lake"],
    type: "Domestic Destination"
  },
  Nashik: {
    country: "India",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200",
    description: "Nashik is known for its temples, vineyards and scenic surroundings.",
    attractions: ["Trimbakeshwar Temple", "Pandavleni Caves", "Sula Vineyards"],
    type: "Domestic Destination"
  },
  Surat: {
    country: "India",
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1200",
    description: "Surat is a major commercial city recognised for its textile and diamond industries.",
    attractions: ["Dumas Beach", "Dutch Garden", "Sarthana Nature Park"],
    type: "Domestic Destination"
  },
  Indore: {
    country: "India",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200",
    description: "Indore is a lively commercial city known for its food culture and historic landmarks.",
    attractions: ["Rajwada Palace", "Lal Bagh Palace", "Sarafa Bazaar"],
    type: "Domestic Destination"
  },
  Chandigarh: {
    country: "India",
    image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=1200",
    description: "Chandigarh is known for its planned architecture, green spaces and modern urban design.",
    attractions: ["Rock Garden", "Sukhna Lake", "Rose Garden"],
    type: "Domestic Destination"
  },
  Goa: {
    country: "India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200",
    description: "Goa is a coastal destination known for its beaches, Portuguese heritage and scenic landscapes.",
    attractions: ["Baga Beach", "Fort Aguada", "Basilica of Bom Jesus"],
    type: "Domestic Destination"
  },
  "United Arab Emirates": {
    country: "UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200",
    description: "Explore the UAE, known for its modern architecture, international business hubs and remarkable city experiences.",
    attractions: ["Burj Khalifa", "Palm Jumeirah", "Dubai Marina"],
    type: "International Destination"
  },
  "United States": {
    country: "USA",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200",
    description: "Discover the United States, a country with diverse cities, iconic skylines and global business destinations.",
    attractions: ["New York City", "Grand Canyon", "Golden Gate Bridge"],
    type: "International Destination"
  },
  "United Kingdom": {
    country: "UK",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200",
    description: "Explore the United Kingdom, famous for its historic architecture, cultural attractions and international connections.",
    attractions: ["Big Ben", "Tower Bridge", "Buckingham Palace"],
    type: "International Destination"
  },
  Canada: {
    country: "Canada",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1200",
    description: "Canada is known for its beautiful landscapes, welcoming cities and international business connections.",
    attractions: ["CN Tower", "Niagara Falls", "Banff National Park"],
    type: "International Destination"
  },
  Australia: {
    country: "Australia",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200",
    description: "Australia offers vibrant cities, famous coastal landmarks and a strong international business environment.",
    attractions: ["Sydney Opera House", "Harbour Bridge", "Great Barrier Reef"],
    type: "International Destination"
  },
  Singapore: {
    country: "Singapore",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200",
    description: "Singapore is a modern global destination known for its impressive skyline, gardens and international business environment.",
    attractions: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa"],
    type: "International Destination"
  },
  Germany: {
    country: "Germany",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200",
    description: "Germany is known for its historic cities, engineering, technology and strong business connections.",
    attractions: ["Brandenburg Gate", "Neuschwanstein Castle", "Cologne Cathedral"],
    type: "International Destination"
  },
  France: {
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
    description: "France is famous for its architecture, art, fashion and world-renowned cultural landmarks.",
    attractions: ["Eiffel Tower", "Louvre Museum", "Palace of Versailles"],
    type: "International Destination"
  },
  Japan: {
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200",
    description: "Japan combines advanced technology, traditional culture and remarkable city experiences.",
    attractions: ["Mount Fuji", "Tokyo Tower", "Fushimi Inari Shrine"],
    type: "International Destination"
  },
  Nepal: {
    country: "Nepal",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200",
    description: "Nepal is known for its Himalayan landscapes, historic temples and rich cultural traditions.",
    attractions: ["Mount Everest", "Pashupatinath Temple", "Pokhara"],
    type: "International Destination"
  },
  "Saudi Arabia": {
    country: "Saudi Arabia",
    image: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=1200",
    description: "Saudi Arabia is an important regional destination with historic sites and growing international business activity.",
    attractions: ["AlUla", "Masjid al-Haram", "Kingdom Centre"],
    type: "International Destination"
  },
  Malaysia: {
    country: "Malaysia",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200",
    description: "Malaysia is known for its modern skyline, tropical landscapes and diverse cultural experiences.",
    attractions: ["Petronas Towers", "Batu Caves", "Langkawi"],
    type: "International Destination"
  }
};

const journeySteps = [
  {
    number: "01",
    icon: "📋",
    title: "Booking",
    description: "Share your parcel and delivery details."
  },
  {
    number: "02",
    icon: "📦",
    title: "Collection",
    description: "Prepare your parcel for dispatch."
  },
  {
    number: "03",
    icon: "🚚",
    title: "In Transit",
    description: "Your shipment begins its journey."
  },
  {
    number: "04",
    icon: "🏠",
    title: "Delivery",
    description: "The parcel reaches its destination."
  }
];

function DeliveryNetwork() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("domestic");
  const [search, setSearch] = useState("");
  const [selectedDestination, setSelectedDestination] = useState("Mumbai");

  const destinations =
    activeTab === "domestic"
      ? domesticCities
      : internationalCountries;

  const filteredDestinations = useMemo(() => {
    return destinations.filter((item) =>
      item.toLowerCase().includes(search.trim().toLowerCase())
    );
  }, [destinations, search]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearch("");

    setSelectedDestination(
      tab === "domestic"
        ? domesticCities[0]
        : internationalCountries[0]
    );
  };

  const handleBooking = () => {
    navigate("/book-parcel");
  };

  // Select a destination and smoothly scroll to its details
  const handleDestinationClick = (item) => {
    setSelectedDestination(item);

    setTimeout(() => {
      document.getElementById("destination-details")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);
  };

  const selectedDetails = destinationDetails[selectedDestination] || {
    country: activeTab === "domestic" ? "India" : selectedDestination,
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200",
    description: `${selectedDestination} is one of the destinations listed in our directory. Contact SS Enterprises to enquire about sending parcels and checking route availability.`,
    attractions: ["Local landmarks", "Business centres", "Popular destinations"],
    type: activeTab === "domestic"
      ? "Domestic Destination"
      : "International Destination"
  };

  return (
    <div className="network-page">

      {/* HERO SECTION */}
      <section className="network-hero">
        <div className="network-hero-background">
          <div className="network-orbit orbit-one"></div>
          <div className="network-orbit orbit-two"></div>
          <div className="network-orbit orbit-three"></div>
        </div>

        <div className="network-hero-inner">
          <div className="network-hero-content">
            <div className="network-eyebrow">
              <span className="eyebrow-line"></span>
              SS ENTERPRISES · OUR NETWORK
            </div>

            <h1>
              Every Journey
              <br />
              <span>Starts With Trust.</span>
            </h1>

            <p>
              From nearby cities to destinations across borders,
              explore the places you can enquire about for your
              next courier journey with SS Enterprises.
            </p>

            <div className="network-hero-actions">
              <button
                className="network-primary-button"
                onClick={() =>
                  document.getElementById("network-explorer")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Destinations <span>↗</span>
              </button>

              <button
                className="network-outline-button"
                onClick={handleBooking}
              >
                Book a Parcel
              </button>
            </div>

            <div className="network-hero-note">
              <span>✦</span>
              Connecting people, parcels and possibilities.
            </div>
          </div>

          <div className="network-hero-visual">
            <div className="network-globe-card">
              <div className="globe-card-top">
                <span>SS</span>
                <small>EXPRESS NETWORK</small>
              </div>

              <div className="network-globe">
                <div className="globe-inner">
                  <span className="globe-center">✦</span>
                  <span className="globe-point point-one"></span>
                  <span className="globe-point point-two"></span>
                  <span className="globe-point point-three"></span>
                  <span className="globe-point point-four"></span>
                  <span className="globe-connection connection-one"></span>
                  <span className="globe-connection connection-two"></span>
                  <span className="globe-connection connection-three"></span>
                </div>
              </div>

              <div className="globe-card-bottom">
                <div>
                  <strong>Local to Global</strong>
                  <span>Explore our destinations</span>
                </div>
                <span className="globe-arrow">↗</span>
              </div>
            </div>

            <div className="floating-location location-left">
              <span>📍</span>
              <div>
                <strong>India</strong>
                <small>Domestic destinations</small>
              </div>
            </div>

            <div className="floating-location location-right">
              <span>🌍</span>
              <div>
                <strong>Worldwide</strong>
                <small>International enquiries</small>
              </div>
            </div>
          </div>
        </div>

        <div className="network-hero-bottom">
          <span>01 / DESTINATION DISCOVERY</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="network-intro">
        <div className="network-intro-left">
          <span className="network-section-label">
            MORE THAN A DESTINATION
          </span>

          <h2>
            Bringing Your
            <br />
            World <em>Closer.</em>
          </h2>
        </div>

        <div className="network-intro-right">
          <p>
            Every parcel has a destination and every destination
            has a story. Explore our destination directory and
            contact us to check service availability for your route.
          </p>

          <div className="network-intro-line">
            <span></span>
            YOUR JOURNEY, OUR COMMITMENT
          </div>
        </div>
      </section>

      {/* DESTINATION EXPLORER */}
      <section
        className="network-explorer"
        id="network-explorer"
      >
        <div className="network-section-heading">
          <div>
            <span className="network-section-label">
              FIND YOUR DESTINATION
            </span>

            <h2>
              Explore Our <em>Network.</em>
            </h2>

            <p>
              Search through our listed domestic and international
              destinations.
            </p>
          </div>

          <div className="network-heading-number">
            <span>01</span>
            DESTINATION DIRECTORY
          </div>
        </div>

        {/* STATS */}
        <div className="network-stats">
          <div className="network-stat">
            <span className="network-stat-icon">🇮🇳</span>
            <div>
              <strong>{domesticCities.length.toString().padStart(2, "0")}</strong>
              <p>Domestic cities listed</p>
            </div>
          </div>

          <div className="network-stat">
            <span className="network-stat-icon">🌍</span>
            <div>
              <strong>{internationalCountries.length.toString().padStart(2, "0")}</strong>
              <p>Countries listed</p>
            </div>
          </div>

          <div className="network-stat">
            <span className="network-stat-icon">✉️</span>
            <div>
              <strong>01</strong>
              <p>Simple booking journey</p>
            </div>
          </div>
        </div>

        {/* EXPLORER PANEL */}
        <div className="network-explorer-panel">
          <div className="network-explorer-top">
            <div className="network-tabs">
              <button
                type="button"
                className={activeTab === "domestic" ? "active" : ""}
                onClick={() => handleTabChange("domestic")}
              >
                <span>🇮🇳</span>
                Domestic
                <small>{domesticCities.length}</small>
              </button>

              <button
                type="button"
                className={activeTab === "international" ? "active" : ""}
                onClick={() => handleTabChange("international")}
              >
                <span>🌍</span>
                International
                <small>{internationalCountries.length}</small>
              </button>
            </div>

            <div className="network-search">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search a city or country..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search destinations"
              />

              {search && (
                <button
                  type="button"
                  className="network-clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          <div className="network-results-heading">
            <div>
              <span>
                {activeTab === "domestic"
                  ? "INDIA DESTINATIONS"
                  : "INTERNATIONAL DESTINATIONS"}
              </span>

              <h3>
                {activeTab === "domestic"
                  ? "Across India"
                  : "Beyond Borders"}
              </h3>
            </div>

            <p>
              Showing {filteredDestinations.length} of {destinations.length}
            </p>
          </div>

          {/* DESTINATION GRID */}
          <div className="network-destination-grid">
            {filteredDestinations.length > 0 ? (
              filteredDestinations.map((item, index) => (
                <button
                  type="button"
                  className={`network-destination-card ${
                    selectedDestination === item ? "selected" : ""
                  }`}
                  key={item}
                  onClick={() => handleDestinationClick(item)}
                >
                  <div className="destination-card-top">
                    <span className="destination-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="destination-pin">
                      {activeTab === "domestic" ? "⌖" : "◎"}
                    </span>
                  </div>

                  <h3>{item}</h3>

                  <span className="destination-country">
                    {activeTab === "domestic"
                      ? "India"
                      : "International"}
                  </span>

                  <div className="destination-card-bottom">
                    <span>
                      {selectedDestination === item
                        ? "Selected"
                        : "View destination"}
                    </span>

                    <span>
                      {selectedDestination === item ? "✓" : "↗"}
                    </span>
                  </div>
                </button>
              ))
            ) : (
              <div className="network-no-results">
                <span>⌕</span>
                <h3>No destination found</h3>
                <p>Try another city or country name.</p>

                <button
                  type="button"
                  onClick={() => setSearch("")}
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>

          {/* DESTINATION DETAILS */}
          <div
            className="network-destination-details"
            id="destination-details"
            key={selectedDestination}
          >
            <div className="destination-detail-image">
              <img
                src={selectedDetails.image}
                alt={`${selectedDestination} destination`}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200";
                }}
              />

              <span className="destination-image-tag">
                {selectedDetails.type}
              </span>
            </div>

            <div className="destination-detail-content">
              <span className="network-section-label">
                YOUR DESTINATION SPOTLIGHT
              </span>

              <h2>{selectedDestination}</h2>

              <p className="destination-detail-country">
                📍 {selectedDetails.country}
              </p>

              <p className="destination-detail-description">
                {selectedDetails.description}
              </p>

              <div className="destination-attractions">
                <h3>Popular Places</h3>

                <div className="destination-attraction-list">
                  {selectedDetails.attractions.map((place) => (
                    <span key={place}>✦ {place}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* PARCEL JOURNEY */}
          <div className="network-spotlight">
            <div className="spotlight-main">
              <span className="network-section-label">
                THE DELIVERY EXPERIENCE
              </span>

              <div className="spotlight-location-icon">
                {activeTab === "domestic" ? "🇮🇳" : "🌍"}
              </div>

              <p className="spotlight-caption">
                YOUR SELECTED DESTINATION
              </p>

              <h2>{selectedDestination}</h2>

              <p className="spotlight-description">
                Interested in sending a parcel here? Start your
                booking enquiry and confirm route availability,
                charges and delivery timelines with our team.
              </p>

              <button
                className="spotlight-button"
                onClick={handleBooking}
              >
                Start Your Booking <span>→</span>
              </button>
            </div>

            <div className="spotlight-route">
              <div className="spotlight-route-heading">
                <span>THE PARCEL JOURNEY</span>
                <span>01 — 04</span>
              </div>

              <div className="spotlight-route-step">
                <span className="route-step-dot"></span>
                <div>
                  <strong>Booking & Collection</strong>
                  <small>Parcel details and pickup</small>
                </div>
                <span className="route-step-number">01</span>
              </div>

              <div className="spotlight-route-step">
                <span className="route-step-dot"></span>
                <div>
                  <strong>Processing & Transit</strong>
                  <small>Shipment movement</small>
                </div>
                <span className="route-step-number">02</span>
              </div>

              <div className="spotlight-route-step">
                <span className="route-step-dot"></span>
                <div>
                  <strong>Destination Handling</strong>
                  <small>Arrival and local processing</small>
                </div>
                <span className="route-step-number">03</span>
              </div>

              <div className="spotlight-route-step last">
                <span className="route-step-dot"></span>
                <div>
                  <strong>{selectedDestination}</strong>
                  <small>Intended destination</small>
                </div>
                <span className="route-step-number">04</span>
              </div>
            </div>
          </div>

          <p className="network-disclaimer">
            <span>ⓘ</span>
            Destinations shown are directory examples, not confirmed
            service coverage. Please contact SS Enterprises to verify
            availability, delivery timelines and charges before booking.
          </p>
        </div>
      </section>

      {/* SERVICE APPROACH */}
      <section className="network-service-section">
        <div className="network-service-heading">
          <span className="network-section-label">
            SHIPPING MADE SIMPLE
          </span>

          <h2>
            One Partner.
            <br />
            <em>Every Important Journey.</em>
          </h2>

          <p>
            Whether you are sending a document, a personal parcel
            or a business shipment, begin with the right booking details.
          </p>
        </div>

        <div className="network-service-grid">
          <div className="network-service-card">
            <span className="service-card-number">01</span>
            <div className="service-card-icon">📄</div>
            <h3>Documents</h3>
            <p>
              Enquire about sending important papers,
              letters and business documents.
            </p>
            <span className="service-card-arrow">↗</span>
          </div>

          <div className="network-service-card">
            <span className="service-card-number">02</span>
            <div className="service-card-icon">📦</div>
            <h3>Personal Parcels</h3>
            <p>
              Make your parcel booking enquiry for
              personal shipments and packages.
            </p>
            <span className="service-card-arrow">↗</span>
          </div>

          <div className="network-service-card">
            <span className="service-card-number">03</span>
            <div className="service-card-icon">🏢</div>
            <h3>Business Shipments</h3>
            <p>
              Enquire about courier requirements
              for regular business dispatches.
            </p>
            <span className="service-card-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* PARCEL JOURNEY */}
      <section className="network-journey">
        <div className="network-journey-heading">
          <div>
            <span className="network-section-label">
              THE PROCESS
            </span>

            <h2>
              From Here
              <br />
              To <em>There.</em>
            </h2>
          </div>

          <p>
            A parcel journey has many steps. Here's a simple
            overview of how the process works.
          </p>
        </div>

        <div className="journey-steps">
          {journeySteps.map((step) => (
            <div className="journey-step" key={step.number}>
              <div className="journey-step-top">
                <span>{step.number}</span>
                <span className="journey-step-icon">
                  {step.icon}
                </span>
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className="journey-step-line"></div>
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="network-closing">
        <div className="closing-decoration">SS</div>

        <div className="network-closing-content">
          <span className="network-section-label">
            YOUR NEXT DELIVERY STARTS HERE
          </span>

          <h2>
            Wherever It Goes,
            <br />
            <em>Start With Us.</em>
          </h2>

          <p>
            Ready to send a parcel? Begin your booking
            journey with SS Enterprises.
          </p>

          <button
            className="network-closing-button"
            onClick={handleBooking}
          >
            Book Your Parcel <span>↗</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default DeliveryNetwork;

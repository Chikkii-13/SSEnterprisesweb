
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="ss-footer">

      <div className="footer-top-line"></div>

      <div className="ss-footer-main">

        {/* Company Branding */}
        <div className="footer-brand-section">
          <div className="footer-brand-heading">
            <div className="footer-logo">SS</div>

            <div className="footer-company-names">
              <h2>SS ENTERPRISES</h2>
              <span>SHRAVAANI EXPRESS SERVICES</span>
            </div>
          </div>

          <p className="footer-description">
            Your trusted delivery partner. We connect destinations
            with reliability, care and commitment.
          </p>

          <div className="footer-trust-label">
            <span></span>
            TRUSTED COURIER & LOGISTICS PARTNER
          </div>
        </div>

        {/* Contact Details */}
        <div className="footer-contact-section">
          <span className="footer-section-label">GET IN TOUCH</span>
          <h3>Let's Connect.</h3>

          <div className="footer-contact-item">
            <div className="footer-contact-icon">☎</div>
            <div>
              <small>CALL US</small>

              <p>
                <a href="tel:9967821001">9967821001</a>
              </p>

              <p>
                <a href="tel:7506541204">7506541204</a>
              </p>
            </div>
          </div>

          <div className="footer-contact-item">
            <div className="footer-contact-icon">⌖</div>
            <div>
              <small>VISIT OUR OFFICE</small>

              <p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Vikhroli+Shivai+CHS+705+B-Wing+Vikhroli+East+Mumbai+400083"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vikhroli Shivai CHS,<br />
                  705, B-Wing, Vikhroli East,<br />
                  Mumbai - 400083
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Brand Promise */}
        <div className="footer-promise-section">
          <span className="footer-section-label">OUR PROMISE</span>

          <h2>
            Delivering Trust,
            <br />
            <em>Every Mile.</em>
          </h2>

          <div className="footer-promise-line"></div>

          <p>Every parcel matters. Every delivery counts.</p>
        </div>

      </div>

      <div className="ss-footer-bottom">
        <p>
          © {new Date().getFullYear()} SS Enterprises.
          All Rights Reserved.
        </p>

        <div className="footer-bottom-center">
          RELIABLE <span>•</span> SECURE <span>•</span> ON TIME
        </div>

        <p className="footer-bottom-brand">
          SHRAVANI EXPRESS SERVICES
        </p>
      </div>

    </footer>
  );
}

export default Footer;

import React from "react";
import "./AboutUs.css";
import Footer from "../components/Footer";
import foundersImage from "../images/Founders.jpeg";

function AboutUs() {
  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="hero-text">
          <span className="hero-label">OUR STORY · SINCE 2006</span>

          <h1>
            A Dream That
            <br />
            <span>Started Together.</span>
          </h1>

          <p>
            Some journeys begin with a destination.
            Ours began with two people, a dream,
            and the courage to build something together.
          </p>

          <a href="#our-story" className="hero-link">
            READ OUR STORY <span>↓</span>
          </a>
        </div>

        <div className="hero-year">
          <span>ESTABLISHED</span>
          <strong>2006</strong>
        </div>

        <div className="hero-bottom-text">
          BUILT WITH LOVE. CARRIED FORWARD WITH PRIDE.
        </div>
      </section>


      {/* PARENTS' STORY */}
      <section className="founders-section" id="our-story">
        <div className="founders-container">

          <div className="founders-visual">
            <div className="photo-frame">
              <img
                src={foundersImage}
                alt="The founders of Shravaani Express Services"
              />
            </div>

            <div className="photo-note">
              <span>THE PEOPLE BEHIND OUR STORY</span>
              <strong>One dream. Two hearts.</strong>
            </div>

            <div className="photo-year">2006</div>
          </div>

          <div className="founders-story">
            <span className="section-label">
              A STORY CLOSE TO OUR HEART
            </span>

            <h2>
              He Had a Dream.
              <br />
              <em>She Stood Beside Him.</em>
            </h2>

            <div className="story-line"></div>

            <p className="story-lead">
              And together, they built a beginning that became our legacy.
            </p>

            <p>
              My father came from a financially difficult background.
              Life was not always easy, but he carried the determination
              to build something of his own.
            </p>

            <p>
              After marrying my mother, they decided to take that
              step together. In 2006, my parents started this business
              with hard work, courage and faith in each other.
            </p>

            <p>
              They built it one step at a time. Through challenges,
              responsibilities and countless efforts, they created
              something that means much more to our family than just
              a business.
            </p>

            <div className="story-quote">
              "Their journey was never just about business.
              It was about believing in each other and never giving up."
            </div>

            <div className="founder-sign">
              <span>With love and gratitude,</span>
              <strong>My Mom & Dad</strong>
            </div>
          </div>

        </div>
      </section>


      {/* NEXT GENERATION + CLOSING */}
      <section className="legacy-section">
        <div className="legacy-content">

          <span className="section-label">
            THE STORY CONTINUES
          </span>

          <h2>
            Their Dream.
            <br />
            <em>My Responsibility.</em>
          </h2>

          <p>
            Growing up, I witnessed the dedication and hard work
            behind this business. Today, I feel proud to be a part
            of the journey they started together.
          </p>

          <p>
            As Shravani, I want to take their dream forward by
            bringing modern technology, new ideas and better
            ways of serving our customers, while keeping the
            values my parents built this business upon.
          </p>

          <p className="legacy-highlight">
            I am not starting a new story. I am continuing one
            that began with my parents in 2006.
          </p>

          <div className="shravani-signature">
            <span>With gratitude,</span>
            <strong>Shravani</strong>
            <small>Continuing the family legacy</small>
          </div>

        </div>

        <div className="legacy-bottom">
          <span></span>
          <p>SHRAVAANI EXPRESS SERVICES</p>
          <span></span>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutUs;

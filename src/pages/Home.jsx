
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

function Home() {
  const openWhatsApp = () => {
    window.open(
      "https://wa.me/918591551921?text=" +
        encodeURIComponent(
          "Hello PR Security System, I am interested in your CCTV services. Please share more details."
        ),
      "_blank"
    );
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-label">
          <ShieldCheck size={16} />
          YOUR SECURITY IS OUR PRIORITY
        </div>

      <h1 className="hero-title">
        Protect What
        <br />
        <span>Matters Most.</span>
      </h1>

        <p>
          Reliable CCTV installation, repair and surveillance
          solutions for shops, offices and commercial spaces.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn" onClick={openWhatsApp}>
            Get Free Consultation <ArrowRight size={18} />
          </button>

          <Link to="/services" className="secondary-btn">
            Explore Services
          </Link>
        </div>

        <div className="hero-note">
          <CheckCircle2 size={17} />
          CCTV solutions for your business
        </div>
      </div>

      <div className="hero-visual">
        <div className="surveillance-image-wrap">
          <img
            src="/security-monitoring-hero.webp"
            alt="PR Security System CCTV cameras and monitoring setup"
            className="surveillance-image"
          />

          <div className="monitoring-overlay">
            <div className="live-status">
              <span className="live-dot"></span>
              LIVE MONITORING
            </div>

            <h3>Complete Security Coverage</h3>
            <p>Smart CCTV Surveillance Solutions</p>
          </div>
        </div>

        <div className="monitoring-badge">
          <span className="badge-icon">✓</span>
          <div>
            <strong>24/7 Security</strong>
            <span>Stay protected</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

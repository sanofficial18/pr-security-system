
import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import WhyChooseUs from "./WhyChooseUs";

function About() {
  return (
    <>
      <section className="about-editorial">
        <div className="about-editorial-container">

          <div className="about-editorial-image">
            <img
              src="/projects/cctv-installation.jpg"
              alt="Professional CCTV surveillance installation"
            />

            <div className="about-image-caption">
              <ShieldCheck size={20} />
              <span>Security starts with the right protection.</span>
            </div>
          </div>

          <div className="about-editorial-content">
            <span className="about-eyebrow">
              WHO WE ARE
            </span>

            <h1>
              Your Safety.
              <br />
              <span>Our Commitment.</span>
            </h1>

            <div className="about-accent-line"></div>

            <p>
              At PR Security System, we believe every space
              deserves to feel safe. We provide practical CCTV
              and surveillance solutions that help protect
              businesses, workplaces and everyday spaces.
            </p>

            <div className="about-service-label">
              WHAT WE DO
            </div>

            <div className="about-service-tags">
              <span>CCTV Installation</span>
              <span>Repair & Maintenance</span>
              <span>DVR & NVR Setup</span>
            </div>

            <Link to="/contact" className="about-contact-link">
              Let's Secure Your Space
              <ArrowUpRight size={19} />
            </Link>
          </div>

        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}

export default About;

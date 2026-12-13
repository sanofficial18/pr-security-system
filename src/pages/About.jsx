
import React from "react";
import { CheckCircle2 } from "lucide-react";
import WhyChooseUs from "./WhyChooseUs";

function About() {
  const features = [
    "Solutions for shops and offices",
    "Professional installation assistance",
    "Reliable repair and maintenance",
    "Customer-focused service"
  ];

  return (
    <>
      <section className="about section reveal" id="about">
        <div className="section-tag">ABOUT OUR BUSINESS</div>
        <h2>Security Solutions You Can Trust</h2>

        <p className="section-description">
          PR Security System provides CCTV installation, repair
          and surveillance setup services. We help commercial
          customers improve the security of their workplaces
          with practical security solutions.
        </p>

        <div className="feature-grid">
          {features.map((feature) => (
            <div className="feature" key={feature}>
              <CheckCircle2 size={20} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}

export default About;

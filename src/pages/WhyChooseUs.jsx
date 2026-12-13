
import {
  ShieldCheck,
  Wrench,
  Headset,
  Settings
} from "lucide-react";

import "./WhyChooseUs.css";

const features = [
  {
    icon: ShieldCheck,
    title: "Reliable Security Solutions",
    description:
      "CCTV solutions designed to help protect your home, office and business."
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    description:
      "Careful camera installation, wiring and system configuration."
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Assistance with CCTV-related questions, troubleshooting and service requests."
  },
  {
    icon: Settings,
    title: "Customized Solutions",
    description:
      "Security setups planned according to your space and requirements."
  }
];

function WhyChooseUs() {
  return (
    <section className="why-section reveal" id="why-choose-us">
      <div className="why-container">

        <div className="why-heading">
          <span>WHY CHOOSE US</span>
          <h2>Why Choose PR Security System?</h2>
          <p>
            Your security matters to us. We provide CCTV
            solutions designed around your needs.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="why-card" key={index}>
                <div className="why-icon">
                  <Icon size={32} strokeWidth={1.8} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;

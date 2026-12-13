
import {
  Camera,
  Monitor,
  ShieldCheck,
  MessageCircle,
  Check,
  ArrowUpRight
} from "lucide-react";

import "./Packages.css";

const whatsapp = "918591551921";

const packages = [
  {
    name: "Basic",
    subtitle: "For small shops and homes",
    cameras: "2",
    cameraLabel: "CCTV Cameras",
    icon: Camera,
    features: [
      "DVR/NVR setup",
      "Basic installation",
      "Mobile viewing configuration",
      "System testing"
    ]
  },
  {
    name: "Standard",
    subtitle: "For growing businesses",
    cameras: "4",
    cameraLabel: "CCTV Cameras",
    icon: Monitor,
    popular: true,
    features: [
      "DVR/NVR setup",
      "Professional installation",
      "Mobile viewing configuration",
      "System testing",
      "Installation assistance"
    ]
  },
  {
    name: "Premium",
    subtitle: "For larger spaces",
    cameras: "8",
    cameraLabel: "CCTV Cameras",
    icon: ShieldCheck,
    features: [
      "DVR/NVR setup",
      "Professional installation",
      "Mobile viewing configuration",
      "System testing",
      "Additional installation support"
    ]
  }
];

function Packages() {
  const enquirePackage = (packageName) => {
    const message = `Hello PR Security System! I am interested in the ${packageName} CCTV Package. Please share the pricing and details.`;

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section className="packages-section reveal" id="packages">
      <div className="packages-container">

        <div className="packages-heading">
          <span className="packages-tag">
            OUR CCTV PACKAGES
          </span>

          <h1>
            Security Solutions.
            <br />
            <span>Made for Your Needs.</span>
          </h1>

          <div className="packages-accent-line"></div>

          <p className="packages-description">
            Find the right CCTV setup for your home, shop or
            business. Choose a package and contact us for a
            personalized quotation.
          </p>
        </div>

        <div className="packages-grid">
          {packages.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className={`package-card ${item.popular ? "popular" : ""}`}
                key={item.name}
              >
                {item.popular && (
                  <span className="popular-label">
                    MOST POPULAR
                  </span>
                )}

                <div className="package-icon">
                  <Icon size={29} strokeWidth={1.8} />
                </div>

                <h2>{item.name}</h2>

                <p className="package-subtitle">
                  {item.subtitle}
                </p>

                <div className="package-camera-count">
                  <strong>{item.cameras}</strong>
                  <span>{item.cameraLabel}</span>
                </div>

                <div className="package-price">
                  Contact for Pricing
                </div>

                <div className="package-divider"></div>

                <ul className="package-features">
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <Check size={17} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="package-button"
                  onClick={() => enquirePackage(item.name)}
                >
                  <MessageCircle size={18} />
                  Enquire Now
                  <ArrowUpRight size={17} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="packages-note">
          <ShieldCheck size={20} />
          <p>
            Final pricing depends on camera type, installation
            requirements, cable length and site conditions.
            Contact us for a personalized quotation.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Packages;

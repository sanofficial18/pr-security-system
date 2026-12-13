
import { Camera, Monitor, ShieldCheck, MessageCircle, Check } from "lucide-react";
import "./Packages.css";

const whatsapp = "918591551921";

const packages = [
  {
    name: "Basic",
    subtitle: "For small shops and homes",
    cameras: "2 CCTV Cameras",
    features: [
      "DVR/NVR setup",
      "Basic installation",
      "Mobile viewing configuration",
      "System testing",
    ],
  },
  {
    name: "Standard",
    subtitle: "For growing businesses",
    cameras: "4 CCTV Cameras",
    popular: true,
    features: [
      "DVR/NVR setup",
      "Professional installation",
      "Mobile viewing configuration",
      "System testing",
      "Installation assistance",
    ],
  },
  {
    name: "Premium",
    subtitle: "For larger spaces",
    cameras: "8 CCTV Cameras",
    features: [
      "DVR/NVR setup",
      "Professional installation",
      "Mobile viewing configuration",
      "System testing",
      "Additional installation support",
    ],
  },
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

        <span className="packages-tag">OUR CCTV PACKAGES</span>

        <h2>Choose the Right Security Package</h2>

        <p className="packages-description">
          Explore our proposed CCTV solutions for different
          security requirements. Contact us for a customized quotation.
        </p>

        <div className="packages-grid">
          {packages.map((item) => (
            <div
              className={`package-card ${item.popular ? "popular" : ""}`}
              key={item.name}
            >
              {item.popular && (
                <span className="popular-label">POPULAR CHOICE</span>
              )}

              <div className="package-icon">
                {item.name === "Basic" ? (
                  <Camera size={29} />
                ) : item.name === "Standard" ? (
                  <Monitor size={29} />
                ) : (
                  <ShieldCheck size={29} />
                )}
              </div>

              <h3>{item.name} Package</h3>
              <p className="package-subtitle">{item.subtitle}</p>

              <h4>{item.cameras}</h4>

              <p className="package-price">
                Contact for Pricing
              </p>

              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <Check size={17} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className="package-button"
                onClick={() => enquirePackage(item.name)}
              >
                <MessageCircle size={18} />
                Enquire Now
              </button>
            </div>
          ))}
        </div>

        <p className="packages-note">
          Final pricing depends on camera type, installation
          requirements, cable length and site conditions.
          Contact us for a personalized quotation.
        </p>

      </div>
    </section>
  );
}

export default Packages;

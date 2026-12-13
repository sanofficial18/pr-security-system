
import React from "react";
import { Camera, Wrench, Monitor, ChevronRight } from "lucide-react";

function Services() {
    const openWhatsApp = (serviceName) => {
    const message = `Hello PR Security System, I am interested in your ${serviceName} service. Please share more details.`;

    window.open(
        `https://wa.me/918591551921?text=${encodeURIComponent(message)}`,
        "_blank"
    );
    };

  const services = [
    {
      icon: Camera,
      title: "CCTV Installation",
      description:
        "Professional CCTV camera installation for shops, offices and commercial spaces."
    },
    {
      icon: Wrench,
      title: "CCTV Repair & Maintenance",
      description:
        "Troubleshooting, repair and maintenance to keep your surveillance systems working."
    },
    {
      icon: Monitor,
      title: "DVR & NVR Setup",
      description:
        "Recording system installation and configuration for reliable video surveillance."
    }
  ];

  return (
    <section className="services section reveal" id="services">
      <div className="section-tag">WHAT WE DO</div>
      <h2>Our Services</h2>
      <p className="section-description">
        Complete surveillance support for your business.
      </p>

      <div className="service-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <div className="service-card" key={service.title}>
              <div className="service-icon">
                <Icon size={32} />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <button onClick={() => openWhatsApp(service.title)} className="service-link">
                Enquire Now <ChevronRight size={17} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Services;

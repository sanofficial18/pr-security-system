
import React from "react";
import {
  Camera,
  Wrench,
  Monitor,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import "./Services.css";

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
        "Professional CCTV camera installation for shops, offices and commercial spaces.",
      image: "/projects/cctv-installation.jpg",
      number: "01",
    },
    {
      icon: Wrench,
      title: "CCTV Repair & Maintenance",
      description:
        "Troubleshooting, repair and maintenance to keep your surveillance systems working.",
      image: "/projects/cctv-maintenance.jpg",
      number: "02",
    },
    {
      icon: Monitor,
      title: "DVR & NVR Setup",
      description:
        "Recording system installation and configuration for reliable video surveillance.",
      image: "/projects/dvr-setup.jpg",
      number: "03",
    },
  ];

  return (
    <section className="services-page section">
      <div className="services-heading">
        <div className="section-tag">OUR EXPERTISE</div>
        <h2>Security Solutions Designed for You</h2>
        <p>
          From professional installation to ongoing maintenance,
          we help keep your property safe and secure.
        </p>
      </div>

      <div className="services-card-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article className="services-item" key={service.title}>
              <div className="services-image-wrap">
                <img src={service.image} alt={service.title} />

                <span className="services-number">
                  {service.number}
                </span>
              </div>

              <div className="services-item-content">
                <div className="services-icon">
                  <Icon size={24} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="services-card-footer">
                  <span>
                    <ShieldCheck size={17} />
                    Reliable Service
                  </span>

                  <button
                    onClick={() => openWhatsApp(service.title)}
                    className="services-enquire-btn"
                  >
                    Enquire Now
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Services;

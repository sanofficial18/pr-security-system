
import React from "react";
import "./Projects.css";

const projects = [
  {
    image: "/projects/cctv-installation.jpg",
    category: "01 / INSTALLATION",
    title: "CCTV Camera Installation",
    description:
      "Professional surveillance camera solutions for shops, offices and commercial spaces.",
    message: "Hello, I am interested in CCTV camera installation.",
  },
  {
    image: "/projects/dvr-setup.jpg",
    category: "02 / CONFIGURATION",
    title: "DVR & NVR Setup",
    description:
      "Recording system installation and configuration for reliable video monitoring.",
    message: "Hello, I am interested in DVR and NVR setup.",
  },
  {
    image: "/projects/cctv-maintenance.jpg",
    category: "03 / MAINTENANCE",
    title: "CCTV Repair & Maintenance",
    description:
      "Camera troubleshooting, repairs and maintenance to keep your security system running.",
    message: "Hello, I need CCTV repair or maintenance services.",
  },
];

function Projects() {
  return (
    <section className="projects-page">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="projects-tag">OUR EXPERTISE</span>

          <h1>
            Security Solutions.<br></br>
            <span> Built Around You.</span>
          </h1>

          <p>
            Explore our CCTV installation, recording and maintenance
            solutions designed to help protect your property.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />

                <span className="project-number">
                  {project.category}
                </span>

                <div className="project-image-shade" />
              </div>

              <div className="project-info">
                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <a
                  href={`https://wa.me/918591551921?text=${encodeURIComponent(
                    project.message
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="project-enquiry"
                >
                  Enquire Now <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom">
          <div>
            <span className="projects-tag">NEED A SECURITY SOLUTION?</span>
            <h2>Let's Secure Your Space.</h2>
            <p>Tell us what you need. We'll help you find the right solution.</p>
          </div>

          <a
            href="https://wa.me/918591551921?text=Hello%20PR%20Security%20System,%20I%20would%20like%20to%20discuss%20a%20security%20solution."
            target="_blank"
            rel="noreferrer"
          >
            Contact Us <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;

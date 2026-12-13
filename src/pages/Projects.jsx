
import React from "react";

function Projects() {
  const projects = [
    {
      image: "/projects/cctv-installation.jpg",
      category: "Installation",
      title: "CCTV Camera Installation",
      description:
        "Security camera installation for shops, offices and commercial spaces.",
      message: "Hello, I am interested in CCTV camera installation."
    },
    {
      image: "/projects/dvr-setup.jpg",
      category: "Configuration",
      title: "DVR & NVR Setup",
      description:
        "Recording system configuration and surveillance storage solutions.",
      message: "Hello, I am interested in DVR and NVR setup."
    },
    {
      image: "/projects/cctv-maintenance.jpg",
      category: "Maintenance",
      title: "CCTV Repair & Maintenance",
      description:
        "Troubleshooting, camera repairs and regular surveillance system maintenance.",
      message: "Hello, I need CCTV repair or maintenance services."
    }
  ];

  return (
    <section className="projects-section reveal" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="section-tag">OUR WORK</span>
          <h2>Security Projects & Solutions</h2>
          <p>
            Explore the CCTV installation, surveillance and
            maintenance solutions we offer for businesses.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <a
                  href={`https://wa.me/918591551921?text=${encodeURIComponent(project.message)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire Now <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

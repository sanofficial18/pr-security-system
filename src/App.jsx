
import {
  ShieldCheck,
  Camera,
  Wrench,
  Monitor,
  Phone,
  Mail,
  MapPin,
  Menu,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Video,
  Clock,
  Building2,
  ChevronRight,
  X
} from "lucide-react";

import { useState, useEffect } from "react";
import "./App.css";
import Reviews from "./components/Reviews";
import Packages from "./components/Packages";
import FAQ from "./components/FAQ";
import WhyChooseUs from "./components/WhyChooseUs";
import Preloader from "./components/Preloader";

const phone = "8591551921";
const whatsapp = "918591551921";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState("General Enquiry");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
  const handleScroll = () => {
    setShowBackToTop(window.scrollY > 300);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);


useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  const elements = document.querySelectorAll(".reveal");

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);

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

  const features = [
    "Solutions for shops and offices",
    "Professional installation assistance",
    "Reliable repair and maintenance",
    "Customer-focused service"
  ];

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        "Hello PR Security System, I am interested in your CCTV services. Please share more details."
      )}`,
      "_blank"
    );
  };


    const handleEnquirySubmit = (event) => {
      event.preventDefault();

      const formData = new FormData(event.currentTarget);

      const name = formData.get("name");
      const mobile = formData.get("mobile");
      const location = formData.get("location");
      const service = formData.get("service");
      const requirements = formData.get("requirements");
      const requestType = formData.get("requestType");
      const visitDate = formData.get("visitDate");

      const message = `
      Hello PR Security System!

      Request Type: ${requestType}
      Name: ${name}
      Mobile: ${mobile}
      Location: ${location}
      Service Required: ${service}
      Preferred Visit Date: ${visitDate || "Not applicable"}
      Additional Requirements: ${requirements || "Not specified"}

      Please contact me regarding this enquiry.
      `.trim();

        window.open(
          `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
          "_blank"
        );

        event.currentTarget.reset();
      };


    return (
    <div className="website">

      <Preloader />

      {/* NAVBAR */}
      <header className="navbar">
       
        <a href="#home" className="brand">
          <img
            src="/pr-security-logo.png"
            alt="PR Security System Logo"
            className="brand-logo"
          />

          <div>
            <h2>PR SECURITY</h2>
            <span>SYSTEM</span>
          </div>
        </a>


        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Services", "Projects", "Reviews", "Packages", "FAQ","Location", "Contact"].map((item) => (            
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button
            className="nav-cta"
            onClick={() => {
              setMenuOpen(false);
              document.getElementById("quote")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            Get a Quote <ArrowRight size={16} />
          </button>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-label">
            <ShieldCheck size={16} />
            YOUR SECURITY IS OUR PRIORITY
          </div>

          <h1>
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

            <a href="#services" className="secondary-btn">
              Explore Services
            </a>
          </div>

          <div className="hero-note">
            <CheckCircle2 size={17} />
            CCTV solutions for your business
          </div>
        </div>

        
<div className="hero-visual">
  <div className="surveillance-image-wrap">
    <img
      src="/security-monitoring-hero.png"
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

      {/* ABOUT SECTION */}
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

      {/* SERVICES SECTION */}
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
                <button onClick={openWhatsApp} className="service-link">
                  Enquire Now <ChevronRight size={17} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS GALLERY */}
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

            {/* Project 1 */}
            <div className="project-card">
              <div className="project-image">
                <img
                  src="/projects/cctv-installation.jpg"
                  alt="CCTV camera installation"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="project-category">
                  Installation
                </span>
              </div>

              <div className="project-info">
                <h3>CCTV Camera Installation</h3>
                <p>
                  Security camera installation for shops,
                  offices and commercial spaces.
                </p>
                <a
                  href={`https://wa.me/918591551921?text=${encodeURIComponent("Hello, I am interested in CCTV camera installation.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire Now <span>→</span>
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <div className="project-image">
                <img
                  src="/projects/dvr-setup.jpg"
                  alt="DVR and NVR surveillance setup"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="project-category">
                  Configuration
                </span>
              </div>

              <div className="project-info">
                <h3>DVR & NVR Setup</h3>
                <p>
                  Recording system configuration and
                  surveillance storage solutions.
                </p>
                <a
                  href={`https://wa.me/918591551921?text=${encodeURIComponent("Hello, I am interested in DVR and NVR setup.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire Now <span>→</span>
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <div className="project-image">
                <img
                  src="/projects/cctv-maintenance.jpg"
                  alt="CCTV repair and maintenance"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="project-category">
                  Maintenance
                </span>
              </div>

              <div className="project-info">
                <h3>CCTV Repair & Maintenance</h3>
                <p>
                  Troubleshooting, camera repairs and
                  regular surveillance system maintenance.
                </p>
                <a
                  href={`https://wa.me/918591551921?text=${encodeURIComponent("Hello, I need CCTV repair or maintenance services.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire Now <span>→</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
        <Reviews />

      {/* CCTV PACKAGES */}
        <Packages />

      {/* FAQ SECTION */}
        <FAQ />


      {/* CUSTOMER ENQUIRY FORM */}
      <section className="enquiry-section reveal" id="quote">
        <div className="enquiry-container">

          <div className="enquiry-heading">
            <span className="section-tag">GET A FREE QUOTE</span>
            <h2>Let's Discuss Your Security Needs.</h2>
            <p>
              Share your requirements and our team will
              contact you with the right CCTV solution.
            </p>
          </div>

          <form
            className="enquiry-form"
            onSubmit={handleEnquirySubmit}
          >

            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Mobile Number *</label>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>What would you like to do? *</label>

              <select
                name="requestType"
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                required
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Request a Site Visit">Request a Site Visit</option>
                <option value="Request a Price Quotation">
                  Request a Price Quotation
                </option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter your area or city"
                  required
                />
              </div>

              <div className="form-group">
                <label>Service Required *</label>
                <select name="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option value="CCTV Installation">CCTV Installation</option>
                  <option value="CCTV Repair">CCTV Repair</option>
                  <option value="DVR/NVR Setup">DVR/NVR Setup</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {enquiryType === "Request a Site Visit" && (
              <div className="form-group">
                <label>Preferred Visit Date *</label>

                <input
                  type="date"
                  name="visitDate"
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Additional Requirements</label>
              <textarea
                name="requirements"
                rows="4"
                placeholder="Tell us about your CCTV requirements..."
              />
            </div>

            <button type="submit" className="enquiry-submit">
              <MessageCircle size={19} />
              Submit Enquiry on WhatsApp
              <ArrowRight size={18} />
            </button>

            <p className="form-note">
              Your enquiry will be sent directly to our WhatsApp.
            </p>

          </form>
        </div>
      </section>


      {/* GOOGLE MAPS LOCATION */}
      <section className="location-section reveal" id="location">
        <div className="location-container">

          <div className="location-heading">
            <span className="section-tag">FIND US</span>
            <h2>Visit Our Location</h2>
            <p>
              Looking for reliable CCTV installation and
              security solutions? Get in touch with us.
            </p>
          </div>

          <div className="location-content">

            <div className="location-details">
              <div className="location-icon">
                <MapPin size={26} />
              </div>

              <h3>PR Security System</h3>

              <p>
               Ganesh pada, Vinayak Mhatre apartment, Ganesh Nagar, Diva, Thane, Maharashtra 400612
              </p>

              <a
                href="https://www.google.com/maps/place/Vinayak+Mhatre+apartment/@19.188212,73.0515479,17z/data=!4m9!1m2!29m1!3s4dec26d4-57b4-44cf-8889-b64bb97be17c!3m5!1s0x3be7bf003dfb192b:0xa6387c1f7e98db59!8m2!3d19.188212!4d73.0563115!16s%2Fg%2F11nc44767m?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="directions-btn"
              >
                <MapPin size={18} />
                Get Directions
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="location-map">
              <iframe
                title="PR Security System Location"
                src="https://maps.google.com/maps?q=Vinayak+Mhatre+apartment&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>


      {/* CONTACT SECTION */}
      <section className="contact section reveal" id="contact">
        <div className="contact-content">
          <div className="section-tag">GET IN TOUCH</div>
          <h2>Let's Secure Your Business.</h2>
          <p>
            Need CCTV installation or repair? Contact PR Security
            System to discuss your requirements.
          </p>

          <button className="primary-btn" onClick={openWhatsApp}>
            <MessageCircle size={19} />
            Chat on WhatsApp
          </button>
        </div>

        <div className="contact-details">
          <div className="contact-item">
            <Phone />
            <div>
              <span>Call Us</span>
              <a href={`tel:${phone}`}>{phone}</a>
            </div>
          </div>

          <div className="contact-item">
            <Mail />
            <div>
              <span>Email Us</span>
              <a href="mailto:rautparesh253@gmail.com">
                rautparesh253@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <MapPin />
            <div>
              <span>Our Location</span>
              <p>Diva East, Thane, Maharashtra</p>
            </div>
          </div>

          <div className="contact-item">
            <Building2 />
            <div>
              <span>Service Focus</span>
              <p>Shops, Offices & Commercial Spaces</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <ShieldCheck size={28} />
          <strong>PR SECURITY SYSTEM</strong>
        </div>

        <p>Safeguarding What Matters.</p>
        <span>© {new Date().getFullYear()} PR Security System. All rights reserved.</span>
      </footer>

      {/* FLOATING WHATSAPP */}
      <button
        className="whatsapp-float"
        onClick={openWhatsApp}
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={27} />
      </button>

        {showBackToTop && (
          <button
            className="back-to-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            aria-label="Back to top"
            title="Back to top"
          >
            ↑
          </button>
        )}

    </div>
  );
}

export default App;

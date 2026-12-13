
import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  MessageCircle,
  ArrowRight
} from "lucide-react";

function Contact() {
  const [enquiryType, setEnquiryType] = useState("General Enquiry");

  const whatsapp = "918591551921";
  const phone = "8591551921";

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
    setEnquiryType("General Enquiry");
  };

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        "Hello PR Security System, I am interested in your CCTV services."
      )}`,
      "_blank"
    );
  };

  return (
    <>
      {/* ENQUIRY FORM */}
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

          <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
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

      {/* LOCATION */}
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
                Ganesh pada, Vinayak Mhatre apartment,
                Ganesh Nagar, Diva, Thane, Maharashtra 400612
              </p>

              <a
                href="https://www.google.com/maps/place/Vinayak+Mhatre+apartment/@19.188212,73.0515479,17z"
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

      {/* CONTACT DETAILS */}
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
    </>
  );
}

export default Contact;

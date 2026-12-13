
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import "./FAQ.css";

const faqData = [
  {
    question: "What types of CCTV cameras do you install?",
    answer:
      "We provide CCTV camera installation solutions for homes, offices, shops, and commercial spaces. Contact us to discuss the right camera for your requirements.",
  },
  {
    question: "Do you provide CCTV installation at home?",
    answer:
      "Yes, we provide CCTV installation services for residential properties as well as offices and commercial establishments.",
  },
  {
    question: "Do you provide CCTV repair services?",
    answer:
      "Yes, we assist with CCTV camera troubleshooting, DVR/NVR issues, connectivity problems, and maintenance.",
  },
  {
    question: "Can I view my CCTV cameras on my mobile phone?",
    answer:
      "Yes, remote viewing can be configured on your smartphone, depending on your camera and DVR/NVR system and internet connection.",
  },
  {
    question: "Do you install DVR and NVR systems?",
    answer:
      "Yes, we provide DVR and NVR setup and configuration as part of suitable CCTV installation solutions.",
  },
  {
    question: "How much does CCTV installation cost?",
    answer:
      "The cost depends on the number of cameras, camera type, cabling, storage, and installation requirements. Contact us for a quotation.",
  },
  {
    question: "Which areas do you provide services in?",
    answer:
      "We are based in Diva East, Thane. Contact us to confirm service availability in your area.",
  },
  {
    question: "How can I book a site visit?",
    answer:
      "You can submit a site visit request through our website enquiry form or contact us directly on WhatsApp.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section reveal" id="faq">
      <div className="faq-container">
        <div className="faq-heading">
          <span className="faq-tag">GOT QUESTIONS?</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to common questions about our CCTV
            installation, repair and maintenance services.
          </p>
        </div>

        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{faq.question}</span>

                {activeIndex === index ? (
                  <Minus size={20} />
                ) : (
                  <Plus size={20} />
                )}
              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? "show" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;

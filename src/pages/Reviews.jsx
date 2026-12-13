
import {
  MessageCircle,
  Star,
  ShieldCheck,
  Wrench,
  Headset,
  ThumbsUp,
  ArrowUpRight
} from "lucide-react";

import "./Reviews.css";

const whatsapp = "918591551921";

function Reviews() {
  const shareFeedback = () => {
    const message =
      "Hello PR Security System! I would like to share my feedback about your CCTV services.";

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const highlights = [
    {
      icon: ShieldCheck,
      title: "Installation Experience",
      text: "Tell us about your CCTV installation experience."
    },
    {
      icon: Wrench,
      title: "Service & Support",
      text: "Share your experience with our repair and support."
    },
    {
      icon: ThumbsUp,
      title: "Your Suggestions",
      text: "Help us improve our services with your ideas."
    }
  ];

  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-container">

        <div className="reviews-main">

          <div className="reviews-content">
            <span className="reviews-tag">
              CUSTOMER FEEDBACK
            </span>

            <h1>
              Your Experience.
              <br />
              <span>Our Motivation.</span>
            </h1>

            <div className="reviews-accent-line"></div>

            <p className="reviews-description">
              Every customer's experience matters to us.
              Your feedback helps PR Security System deliver
              better CCTV installation, maintenance and
              surveillance solutions.
            </p>

            <div className="reviews-points">
              <div>
                <ShieldCheck size={19} />
                <span>Your opinion matters</span>
              </div>

              <div>
                <MessageCircle size={19} />
                <span>Direct communication</span>
              </div>
            </div>
          </div>

          <div className="reviews-feedback-card">
            <div className="reviews-card-top">
              <div className="reviews-star-icon">
                <Star size={30} />
              </div>

              <span className="reviews-card-label">
                WE VALUE YOUR VOICE
              </span>
            </div>

            <h2>Your Feedback Matters!</h2>

            <p>
              Have you recently used our CCTV services?
              We would love to know how your experience was.
              Share your thoughts directly with us.
            </p>

            <button
              className="review-button"
              onClick={shareFeedback}
            >
              <MessageCircle size={19} />
              Share Your Feedback
              <ArrowUpRight size={18} />
            </button>

            <div className="reviews-card-note">
              <ShieldCheck size={17} />
              Your feedback helps us serve you better.
            </div>
          </div>

        </div>

        <div className="reviews-highlights">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="reviews-highlight" key={index}>
                <div className="reviews-highlight-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Reviews;

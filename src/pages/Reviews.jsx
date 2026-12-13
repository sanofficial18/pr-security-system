
import { MessageCircle, Star, ShieldCheck } from "lucide-react";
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

  return (
    <section className="reviews-section reveal" id="reviews">
      <div className="reviews-container">

        <span className="reviews-tag">
          CUSTOMER FEEDBACK
        </span>

        <h2>What Our Customers Say</h2>

        <p className="reviews-description">
          Your trust and feedback help us improve our
          CCTV installation and security services.
        </p>

        <div className="reviews-empty-card">
          <div className="reviews-star-icon">
            <Star size={30} />
          </div>

          <h3>Your Feedback Matters!</h3>

          <p>
            Have you used PR Security System's services?
            We'd love to hear about your experience.
            Share your feedback with us.
          </p>

          <button
            className="review-button"
            onClick={shareFeedback}
          >
            <MessageCircle size={19} />
            Share Your Feedback
          </button>
        </div>

        <div className="reviews-trust-note">
          <ShieldCheck size={20} />
          <span>
            We value every customer's experience and feedback.
          </span>
        </div>

      </div>
    </section>
  );
}

export default Reviews;

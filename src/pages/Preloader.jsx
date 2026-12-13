
import { useEffect, useState } from "react";
import "./Preloader.css";

function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="preloader">
      <img
        src="/pr-security-logo.webp"
        alt="PR Security System"
        className="preloader-logo"
      />

      <div className="loader"></div>

      <p>Securing Your Space...</p>
    </div>
  );
}

export default Preloader;

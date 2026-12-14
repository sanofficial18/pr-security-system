
import { useEffect, useState } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { MessageCircle, ArrowUp, Menu, X, ShieldCheck } from "lucide-react";

import "./App.css";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Packages from "./pages/Packages";
import Reviews from "./pages/Reviews";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Preloader from "./pages/Preloader";
import CostCalculator from "./pages/CostCalculator";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Projects", path: "/projects" },
    { label: "Reviews", path: "/reviews" },
    { label: "Packages", path: "/packages" },
    { label: "FAQ", path: "/faq" },
    { label: "Cost Calculator", path: "/calculator" },
    { label: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    setMenuOpen(false);

    if (location.hash) {
      const timer = setTimeout(() => {
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth" });
      }, 150);

      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">
      <Preloader />

      <header className="navbar">
       <Link to="/" className="logo" onClick={closeMenu}>
          <img
            src="/pr-security-logo.webp"
            alt="PR Security System Logo"
            className="navbar-logo"
          />
          <span>PR Security System</span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={location.pathname === item.path ? "active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>
    

        <Link to="/contact#quote" className="nav-cta" onClick={closeMenu}>
          Get a Quote
        </Link>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/calculator" element={<CostCalculator />} />
          <Route path="*" element={<Home />} />
          <Route
            path="/calculator"
            element={<CostCalculator />}
          />
        </Routes>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} PR Security System. All rights reserved.</p>
      </footer>

      <a
        href="https://wa.me/918591551921"
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={25} />
      </a>

      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp size={22} />
        </button>
      )}
    </div>
  );
}

export default App;

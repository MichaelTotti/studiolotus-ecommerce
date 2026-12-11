import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link
          className="wordmark footer-wordmark"
          to="/"
        >
          studio<span>lotus</span>
        </Link>
        <p>For the days that make up a life.</p>
        <button
          className="footer-back"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top ↑
        </button>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Studio Lotus</span>
        <span>Made thoughtfully, worn often.</span>
        <Link to="/admin">Store admin</Link>
      </div>
    </footer>
  );
}

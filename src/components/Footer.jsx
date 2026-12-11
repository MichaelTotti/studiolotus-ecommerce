import React from "react";

export default function Footer({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <button
          className="wordmark footer-wordmark"
          onClick={() => setPage("home")}
        >
          studio<span>lotus</span>
        </button>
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
        <button onClick={() => setPage("admin")}>Store admin</button>
      </div>
    </footer>
  );
}

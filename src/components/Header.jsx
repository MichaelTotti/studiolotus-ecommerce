import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

export default function Header({ bagCount, onBag }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Studio Lotus home">
        studio<span>lotus</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Home
        </NavLink>
        <NavLink
          to="/shop"
          className={() =>
            `nav-link ${pathname.startsWith("/shop") || pathname.startsWith("/products/") ? "active" : ""}`
          }
        >
          Shop
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
          Admin portal
        </NavLink>
      </nav>
      <div className="header-actions">
        <button
          className="bag-button"
          onClick={onBag}
          aria-label={`Shopping bag, ${bagCount} items`}
        >
          Bag <span>{bagCount}</span>
        </button>
        <button
          className="mobile-menu"
          onClick={() => navigate("/shop")}
          aria-label="Go to shop"
        >
          Shop
        </button>
      </div>
    </header>
  );
}

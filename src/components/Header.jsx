import React from "react";

export default function Header({ page, setPage, bagCount, onBag }) {
  return (
    <header className="site-header">
      <button
        className="wordmark"
        onClick={() => setPage("home")}
        aria-label="Studio Lotus home"
      >
        studio<span>lotus</span>
      </button>
      <nav className="main-nav" aria-label="Main navigation">
        <button
          className={page === "home" ? "nav-link active" : "nav-link"}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={page === "shop" || page === "product" ? "nav-link active" : "nav-link"}
          onClick={() => setPage("shop")}
        >
          Shop
        </button>
        <button
          className={page === "admin" ? "nav-link active" : "nav-link"}
          onClick={() => setPage("admin")}
        >
          Admin portal
        </button>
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
          onClick={() => setPage("shop")}
          aria-label="Go to shop"
        >
          Shop
        </button>
      </div>
    </header>
  );
}

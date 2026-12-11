import React, { useMemo, useState } from "react";
import { categories } from "../data/products";
import ArrowIcon from "./ArrowIcon";
import ProductCard from "./ProductCard";

export default function ShopPage({ products, onOpen, onAdd }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All pieces");
  const [sort, setSort] = useState("featured");
  const shownProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matching = products.filter((product) => {
      const matchesCategory = category === "All pieces" || product.category === category;
      const searchable =
        `${product.name} ${product.category} ${product.description} ${product.color || ""}`.toLowerCase();
      return matchesCategory && searchable.includes(normalizedQuery);
    });
    if (sort === "price-low") return matching.sort((a, b) => a.price - b.price);
    if (sort === "price-high") return matching.sort((a, b) => b.price - a.price);
    return matching;
  }, [products, query, category, sort]);

  return (
    <main className="shop-page">
      <div className="shop-intro">
        <span className="eyebrow">The Studio Lotus collection</span>
        <h1>
          Made for <em>the everyday.</em>
        </h1>
        <p>Well-loved essentials, made to be worn on repeat.</p>
      </div>
      <div className="shop-layout">
        <aside className="shop-sidebar">
          <label className="search-field">
            <span className="search-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="m13 13 4 4" />
              </svg>
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pieces..."
              aria-label="Search products"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear search">
                ×
              </button>
            )}
          </label>
          <div className="filter-group">
            <h2>Shop by</h2>
            {categories.map((item) => (
              <button
                key={item}
                className={`filter-option ${category === item ? "selected" : ""}`}
                onClick={() => setCategory(item)}
              >
                <span>{item}</span>
              </button>
            ))}
          </div>
        </aside>
        <section className="catalog">
          <div className="catalog-toolbar">
            <span>
              {shownProducts.length} {shownProducts.length === 1 ? "piece" : "pieces"}
            </span>
            <label className="sort-control">
              Sort by
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>
          {shownProducts.length ? (
            <div className="product-grid">
              {shownProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={onOpen}
                  onAdd={onAdd}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No pieces found</h2>
              <p>Try a different search or browse all of our collection.</p>
              <button
                className="text-link"
                onClick={() => {
                  setQuery("");
                  setCategory("All pieces");
                }}
              >
                Clear filters <ArrowIcon />
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

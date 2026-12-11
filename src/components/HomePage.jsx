import React from "react";
import ArrowIcon from "./ArrowIcon";
import ProductCard from "./ProductCard";

export default function HomePage({ onShop, products, onOpen, onAdd }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> A softer kind of wardrobe
          </span>
          <h1>
            Everyday,
            <br />
            <em>considered.</em>
          </h1>
          <p>
            Thoughtful pieces for the way you really live. Made slowly, worn often,
            and loved for a long time.
          </p>
          <button className="button button-dark" onClick={onShop}>
            Explore the collection <ArrowIcon />
          </button>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=90"
            alt="Friends enjoying a sunny afternoon in relaxed, considered clothing"
          />
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The latest from the studio</span>
            <h2>Pieces to live in</h2>
          </div>
          <button className="text-link" onClick={onShop}>
            View all pieces <ArrowIcon />
          </button>
        </div>
        <div className="product-grid home-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpen={onOpen}
              onAdd={onAdd}
            />
          ))}
        </div>
      </section>

      <section className="values-section">
        <div className="values-image">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85"
            alt="A timeless outfit in natural fabrics"
          />
        </div>
        <div className="values-copy">
          <span className="eyebrow">A little more thoughtful</span>
          <h2>
            Wear what
            <br />
            <em>matters.</em>
          </h2>
          <p>
            We believe getting dressed should feel like coming home. That means
            natural textures, considered details, and pieces made to stay in your
            rotation.
          </p>
          <button className="text-link" onClick={onShop}>
            Meet your new favorites <ArrowIcon />
          </button>
        </div>
      </section>
    </main>
  );
}

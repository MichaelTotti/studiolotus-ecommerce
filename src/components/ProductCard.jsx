import React from "react";
import { money } from "../utils/format";

export default function ProductCard({ product, onOpen, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-visual">
        <button
          className="product-image-button"
          onClick={() => onOpen(product)}
          aria-label={`View ${product.name}`}
        >
          <img src={product.image} alt={product.name} />
        </button>
        <button className="quick-add" onClick={() => onAdd(product)}>
          Quick add <span aria-hidden="true">+</span>
        </button>
      </div>
      <div className="product-meta">
        <div>
          <button className="product-name" onClick={() => onOpen(product)}>
            {product.name}
          </button>
          <p>{product.color || product.category}</p>
        </div>
        <span className="product-price">{money(product.price)}</span>
      </div>
    </article>
  );
}

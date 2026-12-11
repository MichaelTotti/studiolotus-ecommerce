import React, { useState } from "react";
import { money } from "../utils/format";
import ArrowIcon from "./ArrowIcon";

export default function ProductPage({ product, onBack, onAdd }) {
  const [size, setSize] = useState("M");
  if (!product) return null;

  return (
    <main className="product-detail-page">
      <button className="back-link" onClick={onBack}>
        ← &nbsp;Back to shop
      </button>
      <section className="product-detail">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">
            {product.category} / {product.color || "Studio essential"}
          </span>
          <h1>{product.name}</h1>
          <p className="detail-price">{money(product.price)}</p>
          <div className="detail-rule" />
          <p className="detail-description">{product.description}</p>
          <p className="detail-origin">{product.origin}</p>
          <div className="size-select">
            <div>
              <span>Choose your size</span>
              <button>Size guide</button>
            </div>
            <div className="size-options">
              {["XS", "S", "M", "L", "XL"].map((item) => (
                <button
                  key={item}
                  className={size === item ? "size-active" : ""}
                  onClick={() => setSize(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button
            className="button button-dark add-to-bag"
            onClick={() => onAdd(product, size)}
          >
            Add to bag — {money(product.price)} <ArrowIcon />
          </button>
          <p className="shipping-note">
            Complimentary shipping over $150 · Easy 30-day returns
          </p>
          <div className="detail-accordions">
            <details>
              <summary>
                Details & care <span>+</span>
              </summary>
              <p>
                Thoughtfully crafted in small batches. Wash gently with similar
                colors and air dry when you can.
              </p>
            </details>
            <details>
              <summary>
                Our materials <span>+</span>
              </summary>
              <p>
                Made with natural, responsibly sourced materials selected for
                their softness and lasting quality.
              </p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}

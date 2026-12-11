import React from "react";
import { money } from "../utils/format";
import ArrowIcon from "./ArrowIcon";

export default function BagDrawer({ items, onClose, onQuantity, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      className="drawer-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
      >
        <div className="drawer-heading">
          <h2 id="bag-title">
            Your bag <span>({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </h2>
          <button onClick={onClose} aria-label="Close bag">
            ×
          </button>
        </div>
        {items.length ? (
          <>
            <div className="bag-items">
              {items.map((item) => (
                <article className="bag-item" key={`${item.id}-${item.size}`}>
                  <img src={item.image} alt={item.name} />
                  <div className="bag-item-info">
                    <strong>{item.name}</strong>
                    <span>
                      Size {item.size || "M"} · {money(item.price)}
                    </span>
                    <div className="quantity-control">
                      <button
                        onClick={() => onQuantity(item.id, item.size, -1)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => onQuantity(item.id, item.size, 1)}
                        aria-label={`Add one ${item.name}`}
                      >
                        +
                      </button>
                      <button
                        className="remove-link"
                        onClick={() => onRemove(item.id, item.size)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="bag-item-price">
                    {money(item.price * item.quantity)}
                  </span>
                </article>
              ))}
            </div>
            <div className="bag-footer">
              <div>
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>
              <p>Shipping and taxes calculated at checkout.</p>
              <button
                className="button button-dark"
                onClick={() =>
                  window.alert(
                    "Thanks for shopping Studio Lotus. Checkout is coming soon.",
                  )
                }
              >
                Continue to checkout <ArrowIcon />
              </button>
            </div>
          </>
        ) : (
          <div className="bag-empty">
            <h3>Your bag is empty.</h3>
            <p>Find something lovely for your everyday.</p>
            <button className="button button-dark" onClick={onClose}>
              Explore the collection <ArrowIcon />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

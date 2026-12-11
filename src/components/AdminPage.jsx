import React, { useState } from "react";
import { categories } from "../data/products";
import { money } from "../utils/format";
import ArrowIcon from "./ArrowIcon";

const emptyForm = {
  name: "",
  category: "Tops",
  description: "",
  origin: "",
  price: "",
  image: "",
  color: "",
};

export default function AdminPage({ products, onCreate, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function startEdit(product) {
    setForm({ ...emptyForm, ...product, price: String(product.price) });
    setEditingId(product.id);
    setNotice("");
    setNoticeIsError(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitForm(event) {
    event.preventDefault();
    const product = {
      ...form,
      id: editingId || `lotus-${Date.now()}`,
      price: Number(form.price),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
    };
    try {
      if (editingId) {
        await onUpdate(product);
      } else {
        await onCreate(product);
      }
      setForm(emptyForm);
      setEditingId(null);
      setNotice(
        editingId
          ? "Your changes have been saved."
          : "Your new piece is now in the collection.",
      );
      setNoticeIsError(false);
    } catch (saveError) {
      setNotice(`Could not save this piece. ${saveError.message}`);
      setNoticeIsError(true);
    }
  }

  async function removeFromCollection(id) {
    try {
      await onDelete(id);
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
    } catch (deleteError) {
      setNotice(`Could not remove this piece. ${deleteError.message}`);
      setNoticeIsError(true);
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-heading">
        <span className="eyebrow">Studio Lotus / Store management</span>
        <h1>
          Admin <em>portal.</em>
        </h1>
        <p>Add a new piece to your collection or update an existing one.</p>
      </div>
      <div className="admin-layout">
        <section className="admin-form-card">
          <div className="admin-card-heading">
            <div>
              <span className="eyebrow">
                {editingId ? "Make it just right" : "The collection"}
              </span>
              <h2>{editingId ? "Edit a piece" : "Add a new piece"}</h2>
            </div>
          </div>
          {notice && (
            <p
              className="form-notice"
              role={noticeIsError ? "alert" : "status"}
              data-error={noticeIsError}
            >
              {notice}
            </p>
          )}
          <form onSubmit={submitForm}>
            <label>
              Product name
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="e.g. The Linen Shirt"
                required
              />
            </label>
            <div className="form-row">
              <label>
                Category
                <select
                  name="category"
                  value={form.category}
                  onChange={updateField}
                >
                  {categories.slice(1).map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                Color
                <input
                  name="color"
                  value={form.color}
                  onChange={updateField}
                  placeholder="e.g. Oat"
                />
              </label>
            </div>
            <label>
              Description
              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                placeholder="Tell us what makes this piece special..."
                rows="3"
                required
              />
            </label>
            <div className="form-row">
              <label>
                Origin
                <input
                  name="origin"
                  value={form.origin}
                  onChange={updateField}
                  placeholder="e.g. Made in Portugal"
                  required
                />
              </label>
              <label>
                Price (USD)
                <input
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.price}
                  onChange={updateField}
                  placeholder="88"
                  required
                />
              </label>
            </div>
            <label>
              Image URL <span className="optional-label">Optional</span>
              <input
                name="image"
                type="url"
                value={form.image}
                onChange={updateField}
                placeholder="https://..."
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="button button-dark">
                {editingId ? "Save changes" : "Add to collection"} <ArrowIcon />
              </button>
              {editingId && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>
        <section className="admin-products">
          <div className="admin-products-heading">
            <h2>Your pieces</h2>
            <span>{products.length} total</span>
          </div>
          <div className="admin-product-list">
            {products.map((product) => (
              <article className="admin-product-row" key={product.id}>
                <img src={product.image} alt="" />
                <div className="admin-product-info">
                  <strong>{product.name}</strong>
                  <span>
                    {product.category} · {money(product.price)}
                  </span>
                </div>
                <button
                  onClick={() => startEdit(product)}
                  aria-label={`Edit ${product.name}`}
                >
                  Edit
                </button>
                <button
                  className="delete-product"
                  onClick={() => removeFromCollection(product.id)}
                  aria-label={`Remove ${product.name}`}
                >
                  ×
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const starterProducts = [
  {
    id: "linen-shirt",
    name: "The Linen Shirt",
    category: "Tops",
    description: "An easy, airy layer made for slow mornings and long afternoons.",
    origin: "Made in Portugal",
    price: 88,
    image:
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=1000&q=85",
    color: "Oat",
    badge: "Bestseller",
  },
  {
    id: "everyday-trouser",
    name: "Everyday Trouser",
    category: "Bottoms",
    description: "A relaxed, beautifully tailored trouser with an easy drape.",
    origin: "Made in Portugal",
    price: 124,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85",
    color: "Stone",
    badge: "",
  },
  {
    id: "soft-knit",
    name: "Soft Knit Tank",
    category: "Tops",
    description: "A lightweight organic-cotton knit to wear on its own or layered.",
    origin: "Made in Lithuania",
    price: 68,
    image:
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85",
    color: "Sage",
    badge: "Just in",
  },
  {
    id: "weekend-dress",
    name: "Weekend Dress",
    category: "Dresses",
    description: "A quietly beautiful shape that moves with you, all day long.",
    origin: "Made in Portugal",
    price: 148,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85",
    color: "Clay",
    badge: "",
  },
  {
    id: "cotton-tee",
    name: "Everyday Cotton Tee",
    category: "Tops",
    description: "The one you reach for first. Soft, substantial, and just right.",
    origin: "Made in Turkey",
    price: 48,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
    color: "Chalk",
    badge: "",
  },
  {
    id: "canvas-tote",
    name: "Market Tote",
    category: "Accessories",
    description: "A sturdy everyday carryall, cut from recycled cotton canvas.",
    origin: "Made in Portugal",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85",
    color: "Natural",
    badge: "",
  },
];

const categories = ["All pieces", "Tops", "Bottoms", "Dresses", "Accessories"];

function readProducts() {
  const saved = localStorage.getItem("studiolotus-products");
  if (!saved) return starterProducts;
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : starterProducts;
  } catch {
    return starterProducts;
  }
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function ProductCard({ product, onOpen, onAdd }) {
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
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="quick-add" onClick={() => onAdd(product)}>Quick add <span aria-hidden="true">+</span></button>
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

function Header({ page, setPage, bagCount, onBag }) {
  return (
    <>
      <div className="announcement">
        Complimentary shipping on orders over $150 <span>✳</span> Thoughtfully made, always
      </div>
      <header className="site-header">
        <button className="wordmark" onClick={() => setPage("home")} aria-label="Studio Lotus home">
          studio<span>lotus</span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={page === "home" ? "nav-link active" : "nav-link"} onClick={() => setPage("home")}>
            Home
          </button>
          <button className={page === "shop" || page === "product" ? "nav-link active" : "nav-link"} onClick={() => setPage("shop")}>
            Shop
          </button>
          <button className={page === "admin" ? "nav-link active" : "nav-link"} onClick={() => setPage("admin")}>
            Admin portal
          </button>
        </nav>
        <div className="header-actions">
          <button className="bag-button" onClick={onBag} aria-label={`Shopping bag, ${bagCount} items`}>
            Bag <span>{bagCount}</span>
          </button>
          <button className="mobile-menu" onClick={() => setPage("shop")} aria-label="Go to shop">
            Shop
          </button>
        </div>
      </header>
    </>
  );
}

function HomePage({ onShop, products, onOpen, onAdd }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> A softer kind of wardrobe</span>
          <h1>Everyday,<br /><em>considered.</em></h1>
          <p>Thoughtful pieces for the way you really live. Made slowly, worn often, and loved for a long time.</p>
          <button className="button button-dark" onClick={onShop}>Explore the collection <ArrowIcon /></button>
          <div className="hero-note"><span>01 — 06</span><span>Designed for your everyday</span></div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=90"
            alt="Friends enjoying a sunny afternoon in relaxed, considered clothing"
          />
          <div className="hero-image-label">The pieces you'll<br />come back to.</div>
          <span className="image-index">STUDIO LOTUS / 2025</span>
        </div>
        <div className="hero-side-note">A little more ease in every day&nbsp; —</div>
      </section>

      <section className="intro-strip">
        <span>Good clothes. Good days.</span>
        <p>Fewer, better things — made with care, for wherever the day takes you.</p>
        <span className="lotus-mark" aria-hidden="true">✳</span>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The latest from the studio</span>
            <h2>Pieces to live in</h2>
          </div>
          <button className="text-link" onClick={onShop}>View all pieces <ArrowIcon /></button>
        </div>
        <div className="product-grid home-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onOpen={onOpen} onAdd={onAdd} />
          ))}
        </div>
      </section>

      <section className="values-section">
        <div className="values-image">
          <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" alt="A timeless outfit in natural fabrics" />
        </div>
        <div className="values-copy">
          <span className="eyebrow">A little more thoughtful</span>
          <h2>Wear what<br /><em>matters.</em></h2>
          <p>We believe getting dressed should feel like coming home. That means natural textures, considered details, and pieces made to stay in your rotation.</p>
          <button className="text-link" onClick={onShop}>Meet your new favorites <ArrowIcon /></button>
        </div>
      </section>
    </main>
  );
}

function ShopPage({ products, onOpen, onAdd }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All pieces");
  const [sort, setSort] = useState("featured");
  const shownProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matching = products.filter((product) => {
      const matchesCategory = category === "All pieces" || product.category === category;
      const searchable = `${product.name} ${product.category} ${product.description} ${product.color || ""}`.toLowerCase();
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
        <h1>Made for <em>the everyday.</em></h1>
        <p>Well-loved essentials, made to be worn on repeat.</p>
      </div>
      <div className="shop-layout">
        <aside className="shop-sidebar">
          <label className="search-field">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pieces..." aria-label="Search products" />
            {query && <button onClick={() => setQuery("")} aria-label="Clear search">×</button>}
          </label>
          <div className="filter-group">
            <h2>Shop by</h2>
            {categories.map((item) => (
              <button
                key={item}
                className={`filter-option ${category === item ? "selected" : ""}`}
                onClick={() => setCategory(item)}
              >
                <span>{item}</span><span className="filter-check">{category === item ? "✓" : ""}</span>
              </button>
            ))}
          </div>
          <div className="sidebar-note">
            <span>✳</span>
            <p>Thoughtfully made<br />to wear on repeat.</p>
          </div>
        </aside>
        <section className="catalog">
          <div className="catalog-toolbar">
            <span>{shownProducts.length} {shownProducts.length === 1 ? "piece" : "pieces"}</span>
            <label className="sort-control">Sort by
              <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>
          {shownProducts.length ? (
            <div className="product-grid">
              {shownProducts.map((product) => <ProductCard key={product.id} product={product} onOpen={onOpen} onAdd={onAdd} />)}
            </div>
          ) : (
            <div className="empty-state"><span>✳</span><h2>No pieces found</h2><p>Try a different search or browse all of our collection.</p><button className="text-link" onClick={() => { setQuery(""); setCategory("All pieces"); }}>Clear filters <ArrowIcon /></button></div>
          )}
        </section>
      </div>
    </main>
  );
}

function ProductPage({ product, onBack, onAdd }) {
  const [size, setSize] = useState("M");
  if (!product) return null;
  return (
    <main className="product-detail-page">
      <button className="back-link" onClick={onBack}>← &nbsp;Back to shop</button>
      <section className="product-detail">
        <div className="detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category} / {product.color || "Studio essential"}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">{money(product.price)}</p>
          <div className="detail-rule" />
          <p className="detail-description">{product.description}</p>
          <p className="detail-origin">{product.origin}</p>
          <div className="size-select">
            <div><span>Choose your size</span><button>Size guide</button></div>
            <div className="size-options">
              {["XS", "S", "M", "L", "XL"].map((item) => (
                <button key={item} className={size === item ? "size-active" : ""} onClick={() => setSize(item)}>{item}</button>
              ))}
            </div>
          </div>
          <button className="button button-dark add-to-bag" onClick={() => onAdd(product, size)}>Add to bag — {money(product.price)} <ArrowIcon /></button>
          <p className="shipping-note">Complimentary shipping over $150 · Easy 30-day returns</p>
          <div className="detail-accordions">
            <details><summary>Details & care <span>+</span></summary><p>Thoughtfully crafted in small batches. Wash gently with similar colors and air dry when you can.</p></details>
            <details><summary>Our materials <span>+</span></summary><p>Made with natural, responsibly sourced materials selected for their softness and lasting quality.</p></details>
          </div>
        </div>
      </section>
    </main>
  );
}

const emptyForm = { name: "", category: "Tops", description: "", origin: "", price: "", image: "", color: "" };

function AdminPage({ products, onSave, onDelete }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function startEdit(product) {
    setForm({ ...emptyForm, ...product, price: String(product.price) });
    setEditingId(product.id);
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitForm(event) {
    event.preventDefault();
    const product = {
      ...form,
      id: editingId || `lotus-${Date.now()}`,
      price: Number(form.price),
      badge: "",
      image: form.image.trim() || "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
    };
    onSave(product);
    setForm(emptyForm);
    setEditingId(null);
    setNotice(editingId ? "Your changes have been saved." : "Your new piece is now in the collection.");
  }

  return (
    <main className="admin-page">
      <div className="admin-heading">
        <span className="eyebrow">Studio Lotus / Store management</span>
        <h1>Admin <em>portal.</em></h1>
        <p>Add a new piece to your collection or update an existing one.</p>
      </div>
      <div className="admin-layout">
        <section className="admin-form-card">
          <div className="admin-card-heading">
            <div><span className="eyebrow">{editingId ? "Make it just right" : "The collection"}</span><h2>{editingId ? "Edit a piece" : "Add a new piece"}</h2></div>
            <span className="admin-spark">✳</span>
          </div>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <form onSubmit={submitForm}>
            <label>Product name<input name="name" value={form.name} onChange={updateField} placeholder="e.g. The Linen Shirt" required /></label>
            <div className="form-row">
              <label>Category<select name="category" value={form.category} onChange={updateField}>{categories.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Color<input name="color" value={form.color} onChange={updateField} placeholder="e.g. Oat" /></label>
            </div>
            <label>Description<textarea name="description" value={form.description} onChange={updateField} placeholder="Tell us what makes this piece special..." rows="3" required /></label>
            <div className="form-row">
              <label>Origin<input name="origin" value={form.origin} onChange={updateField} placeholder="e.g. Made in Portugal" required /></label>
              <label>Price (USD)<input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateField} placeholder="88" required /></label>
            </div>
            <label>Image URL <span className="optional-label">Optional</span><input name="image" type="url" value={form.image} onChange={updateField} placeholder="https://..." /></label>
            <div className="form-actions">
              <button type="submit" className="button button-dark">{editingId ? "Save changes" : "Add to collection"} <ArrowIcon /></button>
              {editingId && <button type="button" className="cancel-button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
            </div>
          </form>
        </section>
        <section className="admin-products">
          <div className="admin-products-heading"><h2>Your pieces</h2><span>{products.length} total</span></div>
          <div className="admin-product-list">
            {products.map((product) => (
              <article className="admin-product-row" key={product.id}>
                <img src={product.image} alt="" />
                <div className="admin-product-info"><strong>{product.name}</strong><span>{product.category} · {money(product.price)}</span></div>
                <button onClick={() => startEdit(product)} aria-label={`Edit ${product.name}`}>Edit</button>
                <button className="delete-product" onClick={() => { onDelete(product.id); if (editingId === product.id) { setEditingId(null); setForm(emptyForm); } }} aria-label={`Remove ${product.name}`}>×</button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BagDrawer({ items, onClose, onQuantity, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="bag-drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title">
        <div className="drawer-heading"><h2 id="bag-title">Your bag <span>({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h2><button onClick={onClose} aria-label="Close bag">×</button></div>
        {items.length ? (
          <>
            <div className="bag-items">
              {items.map((item) => (
                <article className="bag-item" key={`${item.id}-${item.size}`}>
                  <img src={item.image} alt={item.name} />
                  <div className="bag-item-info"><strong>{item.name}</strong><span>Size {item.size || "M"} · {money(item.price)}</span><div className="quantity-control"><button onClick={() => onQuantity(item.id, item.size, -1)} aria-label={`Remove one ${item.name}`}>−</button><span>{item.quantity}</span><button onClick={() => onQuantity(item.id, item.size, 1)} aria-label={`Add one ${item.name}`}>+</button><button className="remove-link" onClick={() => onRemove(item.id, item.size)}>Remove</button></div></div>
                  <span className="bag-item-price">{money(item.price * item.quantity)}</span>
                </article>
              ))}
            </div>
            <div className="bag-footer"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="button button-dark" onClick={() => window.alert("Thanks for shopping Studio Lotus. Checkout is coming soon.")}>Continue to checkout <ArrowIcon /></button></div>
          </>
        ) : (
          <div className="bag-empty"><span>✳</span><h3>Your bag is taking a breather.</h3><p>Find something lovely for your everyday.</p><button className="button button-dark" onClick={onClose}>Explore the collection <ArrowIcon /></button></div>
        )}
      </aside>
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="footer-top"><button className="wordmark footer-wordmark" onClick={() => setPage("home")}>studio<span>lotus</span></button><p>For the days that make up a life.</p><button className="footer-back" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button></div>
      <div className="footer-bottom"><span>© 2025 Studio Lotus</span><span>Made thoughtfully, worn often.</span><button onClick={() => setPage("admin")}>Store admin</button></div>
    </footer>
  );
}

function App() {
  const [products, setProducts] = useState(readProducts);
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("studiolotus-products", JSON.stringify(products));
      setStorageError("");
    } catch {
      setStorageError("Changes could not be saved in this browser. Your catalog will reset when you leave.");
    }
  }, [products]);

  function openProduct(product) {
    setSelectedProduct(product);
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToBag(product, size = "M") {
    setBag((items) => {
      const existing = items.find((item) => item.id === product.id && item.size === size);
      if (existing) return items.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item);
      return [...items, { ...product, size, quantity: 1 }];
    });
    setBagOpen(true);
  }

  function updateQuantity(id, size, difference) {
    setBag((items) => items.map((item) => item.id === id && item.size === size ? { ...item, quantity: item.quantity + difference } : item).filter((item) => item.quantity > 0));
  }

  function saveProduct(product) {
    setProducts((current) => {
      const exists = current.some((item) => item.id === product.id);
      return exists ? current.map((item) => item.id === product.id ? product : item) : [product, ...current];
    });
  }

  function deleteProduct(id) {
    setProducts((current) => current.filter((product) => product.id !== id));
  }

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <>
      <Header page={page} setPage={(next) => { setPage(next); if (next !== "product") setSelectedProduct(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} bagCount={bagCount} onBag={() => setBagOpen(true)} />
      {storageError && <div className="storage-warning" role="status">{storageError}</div>}
      {page === "home" && <HomePage products={products} onShop={() => setPage("shop")} onOpen={openProduct} onAdd={addToBag} />}
      {page === "shop" && <ShopPage products={products} onOpen={openProduct} onAdd={addToBag} />}
      {page === "product" && <ProductPage product={selectedProduct} onBack={() => setPage("shop")} onAdd={addToBag} />}
      {page === "admin" && <AdminPage products={products} onSave={saveProduct} onDelete={deleteProduct} />}
      <Footer setPage={setPage} />
      {bagOpen && <BagDrawer items={bag} onClose={() => setBagOpen(false)} onQuantity={updateQuantity} onRemove={(id, size) => setBag((items) => items.filter((item) => item.id !== id || item.size !== size))} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

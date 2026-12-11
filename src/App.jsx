import React, { useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import AdminPage from "./components/AdminPage";
import BagDrawer from "./components/BagDrawer";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import ProductPage from "./components/ProductPage";
import ShopPage from "./components/ShopPage";
import useProducts from "./hooks/useProducts";

function ProductRoute({ products, isLoading, onAdd }) {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => String(item.id) === productId);

  if (isLoading) {
    return <main className="loading-message" role="status">Loading product…</main>;
  }
  if (!product) return <Navigate to="/shop" replace />;
  return (
    <ProductPage
      product={product}
      onBack={() => navigate("/shop")}
      onAdd={onAdd}
    />
  );
}

function Storefront() {
  const {
    products,
    isLoading,
    error,
    reload,
    createProduct,
    updateProduct,
    removeProduct,
  } = useProducts();
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const navigate = useNavigate();

  function openProduct(product) {
    navigate(`/products/${encodeURIComponent(product.id)}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToBag(product, size = "M") {
    setBag((items) => {
      const existing = items.find(
        (item) => item.id === product.id && item.size === size,
      );
      if (existing) {
        return items.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { ...product, size, quantity: 1 }];
    });
    setBagOpen(true);
  }

  function updateQuantity(id, size, difference) {
    setBag((items) =>
      items
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + difference }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header bagCount={bagCount} onBag={() => setBagOpen(true)} />
      {error && (
        <div className="storage-warning" role="alert">
          Could not load the collection. {error}{" "}
          <button onClick={() => reload()}>Try again</button>
        </div>
      )}
      {isLoading && (
        <div className="loading-message" role="status">
          Loading the collection…
        </div>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              products={products}
              onShop={() => navigate("/shop")}
              onOpen={openProduct}
              onAdd={addToBag}
            />
          }
        />
        <Route
          path="/shop"
          element={
            <ShopPage
              products={products}
              onOpen={openProduct}
              onAdd={addToBag}
            />
          }
        />
        <Route
          path="/products/:productId"
          element={
            <ProductRoute
              products={products}
              isLoading={isLoading}
              onAdd={addToBag}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <AdminPage
              products={products}
              onCreate={createProduct}
              onUpdate={updateProduct}
              onDelete={removeProduct}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      {bagOpen && (
        <BagDrawer
          items={bag}
          onClose={() => setBagOpen(false)}
          onQuantity={updateQuantity}
          onRemove={(id, size) =>
            setBag((items) =>
              items.filter((item) => item.id !== id || item.size !== size),
            )
          }
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Storefront />
    </BrowserRouter>
  );
}

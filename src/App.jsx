import React, { useEffect, useState } from "react";
import AdminPage from "./components/AdminPage";
import BagDrawer from "./components/BagDrawer";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import ProductPage from "./components/ProductPage";
import ShopPage from "./components/ShopPage";
import { readProducts } from "./utils/products";

export default function App() {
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
      setStorageError(
        "Changes could not be saved in this browser. Your catalog will reset when you leave.",
      );
    }
  }, [products]);

  function navigate(nextPage) {
    setPage(nextPage);
    if (nextPage !== "product") setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProduct(product) {
    setSelectedProduct(product);
    setPage("product");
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

  function saveProduct(product) {
    setProducts((current) => {
      const exists = current.some((item) => item.id === product.id);
      return exists
        ? current.map((item) => (item.id === product.id ? product : item))
        : [product, ...current];
    });
  }

  function deleteProduct(id) {
    setProducts((current) => current.filter((product) => product.id !== id));
  }

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header
        page={page}
        setPage={navigate}
        bagCount={bagCount}
        onBag={() => setBagOpen(true)}
      />
      {storageError && (
        <div className="storage-warning" role="status">
          {storageError}
        </div>
      )}
      {page === "home" && (
        <HomePage
          products={products}
          onShop={() => navigate("shop")}
          onOpen={openProduct}
          onAdd={addToBag}
        />
      )}
      {page === "shop" && (
        <ShopPage products={products} onOpen={openProduct} onAdd={addToBag} />
      )}
      {page === "product" && (
        <ProductPage
          product={selectedProduct}
          onBack={() => navigate("shop")}
          onAdd={addToBag}
        />
      )}
      {page === "admin" && (
        <AdminPage
          products={products}
          onSave={saveProduct}
          onDelete={deleteProduct}
        />
      )}
      <Footer setPage={navigate} />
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

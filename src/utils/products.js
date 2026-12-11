import { starterProducts } from "../data/products";

export function readProducts() {
  const saved = localStorage.getItem("studiolotus-products");
  if (!saved) return starterProducts;
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : starterProducts;
  } catch {
    return starterProducts;
  }
}

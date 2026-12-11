import { useCallback, useEffect, useState } from "react";
import * as productsApi from "../api/products";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async (signal) => {
    setIsLoading(true);
    setError("");
    try {
      const result = await productsApi.getProducts(signal);
      setProducts(result);
    } catch (requestError) {
      if (requestError.name !== "AbortError") {
        setError(requestError.message);
      }
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, [loadProducts]);

  const createProduct = useCallback(async (product) => {
    setError("");
    try {
      const created = await productsApi.createProduct(product);
      setProducts((current) => [created, ...current]);
      return created;
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    }
  }, []);

  const updateProduct = useCallback(async (product) => {
    setError("");
    try {
      const updated = await productsApi.updateProduct(product);
      setProducts((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
      return updated;
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    }
  }, []);

  const removeProduct = useCallback(async (id) => {
    setError("");
    try {
      await productsApi.deleteProduct(id);
      setProducts((current) => current.filter((product) => product.id !== id));
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    }
  }, []);

  return {
    products,
    isLoading,
    error,
    reload: loadProducts,
    createProduct,
    updateProduct,
    removeProduct,
  };
}

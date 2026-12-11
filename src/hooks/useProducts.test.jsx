import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import useProducts from "./useProducts";

const initialProduct = {
  id: "shirt",
  name: "Linen Shirt",
  price: 88,
};

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

describe("useProducts", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse([initialProduct])),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("loads, creates, patches, and deletes products through the API", async () => {
    const createdProduct = { id: "new-shirt", name: "New Shirt", price: 72 };
    const updatedProduct = { ...createdProduct, price: 79 };
    fetch
      .mockReset()
      .mockResolvedValueOnce(jsonResponse([initialProduct]))
      .mockResolvedValueOnce(jsonResponse(createdProduct))
      .mockResolvedValueOnce(jsonResponse(updatedProduct))
      .mockResolvedValueOnce(jsonResponse(null, 204));

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.products).toEqual([initialProduct]));

    await act(async () => {
      await result.current.createProduct(createdProduct);
    });
    expect(result.current.products[0]).toEqual(createdProduct);

    await act(async () => {
      await result.current.updateProduct(updatedProduct);
    });
    expect(result.current.products[0]).toEqual(updatedProduct);

    await act(async () => {
      await result.current.removeProduct(updatedProduct.id);
    });
    expect(result.current.products).toEqual([initialProduct]);

    expect(fetch.mock.calls.map(([, options]) => options?.method || "GET")).toEqual([
      "GET",
      "POST",
      "PATCH",
      "DELETE",
    ]);
  });

  it("exposes a failed read instead of silently showing an empty catalog", async () => {
    fetch.mockRejectedValueOnce(new Error("API unavailable"));
    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBe("API unavailable");
  });
});

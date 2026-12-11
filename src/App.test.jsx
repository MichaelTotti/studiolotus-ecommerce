import React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { starterProducts } from "./data/products";

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

describe("store routes and admin CRUD", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/");
  });

  it("navigates between routes and creates, updates, and deletes a product", async () => {
    const user = userEvent.setup();
    const createdProduct = {
      id: "qa-coat",
      name: "QA Coat",
      category: "Tops",
      color: "Ink",
      description: "A test product.",
      origin: "Made locally",
      price: 90,
      image: "https://example.com/coat.jpg",
    };
    const updatedProduct = { ...createdProduct, price: 105 };
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(jsonResponse(starterProducts))
        .mockResolvedValueOnce(jsonResponse(createdProduct))
        .mockResolvedValueOnce(jsonResponse(updatedProduct))
        .mockResolvedValueOnce(jsonResponse(null, 204)),
    );

    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "Everyday, considered." }),
    ).toBeVisible();

    await user.click(screen.getByRole("link", { name: "Shop" }));
    expect(
      await screen.findByRole("heading", { name: "Made for the everyday." }),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: "View The Linen Shirt" }));
    expect(
      await screen.findByRole("heading", { name: "The Linen Shirt" }),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: /Back to shop/ }));

    await user.click(screen.getByRole("link", { name: "Admin portal" }));
    expect(
      await screen.findByRole("heading", { name: "Add a new piece" }),
    ).toBeVisible();
    await user.type(screen.getByLabelText("Product name"), createdProduct.name);
    await user.type(screen.getByLabelText("Description"), createdProduct.description);
    await user.type(screen.getByLabelText("Origin"), createdProduct.origin);
    await user.type(screen.getByLabelText("Price (USD)"), String(createdProduct.price));
    await user.click(screen.getByRole("button", { name: "Add to collection" }));
    expect(await screen.findByText("QA Coat")).toBeVisible();

    const productRow = screen.getByText("QA Coat").closest("article");
    await user.click(within(productRow).getByRole("button", { name: "Edit QA Coat" }));
    const priceInput = screen.getByLabelText("Price (USD)");
    await user.clear(priceInput);
    await user.type(priceInput, "105");
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByText("Tops · $105")).toBeVisible();

    await user.click(
      within(screen.getByText("QA Coat").closest("article")).getByRole("button", {
        name: "Remove QA Coat",
      }),
    );
    await waitFor(() => expect(screen.queryByText("QA Coat")).toBeNull());

    expect(fetch.mock.calls.map(([, options]) => options?.method || "GET")).toEqual([
      "GET",
      "POST",
      "PATCH",
      "DELETE",
    ]);
  });
});

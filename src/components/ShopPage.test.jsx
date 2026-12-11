import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ShopPage from "./ShopPage";

const products = [
  {
    id: "linen-shirt",
    name: "Linen Shirt",
    category: "Tops",
    color: "Oat",
    description: "A lightweight everyday shirt.",
    price: 88,
    image: "/shirt.jpg",
  },
  {
    id: "weekend-dress",
    name: "Weekend Dress",
    category: "Dresses",
    color: "Black",
    description: "A relaxed dress for every day.",
    price: 120,
    image: "/dress.jpg",
  },
];

describe("ShopPage", () => {
  it("filters products as the user searches and changes category", () => {
    render(
      <ShopPage products={products} onOpen={vi.fn()} onAdd={vi.fn()} />,
    );

    expect(screen.getAllByRole("article")).toHaveLength(2);
    fireEvent.change(screen.getByRole("textbox", { name: "Search products" }), {
      target: { value: "linen" },
    });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Linen Shirt" })).toBeVisible();

    fireEvent.change(screen.getByRole("textbox", { name: "Search products" }), {
      target: { value: "" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Dresses" }));
    const catalog = screen.getByText("1 piece").parentElement.parentElement;
    expect(within(catalog).getByRole("button", { name: "Weekend Dress" })).toBeVisible();
    expect(within(catalog).queryByRole("button", { name: "Linen Shirt" })).toBeNull();
  });
});

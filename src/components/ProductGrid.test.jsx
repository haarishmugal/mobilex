import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { CartProvider } from "../context/CartContext.jsx";
import ProductGrid from "./ProductGrid.jsx";
import products from "../data/products.js";

function renderGrid(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <CartProvider>
        <ProductGrid />
      </CartProvider>
    </MemoryRouter>
  );
}

describe("ProductGrid", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders all catalog products initially and filters by search", async () => {
    const user = userEvent.setup();
    renderGrid();

    expect(screen.getAllByRole("article")).toHaveLength(products.length);

    const searchInput = screen.getByLabelText("Search products");
    await user.type(searchInput, "GaN");

    expect(screen.getByText("65W 3-Port GaN Fast Charger")).toBeInTheDocument();
    expect(
      screen.queryByText("Premium Wireless Earbuds")
    ).not.toBeInTheDocument();
  });

  it("filters out-of-stock items when In stock only is checked", async () => {
    const user = userEvent.setup();
    renderGrid();

    expect(
      screen.getByText("Aramid Fiber Ultra-Slim Case")
    ).toBeInTheDocument();

    await user.click(screen.getByLabelText("In stock only"));

    expect(
      screen.queryByText("Aramid Fiber Ultra-Slim Case")
    ).not.toBeInTheDocument();
  });
});

import { beforeEach, describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { CartProvider } from "./CartContext.jsx";
import { useCart } from "./useCart.js";
import products from "../data/products.js";

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

describe("CartContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("separates cart items by selected variant and updates totals", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const earbuds = products[0];

    act(() => {
      result.current.addToCart(earbuds, "Obsidian Black");
      result.current.addToCart(earbuds, "Glacier White");
    });

    expect(result.current.cartItems).toHaveLength(2);
    expect(result.current.cartCount).toBe(2);
    expect(result.current.cartTotal).toBe(earbuds.price * 2);

    const firstKey = result.current.cartItems[0].cartKey;
    act(() => {
      result.current.increaseQuantity(firstKey);
    });
    expect(result.current.cartCount).toBe(3);

    act(() => {
      result.current.clearCart();
    });
    expect(result.current.cartCount).toBe(0);
  });

  it("applies demo promo codes and toggles wishlist", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const charger = products.find((p) => p.id === 7);

    act(() => {
      result.current.addToCart(charger);
    });

    let promoRes;
    act(() => {
      promoRes = result.current.applyPromoCode("MOBILE10");
    });
    expect(promoRes.ok).toBe(true);
    expect(result.current.discountAmount).toBe(Math.round(charger.price * 0.1));

    act(() => {
      result.current.toggleWishlist(charger);
    });
    expect(result.current.isWishlisted(charger.id)).toBe(true);

    act(() => {
      result.current.toggleWishlist(charger);
    });
    expect(result.current.isWishlisted(charger.id)).toBe(false);
  });
});

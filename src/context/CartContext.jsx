import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import cartContext from "./cartContext.js";
import products from "../data/products.js";
import {
  calculateOrderTotals,
  FREE_SHIPPING_THRESHOLD,
  validatePromoCode,
} from "../utils/pricing.js";
import { trackEvent } from "../utils/analytics.js";

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeCartItems(rawItems) {
  if (!Array.isArray(rawItems)) return [];
  return rawItems
    .filter((item) => item && item.id != null)
    .map((item) => {
      const variant =
        item.selectedVariant || item.variants?.[0]?.label || "Standard";
      return {
        ...item,
        selectedVariant: variant,
        cartKey: item.cartKey || `${item.id}::${variant}`,
        quantity: Math.max(1, Number(item.quantity) || 1),
      };
    });
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() =>
    normalizeCartItems(loadJson("mobileCart", []))
  );
  const [wishlistIds, setWishlistIds] = useState(() => {
    const saved = loadJson("mobilexWishlist", []);
    return Array.isArray(saved) ? saved : [];
  });
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() => {
    const saved = loadJson("mobilexRecent", []);
    return Array.isArray(saved) ? saved : [];
  });
  const [selectedDevice, setSelectedDevice] = useState(() => {
    try {
      return localStorage.getItem("mobilexDevice") || "all";
    } catch {
      return "all";
    }
  });
  const [promoCode, setPromoCode] = useState(() => {
    try {
      return localStorage.getItem("mobilexPromo") || "";
    } catch {
      return "";
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem("mobileCart", JSON.stringify(cartItems));
    } catch (error) {
      console.error("Could not save cart:", error);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem("mobilexWishlist", JSON.stringify(wishlistIds));
    } catch (error) {
      console.error("Could not save wishlist:", error);
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem("mobilexRecent", JSON.stringify(recentlyViewedIds));
    } catch (error) {
      console.error("Could not save recent items:", error);
    }
  }, [recentlyViewedIds]);

  useEffect(() => {
    try {
      localStorage.setItem("mobilexDevice", selectedDevice);
    } catch (error) {
      console.error("Could not save selected device:", error);
    }
  }, [selectedDevice]);

  useEffect(() => {
    try {
      if (promoCode) localStorage.setItem("mobilexPromo", promoCode);
      else localStorage.removeItem("mobilexPromo");
    } catch (error) {
      console.error("Could not save promo code:", error);
    }
  }, [promoCode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, tone = "success") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const addToCart = useCallback(
    (product, selectedVariant, options = {}) => {
      const variantLabel =
        selectedVariant || product.variants?.[0]?.label || "Standard";
      const cartKey = `${product.id}::${variantLabel}`;

      setCartItems((currentItems) => {
        const existing = currentItems.find((item) => item.cartKey === cartKey);
        if (existing) {
          return currentItems.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [
          ...currentItems,
          {
            ...product,
            selectedVariant: variantLabel,
            cartKey,
            quantity: 1,
          },
        ];
      });

      trackEvent("add_to_cart", {
        item_id: product.id,
        category: product.category,
        price: product.price,
      });

      if (options.openDrawer) {
        setIsDrawerOpen(true);
      } else if (!options.silent) {
        showToast(`${product.name} (${variantLabel}) added to cart`);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((cartKeyOrId) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => item.cartKey !== cartKeyOrId && item.id !== cartKeyOrId
      )
    );
  }, []);

  const increaseQuantity = useCallback((cartKeyOrId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.cartKey === cartKeyOrId || item.id === cartKeyOrId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }, []);

  const decreaseQuantity = useCallback((cartKeyOrId) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.cartKey === cartKeyOrId || item.id === cartKeyOrId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setPromoCode("");
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      const id = typeof product === "object" ? product.id : product;
      const name = typeof product === "object" ? product.name : "Item";
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        showToast(
          exists
            ? `${name} removed from wishlist`
            : `${name} saved to wishlist`,
          exists ? "info" : "success"
        );
        return exists ? prev.filter((item) => item !== id) : [id, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordView = useCallback((productId) => {
    setRecentlyViewedIds((prev) =>
      [productId, ...prev.filter((id) => id !== productId)].slice(0, 6)
    );
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const totals = useMemo(
    () =>
      calculateOrderTotals({
        items: cartItems,
        catalog: products,
        promoCode,
      }),
    [cartItems, promoCode]
  );

  const applyPromoCode = useCallback(
    (rawCode) => {
      const result = validatePromoCode(rawCode, totals.subtotal);
      if (!result.ok) {
        return { ok: false, message: result.message };
      }
      setPromoCode(result.code);
      showToast(`Promo ${result.code} applied (${result.rule.label})`);
      return { ok: true, message: result.message };
    },
    [totals.subtotal, showToast]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode("");
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const openQuickView = useCallback((product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  return (
    <cartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        cartCount,
        cartTotal: totals.subtotal,
        promoCode: totals.promoCode,
        promoLabel: totals.promoLabel,
        discountAmount: totals.discountAmount,
        shippingCost: totals.shippingCost,
        estimatedTotal: totals.total,
        taxableValue: totals.taxableValue,
        includedGst: totals.includedGst,
        amountToFreeShipping: totals.amountToFreeShipping,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        applyPromoCode,
        removePromoCode,
        wishlistIds,
        wishlistCount: wishlistIds.length,
        toggleWishlist,
        isWishlisted,
        recentlyViewedIds,
        recordView,
        selectedDevice,
        setSelectedDevice,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </cartContext.Provider>
  );
}

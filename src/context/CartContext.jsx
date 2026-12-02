import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import cartContext from "./cartContext.js";

const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 79;

const PROMO_RULES = {
  MOBILE10: {
    code: "MOBILE10",
    label: "10% demo discount",
    minSubtotal: 0,
    computeDiscount: (subtotal) => Math.round(subtotal * 0.1),
  },
  SAVE150: {
    code: "SAVE150",
    label: "₹150 off orders ₹999+",
    minSubtotal: 999,
    computeDiscount: () => 150,
  },
};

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
      const variant = item.selectedVariant || item.variants?.[0]?.label || "Standard";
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

      if (options.openDrawer) {
        setIsDrawerOpen(true);
      } else {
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
          exists ? `${name} removed from wishlist` : `${name} saved to wishlist`,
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

  const cartTotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );

  const activePromo = useMemo(() => {
    if (!promoCode) return null;
    const rule = PROMO_RULES[promoCode];
    if (!rule || cartTotal < rule.minSubtotal) return null;
    return rule;
  }, [promoCode, cartTotal]);

  const discountAmount = useMemo(() => {
    if (!activePromo || cartTotal === 0) return 0;
    return Math.min(cartTotal, activePromo.computeDiscount(cartTotal));
  }, [activePromo, cartTotal]);

  const discountedSubtotal = Math.max(0, cartTotal - discountAmount);

  const shippingCost = useMemo(() => {
    if (cartTotal === 0) return 0;
    return discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  }, [cartTotal, discountedSubtotal]);

  const estimatedTotal = discountedSubtotal + shippingCost;
  const amountToFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );

  const applyPromoCode = useCallback(
    (rawCode) => {
      const cleaned = rawCode.trim().toUpperCase();
      if (!cleaned) {
        return { ok: false, message: "Enter a demo promo code (try MOBILE10)." };
      }
      const rule = PROMO_RULES[cleaned];
      if (!rule) {
        return {
          ok: false,
          message: "Invalid code. Try MOBILE10 or SAVE150.",
        };
      }
      if (cartTotal < rule.minSubtotal) {
        return {
          ok: false,
          message: `${cleaned} requires a minimum subtotal of ₹${rule.minSubtotal}.`,
        };
      }
      setPromoCode(cleaned);
      showToast(`Promo ${cleaned} applied (${rule.label})`);
      return { ok: true, message: `${cleaned} applied: ${rule.label}.` };
    },
    [cartTotal, showToast]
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
        cartTotal,
        promoCode: activePromo ? activePromo.code : "",
        promoLabel: activePromo ? activePromo.label : "",
        discountAmount,
        shippingCost,
        estimatedTotal,
        amountToFreeShipping,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        applyPromoCode,
        removePromoCode,
        wishlistIds,
        wishlistCount: wishlistIds.length,
        toggleWishlist,
        isWishlisted,
        recentlyViewedIds,
        recordView,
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

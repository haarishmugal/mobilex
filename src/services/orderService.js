import products from "../data/products.js";
import { calculateOrderTotals } from "../utils/pricing.js";

const ORDERS_STORAGE_KEY = "mobilexOrders";

const SEED_DEMO_ORDER = {
  orderRef: "MX-DEMO01",
  createdAt: "2026-12-01T10:30:00.000Z",
  mode: "preview",
  statusIndex: 2,
  customer: {
    fullName: "Demo Customer",
    email: "demo@mobilex.example",
    phone: "9876543210",
    address: "123 Residency Road",
    city: "Bengaluru",
    pincode: "560001",
  },
  paymentMethod: "upi",
  summary: {
    verifiedItems: [
      {
        id: 11,
        name: "Premium Silicone Phone Case",
        category: "Cases",
        selectedVariant: "Deep Teal",
        unitPrice: 499,
        quantity: 1,
        lineTotal: 499,
        image:
          "https://images.unsplash.com/photo-1601593346740-925612772716?w=800&q=80",
      },
      {
        id: 16,
        name: "9H Tempered Glass Screen Guard (2-Pack)",
        category: "Screen Protection",
        selectedVariant: "HD Clear (2-Pack)",
        unitPrice: 349,
        quantity: 1,
        lineTotal: 349,
        image:
          "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&q=80",
      },
    ],
    subtotal: 848,
    promoCode: "MOBILE10",
    promoLabel: "10% demo discount",
    discountAmount: 85,
    shippingCost: 79,
    codFee: 0,
    total: 842,
    taxableValue: 714,
    includedGst: 128,
  },
};

export function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed : [];
    if (!list.some((o) => o.orderRef === SEED_DEMO_ORDER.orderRef)) {
      return [SEED_DEMO_ORDER, ...list];
    }
    return list;
  } catch {
    return [SEED_DEMO_ORDER];
  }
}

export function findOrderByRef(orderRef) {
  const normalized = String(orderRef || "").trim().toUpperCase();
  if (!normalized) return null;
  return loadOrders().find((order) => order.orderRef.toUpperCase() === normalized) || null;
}

export function saveOrderLocally(order) {
  try {
    const existing = loadOrders().filter(
      (item) => item.orderRef !== order.orderRef && item.orderRef !== SEED_DEMO_ORDER.orderRef
    );
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing].slice(0, 20)));
  } catch {
    // ignore storage errors
  }
}

export async function submitOrder({ items, promoCode, paymentMethod, customer }) {
  const localSummary = calculateOrderTotals({
    items,
    catalog: products,
    promoCode,
    paymentMethod,
  });

  // Try serverless endpoint if deployed; fall back cleanly to local preview mode in Vite dev/static hosting.
  try {
    const response = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, promoCode, paymentMethod, customer }),
    });
    if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
      const data = await response.json();
      const record = {
        orderRef: data.orderRef,
        createdAt: new Date().toISOString(),
        mode: data.mode || "preview",
        statusIndex: 0,
        customer,
        paymentMethod,
        summary: data.summary || localSummary,
      };
      saveOrderLocally(record);
      return record;
    }
  } catch {
    // static/dev fallback
  }

  const orderRef = `MX-${Math.floor(100000 + Math.random() * 900000)}`;
  const record = {
    orderRef,
    createdAt: new Date().toISOString(),
    mode: "preview",
    statusIndex: 0,
    customer,
    paymentMethod,
    summary: localSummary,
  };
  saveOrderLocally(record);
  return record;
}

export function getCartUpsells(cartItems, limit = 2) {
  const inCartIds = new Set(cartItems.map((item) => item.id));
  const categoriesInCart = new Set(cartItems.map((item) => item.category));

  const priorityIds = [];
  if (categoriesInCart.has("Cases")) priorityIds.push(16, 17, 8);
  if (categoriesInCart.has("Chargers") || categoriesInCart.has("Power Banks")) {
    priorityIds.push(5, 4, 10);
  }
  if (categoriesInCart.has("Audio")) priorityIds.push(6, 14, 10);

  const candidates = [];
  for (const id of priorityIds) {
    const match = products.find((p) => p.id === id && p.inStock && !inCartIds.has(p.id));
    if (match && !candidates.some((c) => c.id === match.id)) {
      candidates.push(match);
    }
  }

  for (const p of products) {
    if (candidates.length >= limit) break;
    if (p.inStock && !inCartIds.has(p.id) && p.price <= 900 && !candidates.some((c) => c.id === p.id)) {
      candidates.push(p);
    }
  }

  return candidates.slice(0, limit);
}

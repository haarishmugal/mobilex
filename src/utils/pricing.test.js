import { describe, expect, it } from "vitest";
import products from "../data/products.js";
import {
  calculateOrderTotals,
  checkPincodeServiceability,
  COD_HANDLING_FEE,
  STANDARD_SHIPPING_FEE,
  validatePromoCode,
} from "./pricing.js";

describe("validatePromoCode", () => {
  it("applies MOBILE10 for any subtotal", () => {
    const res = validatePromoCode("mobile10", 500);
    expect(res.ok).toBe(true);
    expect(res.code).toBe("MOBILE10");
  });

  it("enforces minimum subtotal on SAVE150", () => {
    const fail = validatePromoCode("SAVE150", 799);
    expect(fail.ok).toBe(false);

    const pass = validatePromoCode("save150", 1200);
    expect(pass.ok).toBe(true);
  });
});

describe("calculateOrderTotals", () => {
  it("recomputes unit prices from authoritative catalog (prevents client price tampering)", () => {
    const summary = calculateOrderTotals({
      items: [{ id: 1, price: 1, quantity: 2 }],
      catalog: products,
      promoCode: "MOBILE10",
      paymentMethod: "upi",
    });

    const realProduct = products.find((p) => p.id === 1);
    expect(summary.subtotal).toBe(realProduct.price * 2);
    expect(summary.discountAmount).toBe(Math.round(realProduct.price * 2 * 0.1));
    expect(summary.shippingCost).toBe(0);
    expect(summary.includedGst).toBeGreaterThan(0);
  });

  it("charges standard shipping below ₹999 and adds COD fee when paymentMethod is cod", () => {
    const summary = calculateOrderTotals({
      items: [{ id: 4, quantity: 1 }], // ₹399
      catalog: products,
      paymentMethod: "cod",
    });

    expect(summary.subtotal).toBe(399);
    expect(summary.shippingCost).toBe(STANDARD_SHIPPING_FEE);
    expect(summary.codFee).toBe(COD_HANDLING_FEE);
    expect(summary.total).toBe(399 + STANDARD_SHIPPING_FEE + COD_HANDLING_FEE);
  });
});

describe("checkPincodeServiceability", () => {
  it("rejects invalid PIN codes and identifies metro vs remote zones", () => {
    expect(checkPincodeServiceability("123").valid).toBe(false);

    const blr = checkPincodeServiceability("560001");
    expect(blr.valid).toBe(true);
    expect(blr.codAvailable).toBe(true);

    const remote = checkPincodeServiceability("790001");
    expect(remote.valid).toBe(true);
    expect(remote.codAvailable).toBe(false);
  });
});

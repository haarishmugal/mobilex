export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 79;
export const COD_HANDLING_FEE = 49;
export const GST_RATE = 0.18;

export const PROMO_RULES = {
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

export function validatePromoCode(rawCode, subtotal) {
  const cleaned = String(rawCode || "").trim().toUpperCase();
  if (!cleaned) {
    return {
      ok: false,
      code: "",
      message: "Enter a demo promo code (try MOBILE10).",
    };
  }
  const rule = PROMO_RULES[cleaned];
  if (!rule) {
    return {
      ok: false,
      code: "",
      message: "Invalid code. Try MOBILE10 or SAVE150.",
    };
  }
  if (subtotal < rule.minSubtotal) {
    return {
      ok: false,
      code: "",
      message: `${cleaned} requires a minimum subtotal of ₹${rule.minSubtotal}.`,
    };
  }
  return {
    ok: true,
    code: cleaned,
    rule,
    message: `${cleaned} applied: ${rule.label}.`,
  };
}

export function calculateOrderTotals({
  items = [],
  catalog = [],
  promoCode = "",
  paymentMethod = "upi",
}) {
  const catalogById = new Map(catalog.map((item) => [Number(item.id), item]));

  const verifiedItems = items
    .map((entry) => {
      const product = catalogById.get(Number(entry.id)) || entry;
      if (!product || product.price == null) return null;
      const quantity = Math.max(1, Math.floor(Number(entry.quantity) || 1));
      const unitPrice = Number(product.price);
      return {
        id: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        selectedVariant:
          entry.selectedVariant || product.variants?.[0]?.label || "Standard",
        unitPrice,
        quantity,
        lineTotal: unitPrice * quantity,
      };
    })
    .filter(Boolean);

  const subtotal = verifiedItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const promoCheck = promoCode
    ? validatePromoCode(promoCode, subtotal)
    : { ok: false };

  const discountAmount =
    promoCheck.ok && subtotal > 0
      ? Math.min(subtotal, promoCheck.rule.computeDiscount(subtotal))
      : 0;

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);

  const shippingCost =
    subtotal === 0
      ? 0
      : discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;

  const codFee =
    subtotal > 0 && paymentMethod === "cod" ? COD_HANDLING_FEE : 0;

  const total = discountedSubtotal + shippingCost + codFee;

  // Prices in India retail are typically GST-inclusive; compute included 18% GST share for invoice clarity.
  const includedGst = Math.round(total - total / (1 + GST_RATE));
  const taxableValue = total - includedGst;

  return {
    verifiedItems,
    subtotal,
    promoCode: promoCheck.ok ? promoCheck.code : "",
    promoLabel: promoCheck.ok ? promoCheck.rule.label : "",
    discountAmount,
    discountedSubtotal,
    shippingCost,
    codFee,
    total,
    taxableValue,
    includedGst,
    amountToFreeShipping: Math.max(
      0,
      FREE_SHIPPING_THRESHOLD - discountedSubtotal
    ),
  };
}

export function checkPincodeServiceability(rawPin) {
  const pin = String(rawPin || "").trim();
  if (!/^[1-9][0-9]{5}$/.test(pin)) {
    return {
      valid: false,
      serviceable: false,
      message: "Enter a valid 6-digit Indian PIN code (e.g. 560001).",
    };
  }

  const firstDigit = Number(pin[0]);
  const isMetroZone = [1, 4, 5, 6].includes(firstDigit);
  const isRemoteZone = pin.startsWith("79") || pin.startsWith("19");

  const estimatedDays = isMetroZone
    ? "2–3 business days"
    : isRemoteZone
    ? "5–7 business days"
    : "3–5 business days";

  return {
    valid: true,
    serviceable: true,
    pincode: pin,
    codAvailable: !isRemoteZone,
    estimatedDays,
    message: `Estimated delivery in ${estimatedDays}${
      isRemoteZone ? " · Prepaid only" : " · COD & UPI available"
    }.`,
  };
}

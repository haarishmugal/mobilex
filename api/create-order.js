import products from "../src/data/products.js";
import { calculateOrderTotals, checkPincodeServiceability } from "../src/utils/pricing.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const { items = [], promoCode = "", paymentMethod = "upi", customer = {} } = body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Cart items are required." });
  }

  if (customer.pincode) {
    const pinCheck = checkPincodeServiceability(customer.pincode);
    if (!pinCheck.valid) {
      return res.status(400).json({ error: pinCheck.message });
    }
    if (paymentMethod === "cod" && !pinCheck.codAvailable) {
      return res.status(400).json({
        error: "Cash on Delivery is unavailable for this PIN code. Choose UPI or Card.",
      });
    }
  }

  // Server always recomputes totals from authoritative catalog prices.
  const summary = calculateOrderTotals({
    items,
    catalog: products,
    promoCode,
    paymentMethod,
  });

  if (summary.verifiedItems.length === 0) {
    return res.status(400).json({ error: "No valid catalog items found." });
  }

  const orderRef = `MX-${Date.now().toString().slice(-6)}`;
  const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
  const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

  if (paymentMethod !== "cod" && razorpayKeyId && razorpayKeySecret) {
    const authHeader = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString("base64");
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: summary.total * 100, // paise
        currency: "INR",
        receipt: orderRef,
        notes: {
          promoCode: summary.promoCode || "none",
          itemCount: String(summary.verifiedItems.length),
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(502).json({
        error: "Payment gateway order creation failed.",
        details: errorText,
      });
    }

    const gatewayOrder = await response.json();
    return res.status(201).json({
      mode: "live-razorpay",
      orderRef,
      gatewayOrderId: gatewayOrder.id,
      amountPaise: gatewayOrder.amount,
      currency: gatewayOrder.currency,
      razorpayKeyId,
      summary,
    });
  }

  return res.status(201).json({
    mode: "preview",
    orderRef,
    summary,
    note: "Server-verified preview order created. Configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET for live payments.",
  });
}

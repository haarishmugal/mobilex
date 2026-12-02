import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import OrderSummary from "../components/OrderSummary.jsx";
import { submitOrder } from "../services/orderService.js";
import { formatPrice } from "../utils/formatPrice.js";
import {
  checkPincodeServiceability,
  COD_HANDLING_FEE,
} from "../utils/pricing.js";
import { trackEvent } from "../utils/analytics.js";
import { useDocumentTitle } from "../utils/seo.js";

function Checkout() {
  useDocumentTitle("Demo Checkout | MobileX", "Preview and submit a simulated MobileX order.");

  const { cartItems, cartTotal, estimatedTotal, promoCode, clearCart } = useCart();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "upi",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const pinStatus = form.pincode.trim().length === 6
    ? checkPincodeServiceability(form.pincode)
    : null;

  const codFee = form.paymentMethod === "cod" ? COD_HANDLING_FEE : 0;
  const displayTotal = estimatedTotal + codFee;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (!form.email.includes("@")) next.email = "Enter a valid email address.";
    if (form.phone.trim().length < 7) next.phone = "Enter a valid phone number.";
    if (!form.address.trim()) next.address = "Enter a delivery address.";
    if (!form.city.trim()) next.city = "Enter your city.";
    const pinCheck = checkPincodeServiceability(form.pincode);
    if (!pinCheck.valid) {
      next.pincode = pinCheck.message;
    } else if (form.paymentMethod === "cod" && !pinCheck.codAvailable) {
      next.paymentMethod =
        "Cash on Delivery is unavailable for this PIN code. Choose UPI or Card.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleDemoSubmit = async (event) => {
    event.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      const orderRecord = await submitOrder({
        items: cartItems,
        promoCode,
        paymentMethod: form.paymentMethod,
        customer: {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          pincode: form.pincode.trim(),
        },
      });

      trackEvent("purchase_preview", {
        order_ref: orderRecord.orderRef,
        total: orderRecord.summary?.total || displayTotal,
      });

      setSubmittedOrder(orderRecord);
      clearCart();
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedOrder) {
    const totalItems =
      submittedOrder.summary?.verifiedItems?.reduce(
        (sum, item) => sum + item.quantity,
        0
      ) || 0;
    return (
      <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#e3e9ed] bg-white p-8 text-center shadow-2xs sm:p-12">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-2xl text-emerald-600">
            &#10003;
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
            {submittedOrder.mode === "live-razorpay"
              ? "Order initialized"
              : "Demo order simulated"}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#17212b]">
            Order #{submittedOrder.orderRef}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#53616d]">
            Thanks, <strong>{submittedOrder.customer?.fullName}</strong>.
            Recorded <strong>{totalItems}</strong>{" "}
            {totalItems === 1 ? "item" : "items"} totaling{" "}
            <strong>
              {formatPrice(submittedOrder.summary?.total || displayTotal)}
            </strong>{" "}
            (includes {formatPrice(submittedOrder.summary?.includedGst || 0)}{" "}
            GST). No payment was taken in preview mode.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to={`/track-order?order=${encodeURIComponent(
                submittedOrder.orderRef
              )}`}
              className="inline-flex min-h-11 items-center rounded-xl bg-[#087e8b] px-6 text-sm font-bold text-white hover:bg-[#066b75]"
            >
              Track this order
            </Link>
            <Link
              to="/#products"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#dce4e8] px-6 text-sm font-bold text-[#17212b] hover:border-[#087e8b]"
            >
              Back to catalog
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#e3e9ed] bg-white px-5 py-12 text-center shadow-2xs sm:px-10 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
            Demo checkout
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-[#17212b]">
            Your cart is empty
          </h1>
          <p className="mt-3 text-sm text-[#66737f]">
            Add items to the preview cart before opening checkout.
          </p>
          <Link
            to="/#products"
            className="mt-7 inline-flex min-h-11 items-center rounded-xl bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]"
          >
            Browse products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/cart"
          className="text-sm font-semibold text-[#087e8b] hover:underline"
        >
          &#8592; Return to cart
        </Link>
        <div className="mt-5 border-b border-[#e3e9ed] pb-5">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
            Demo checkout preview
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">
            Complete your preview order
          </h1>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <form
            onSubmit={handleDemoSubmit}
            noValidate
            className="space-y-6 rounded-xl border border-[#e3e9ed] bg-white p-5 shadow-2xs sm:p-6"
          >
            <p
              className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950 sm:text-sm"
              role="note"
            >
              <strong>Preview only:</strong> Do not enter sensitive real payment
              details. Submitting saves a local preview order and generates a
              trackable reference ID.
            </p>

            <div>
              <h2 className="text-lg font-bold text-[#17212b]">
                Contact &amp; shipping details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#66737f]">
                    Full name
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      placeholder="Alex Sharma"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b] outline-none focus:border-[#087e8b]"
                    />
                  </label>
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#66737f]">
                    Email
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="demo@example.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b] outline-none focus:border-[#087e8b]"
                    />
                  </label>
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#66737f]">
                    Phone
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="9876543210"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b] outline-none focus:border-[#087e8b]"
                    />
                  </label>
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#66737f]">
                    Street address
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      placeholder="123 Tech Park Road"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b] outline-none focus:border-[#087e8b]"
                    />
                  </label>
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#66737f]">
                    City
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="Bengaluru"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b] outline-none focus:border-[#087e8b]"
                    />
                  </label>
                  {errors.city && (
                    <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#66737f]">
                    PIN code (6 digits)
                    <input
                      type="text"
                      maxLength={6}
                      value={form.pincode}
                      onChange={(e) => handleChange("pincode", e.target.value)}
                      placeholder="560001"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#dce4e8] px-3 text-sm font-normal text-[#17212b] outline-none focus:border-[#087e8b]"
                    />
                  </label>
                  {errors.pincode && (
                    <p className="mt-1 text-xs text-red-600">{errors.pincode}</p>
                  )}
                  {!errors.pincode && pinStatus && (
                    <p
                      className={`mt-1 text-xs font-medium ${
                        pinStatus.valid ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      {pinStatus.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-[#e3e9ed] pt-5">
              <h2 className="text-lg font-bold text-[#17212b]">
                Payment method preview
              </h2>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {[
                  ["upi", "UPI / QR"],
                  ["card", "Credit / Debit Card"],
                  ["cod", `Cash on Delivery (+₹${COD_HANDLING_FEE})`],
                ].map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-semibold transition-colors ${
                      form.paymentMethod === value
                        ? "border-[#087e8b] bg-[#eef8f9] text-[#087e8b]"
                        : "border-[#dce4e8] text-[#53616d]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={value}
                      checked={form.paymentMethod === value}
                      onChange={(e) =>
                        handleChange("paymentMethod", e.target.value)
                      }
                      className="accent-[#087e8b]"
                    />
                    {label}
                  </label>
                ))}
              </div>
              {errors.paymentMethod && (
                <p className="mt-2 text-xs text-red-600">
                  {errors.paymentMethod}
                </p>
              )}
            </div>

            <div className="border-t border-[#e3e9ed] pt-5">
              <h2 className="text-lg font-bold text-[#17212b]">
                Items ({cartItems.length})
              </h2>
              <ul className="mt-3 divide-y divide-[#e3e9ed]">
                {cartItems.map((item) => (
                  <li
                    key={item.cartKey}
                    className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-lg bg-[#edf2f4] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#17212b]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#66737f]">
                        {item.selectedVariant} · Qty {item.quantity} ·{" "}
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-bold text-[#17212b]">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#087e8b] px-5 text-sm font-bold text-white transition-colors hover:bg-[#066b75] disabled:opacity-60"
            >
              {submitting
                ? "Processing preview..."
                : `Place demo order (${formatPrice(displayTotal)})`}
            </button>
          </form>

          <OrderSummary
            subtotal={cartTotal}
            paymentMethod={form.paymentMethod}
          />
        </div>
      </div>
    </main>
  );
}

export default Checkout;

import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import { formatPrice } from "../utils/formatPrice.js";
import { COD_HANDLING_FEE, GST_RATE } from "../utils/pricing.js";

function OrderSummary({
  subtotal,
  checkoutHref,
  checkoutLabel = "Continue to checkout",
  paymentMethod = "upi",
}) {
  const {
    promoCode,
    promoLabel,
    discountAmount,
    shippingCost,
    estimatedTotal,
    amountToFreeShipping,
    freeShippingThreshold,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const [codeInput, setCodeInput] = useState("");
  const [feedback, setFeedback] = useState(null);

  const codFee = subtotal > 0 && paymentMethod === "cod" ? COD_HANDLING_FEE : 0;
  const finalTotal = estimatedTotal + codFee;
  const includedGst = Math.round(finalTotal - finalTotal / (1 + GST_RATE));

  const handleApply = (event) => {
    event.preventDefault();
    const res = applyPromoCode(codeInput);
    setFeedback(res);
    if (res.ok) setCodeInput("");
  };

  const progress = Math.min(
    100,
    Math.round(((subtotal - discountAmount) / freeShippingThreshold) * 100)
  );

  return (
    <aside
      aria-labelledby="order-summary-title"
      className="rounded-xl border border-[#e3e9ed] bg-white p-5 shadow-2xs sm:p-6 lg:sticky lg:top-28"
    >
      <h2
        id="order-summary-title"
        className="text-xl font-extrabold text-[#17212b]"
      >
        Order summary
      </h2>

      {subtotal > 0 && (
        <div className="mt-4 rounded-lg bg-[#f8fafb] p-3">
          <p className="text-xs font-semibold text-[#17212b]">
            {amountToFreeShipping === 0
              ? "Free demo shipping unlocked!"
              : `Add ${formatPrice(amountToFreeShipping)} more for free demo shipping`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dce4e8]">
            <div
              className="h-full rounded-full bg-[#087e8b] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <form onSubmit={handleApply} className="mt-4">
        <label
          htmlFor="promo-code-input"
          className="text-xs font-bold uppercase tracking-wider text-[#66737f]"
        >
          Demo promo code
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            id="promo-code-input"
            type="text"
            value={codeInput}
            onChange={(event) => setCodeInput(event.target.value)}
            placeholder="MOBILE10 or SAVE150"
            className="h-10 min-w-0 flex-1 rounded-lg border border-[#dce4e8] px-3 text-sm uppercase outline-none focus:border-[#087e8b]"
          />
          <button
            type="submit"
            className="h-10 shrink-0 rounded-lg border border-[#17212b] px-3.5 text-xs font-bold text-[#17212b] transition-colors hover:bg-[#17212b] hover:text-white"
          >
            Apply
          </button>
        </div>
        {feedback && (
          <p
            className={`mt-1.5 text-xs font-medium ${
              feedback.ok ? "text-emerald-700" : "text-red-600"
            }`}
          >
            {feedback.message}
          </p>
        )}
        {promoCode && (
          <div className="mt-2 flex items-center justify-between rounded-lg bg-[#eef8f9] px-3 py-2 text-xs">
            <span className="font-semibold text-[#087e8b]">
              {promoCode} · {promoLabel}
            </span>
            <button
              type="button"
              onClick={() => {
                removePromoCode();
                setFeedback(null);
              }}
              className="font-bold text-[#17212b] hover:underline"
            >
              Remove
            </button>
          </div>
        )}
      </form>

      <dl className="mt-5 space-y-3 border-y border-[#e3e9ed] py-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-[#66737f]">Subtotal</dt>
          <dd className="font-semibold text-[#17212b]">
            {formatPrice(subtotal)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#66737f]">Discount</dt>
          <dd
            className={`text-right font-semibold ${
              discountAmount > 0 ? "text-emerald-700" : "text-[#66737f]"
            }`}
          >
            {discountAmount > 0
              ? `-${formatPrice(discountAmount)}`
              : "None applied"}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#66737f]">Demo shipping</dt>
          <dd className="text-right font-semibold text-[#17212b]">
            {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
          </dd>
        </div>
        {codFee > 0 && (
          <div className="flex justify-between gap-4">
            <dt className="text-[#66737f]">COD handling fee</dt>
            <dd className="text-right font-semibold text-[#17212b]">
              {formatPrice(codFee)}
            </dd>
          </div>
        )}
        <div className="flex justify-between gap-4 text-xs">
          <dt className="text-[#66737f]">Included GST (18%)</dt>
          <dd className="text-right text-[#66737f]">{formatPrice(includedGst)}</dd>
        </div>
      </dl>

      <div className="flex items-baseline justify-between gap-4 py-4">
        <span className="font-bold text-[#17212b]">Estimated total</span>
        <span className="text-xl font-extrabold text-[#17212b]">
          {formatPrice(finalTotal)}
        </span>
      </div>

      <p className="mb-4 text-xs leading-5 text-[#66737f]">
        Demo storefront calculation only. No live charges occur unless payment
        gateway keys are configured.
      </p>

      {checkoutHref && (
        <Link
          to={checkoutHref}
          className="flex min-h-12 items-center justify-center rounded-xl bg-[#087e8b] px-4 text-sm font-bold text-white transition-colors hover:bg-[#066b75]"
        >
          {checkoutLabel}
        </Link>
      )}
    </aside>
  );
}

export default OrderSummary;

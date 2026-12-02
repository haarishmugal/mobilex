import { Link } from "react-router-dom";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format(value);

function OrderSummary({ subtotal, checkoutHref, checkoutLabel = "Continue to checkout" }) {
  return <aside aria-labelledby="order-summary-title" className="border border-[#e3e9ed] bg-white p-5 sm:p-6 lg:sticky lg:top-24">
    <h2 id="order-summary-title" className="text-xl font-extrabold text-[#17212b]">Order summary</h2>
    <dl className="mt-5 space-y-3 border-y border-[#e3e9ed] py-4 text-sm">
      <div className="flex justify-between gap-4"><dt className="text-[#66737f]">Subtotal</dt><dd className="font-semibold">{formatPrice(subtotal)}</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-[#66737f]">Discount</dt><dd className="text-right text-[#66737f]">No discount applied</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-[#66737f]">Shipping</dt><dd className="text-right text-[#66737f]">Not configured</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-[#66737f]">Tax</dt><dd className="text-right text-[#66737f]">Not configured</dd></div>
    </dl>
    <div className="flex justify-between gap-4 py-4">
      <span className="font-bold">Total</span>
      <span className="text-right text-sm font-bold text-[#66737f]">Available after shipping and tax setup</span>
    </div>
    <p className="mb-4 text-xs leading-5 text-[#66737f]">Preview only. This cart uses sample catalog data and cannot place an order.</p>
    {checkoutHref && <Link to={checkoutHref} className="flex min-h-12 items-center justify-center rounded-md bg-[#087e8b] px-4 text-sm font-bold text-white hover:bg-[#066b75]">{checkoutLabel}</Link>}
  </aside>;
}

export default OrderSummary;


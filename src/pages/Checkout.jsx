import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import OrderSummary from "../components/OrderSummary.jsx";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format(value);

function Checkout() {
  const { cartItems, cartTotal } = useCart();

  if (cartItems.length === 0) return <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div className="mx-auto max-w-3xl border border-[#e3e9ed] bg-white px-5 py-12 text-center sm:px-10 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Order review preview</p>
      <h1 className="mt-3 text-3xl font-extrabold text-[#17212b]">Your cart is empty</h1>
      <p className="mt-3 text-sm text-[#66737f]">Add items to the preview cart before reviewing it.</p>
      <Link to="/#products" className="mt-7 inline-flex min-h-11 items-center rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">Browse products</Link>
    </div>
  </main>;

  return <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <Link to="/cart" className="text-sm font-semibold text-[#087e8b] hover:underline">&#8592; Return to cart</Link>
      <div className="mt-5 border-b border-[#e3e9ed] pb-5">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Checkout preparation</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">Review your cart</h1>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section aria-labelledby="review-items-title" className="border border-[#e3e9ed] bg-white p-4 sm:p-6">
          <h2 id="review-items-title" className="text-lg font-bold text-[#17212b]">Items</h2>
          <ul className="mt-4 divide-y divide-[#e3e9ed]">
            {cartItems.map((item) => <li key={item.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <img src={item.image} alt="" className="h-16 w-16 shrink-0 bg-[#edf2f4] object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#17212b]">{item.name}</p>
                <p className="mt-1 text-xs text-[#66737f]">Quantity: {item.quantity} · Unit price: {formatPrice(item.price)}</p>
              </div>
              <p className="shrink-0 text-sm font-bold text-[#17212b]">{formatPrice(item.price * item.quantity)}</p>
            </li>)}
          </ul>

          <div className="mt-6 border-t border-[#e3e9ed] pt-5">
            <h2 className="text-lg font-bold text-[#17212b]">Checkout setup needed</h2>
            <p className="mt-2 text-sm leading-6 text-[#53616d]">Customer details, delivery options, and payment are not collected here. MobileX needs approved business policies and configured order, shipping, tax, and payment services before checkout can accept real orders.</p>
          </div>
          <p className="mt-4 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950" role="note"><strong>Preview only:</strong> Cart items use sample catalog data. No order will be submitted and no payment will be taken.</p>
        </section>

        <OrderSummary subtotal={cartTotal} />
      </div>
    </div>
  </main>;
}

export default Checkout;

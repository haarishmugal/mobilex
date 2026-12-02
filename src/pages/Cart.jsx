import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);

function Cart() {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity, cartTotal, cartCount } = useCart();
  const [announcement, setAnnouncement] = useState("");
  const headingRef = useRef(null);
  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());

  const handleIncrease = (item) => {
    increaseQuantity(item.id);
    setAnnouncement(`${item.name} quantity: ${item.quantity + 1}.`);
  };

  const handleDecrease = (item) => {
    decreaseQuantity(item.id);
    if (item.quantity === 1) {
      setAnnouncement(`${item.name} removed from cart.`);
      focusHeading();
    } else {
      setAnnouncement(`${item.name} quantity: ${item.quantity - 1}.`);
    }
  };

  const handleRemove = (item) => {
    removeFromCart(item.id);
    setAnnouncement(`${item.name} removed from cart.`);
    focusHeading();
  };

  if (cartItems.length === 0) return <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div className="mx-auto max-w-3xl border border-[#e3e9ed] bg-white px-5 py-12 text-center sm:px-10 sm:py-16">
      <p aria-live="polite" className="sr-only">{announcement}</p>
      <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Shopping cart</p>
      <h1 ref={headingRef} tabIndex="-1" className="mt-3 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">Your cart is empty</h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#66737f]">Browse the current collection and add products here when you find what you need.</p>
      <Link to="/#products" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">Browse products</Link>
    </div>
  </main>;

  return <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <Link to="/#products" className="text-sm font-semibold text-[#087e8b] hover:underline">Continue shopping</Link>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#e3e9ed] pb-5">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Your selection</p><h1 ref={headingRef} tabIndex="-1" className="mt-1 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">Shopping cart</h1></div>
        <p className="text-sm text-[#66737f]">{cartCount} {cartCount === 1 ? "item" : "items"}</p>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-label="Cart items" className="space-y-3">
          <p aria-live="polite" className="sr-only">{announcement}</p>
          {cartItems.map((item) => <article key={item.id} className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 border border-[#e3e9ed] bg-white p-3 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-5 sm:p-5">
            <Link to={`/product/${item.id}`} className="overflow-hidden bg-[#edf2f4]"><img src={item.image} alt={item.name} className="aspect-square h-full w-full object-cover" /></Link>
            <div className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-wider text-[#66737f]">{item.category}</p><Link to={`/product/${item.id}`} className="mt-1 block text-sm font-bold leading-5 text-[#17212b] hover:text-[#087e8b] sm:text-base">{item.name}</Link><p className="mt-2 text-sm font-semibold text-[#17212b]">{formatPrice(item.price)} <span className="font-normal text-[#66737f]">each</span></p></div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 sm:mt-0 sm:justify-end">
                <div role="group" aria-label={`Quantity for ${item.name}`} className="inline-flex h-10 items-center border border-[#dce4e8]">
                  <button type="button" onClick={() => handleDecrease(item)} aria-label={item.quantity === 1 ? `Remove ${item.name} from cart` : `Decrease ${item.name} quantity`} className="h-10 w-10 font-semibold text-[#17212b] hover:bg-[#f3f7f8]">&#8722;</button>
                  <span className="min-w-9 text-center text-sm font-semibold">{item.quantity}</span>
                  <button type="button" onClick={() => handleIncrease(item)} aria-label={`Increase ${item.name} quantity`} className="h-10 w-10 font-semibold text-[#17212b] hover:bg-[#f3f7f8]">+</button>
                </div>
                <p className="min-w-20 text-right text-sm font-bold text-[#17212b]">{formatPrice(item.price * item.quantity)}</p>
                <button type="button" onClick={() => handleRemove(item)} aria-label={`Remove ${item.name} from cart`} className="min-h-10 px-2 text-xs font-semibold text-[#66737f] underline underline-offset-2 hover:text-red-700">Remove</button>
              </div>
            </div>
          </article>)}
        </section>

        <aside aria-labelledby="cart-summary-title" className="border border-[#e3e9ed] bg-white p-5 sm:p-6 lg:sticky lg:top-24">
          <h2 id="cart-summary-title" className="text-xl font-extrabold text-[#17212b]">Order summary</h2>
          <div className="mt-5 space-y-3 border-y border-[#e3e9ed] py-4 text-sm">
            <div className="flex justify-between gap-4"><span className="text-[#66737f]">Subtotal</span><span className="font-semibold">{formatPrice(cartTotal)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-[#66737f]">Shipping</span><span className="text-right text-[#66737f]">Not calculated in this demo</span></div>
          </div>
          <div className="flex justify-between gap-4 py-4"><span className="font-bold">Total before shipping</span><span className="text-lg font-extrabold">{formatPrice(cartTotal)}</span></div>
          <p className="mb-4 text-xs leading-5 text-[#66737f]">Demo checkout does not create an order, calculate shipping, or process payment.</p>
          <Link to="/checkout" className="flex min-h-12 items-center justify-center rounded-md bg-[#087e8b] px-4 text-sm font-bold text-white hover:bg-[#066b75]">Continue to demo checkout</Link>
        </aside>
      </div>
    </div>
  </main>;
}

export default Cart;

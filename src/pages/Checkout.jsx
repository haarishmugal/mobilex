import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);

const initialForm = {
  firstName: "", lastName: "", phone: "", email: "", address: "", city: "", state: "", pincode: "",
};

const fieldNames = {
  firstName: "First name", lastName: "Last name", phone: "Phone number", email: "Email address",
  address: "Street address", city: "City", state: "State", pincode: "PIN code",
};

function validate(values) {
  const errors = {};
  for (const [name, label] of Object.entries(fieldNames)) {
    if (!values[name].trim()) errors[name] = `${label} is required.`;
  }
  if (values.phone.trim() && !/^[6-9]\d{9}$/.test(values.phone.trim())) errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.pincode.trim() && !/^\d{6}$/.test(values.pincode.trim())) errors.pincode = "Enter a 6-digit PIN code.";
  return errors;
}

function Checkout() {
  const { cartItems, cartTotal } = useCart();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const errorSummaryRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }
    setSubmitted(true);
  };

  if (cartItems.length === 0 && !submitted) return <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div className="mx-auto max-w-3xl border border-[#e3e9ed] bg-white px-5 py-12 text-center sm:px-10 sm:py-16"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Demo checkout</p><h1 className="mt-3 text-3xl font-extrabold text-[#17212b]">Your cart is empty</h1><p className="mt-3 text-sm text-[#66737f]">Add products to your cart before continuing.</p><Link to="/#products" className="mt-7 inline-flex min-h-11 items-center rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">Browse products</Link></div>
  </main>;

  if (submitted) return <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"><section role="status" className="mx-auto max-w-2xl border border-[#e3e9ed] bg-white px-5 py-12 text-center sm:px-10"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Demo only</p><h1 className="mt-3 text-3xl font-extrabold text-[#17212b]">Form preview complete</h1><p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#66737f]">No order was created, shipping was not calculated, no payment was taken, and your cart has not been cleared.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/cart" className="inline-flex min-h-11 items-center justify-center border border-[#dce4e8] px-5 text-sm font-bold text-[#17212b] hover:border-[#087e8b]">Return to cart</Link><Link to="/" className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">Back to shop</Link></div></section></main>;

  const inputClass = (name) => `w-full min-h-11 border bg-white px-3 text-sm text-[#17212b] outline-none focus:border-[#087e8b] focus:ring-2 focus:ring-[#087e8b]/20 ${errors[name] ? "border-red-600" : "border-[#dce4e8]"}`;
  const field = (name, label, options = {}) => <div key={name}>
    <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-[#17212b]">{label}</label>
    <input id={name} name={name} type={options.type || "text"} autoComplete={options.autoComplete} inputMode={options.inputMode} value={formData[name]} onChange={handleChange} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} className={inputClass(name)} />
    {errors[name] && <p id={`${name}-error`} className="mt-1 text-xs font-medium text-red-700">{errors[name]}</p>}
  </div>;

  return <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <Link to="/cart" className="text-sm font-semibold text-[#087e8b] hover:underline">&#8592; Return to cart</Link>
      <div className="mt-5 border-b border-[#e3e9ed] pb-5"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Demo checkout</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">Your details</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[#66737f]">This demo does not send your details, create an order, calculate shipping, or process a payment.</p></div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {Object.keys(errors).some((name) => errors[name]) && <div ref={errorSummaryRef} tabIndex="-1" role="alert" aria-labelledby="error-summary-title" className="border border-red-300 bg-red-50 p-4 text-sm text-red-900 focus:outline-none focus:ring-2 focus:ring-red-700"><h2 id="error-summary-title" className="font-bold">Please check these fields:</h2><ul className="mt-2 list-inside list-disc">{Object.entries(errors).filter(([, message]) => message).map(([name, message]) => <li key={name}><a href={`#${name}`} className="underline underline-offset-2">{fieldNames[name]}: {message}</a></li>)}</ul></div>}

          <section className="border border-[#e3e9ed] bg-white p-4 sm:p-6" aria-labelledby="contact-heading"><h2 id="contact-heading" className="text-lg font-bold text-[#17212b]">Contact information</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">{field("firstName", "First name", { autoComplete: "given-name" })}{field("lastName", "Last name", { autoComplete: "family-name" })}{field("phone", "Mobile number", { type: "tel", autoComplete: "tel", inputMode: "numeric" })}{field("email", "Email address", { type: "email", autoComplete: "email" })}</div></section>

          <section className="border border-[#e3e9ed] bg-white p-4 sm:p-6" aria-labelledby="address-heading"><h2 id="address-heading" className="text-lg font-bold text-[#17212b]">Delivery address</h2><div className="mt-4 grid gap-4 sm:grid-cols-2"><div className="sm:col-span-2">{field("address", "Street address", { autoComplete: "street-address" })}</div>{field("city", "City", { autoComplete: "address-level2" })}{field("state", "State", { autoComplete: "address-level1" })}{field("pincode", "PIN code", { autoComplete: "postal-code", inputMode: "numeric" })}</div></section>

          <fieldset className="border border-[#e3e9ed] bg-white p-4 sm:p-6"><legend className="px-1 text-lg font-bold text-[#17212b]">Payment option preview</legend><p className="mt-1 text-sm leading-5 text-[#66737f]">Selection is visual only; no payment method is connected.</p><div className="mt-4 grid gap-2 sm:grid-cols-3">{[["cod", "Cash on delivery"], ["upi", "UPI"], ["card", "Card"]].map(([value, label]) => <label key={value} className={`flex min-h-12 cursor-pointer items-center gap-2 border px-3 text-sm font-semibold ${paymentMethod === value ? "border-[#087e8b] bg-[#f0f9fa]" : "border-[#dce4e8]"}`}><input type="radio" name="payment" value={value} checked={paymentMethod === value} onChange={(event) => setPaymentMethod(event.target.value)} className="accent-[#087e8b]" />{label}</label>)}</div></fieldset>

          <button type="submit" className="min-h-12 w-full rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75] focus-visible:outline-offset-2">Preview demo confirmation</button>
          <p className="text-center text-xs leading-5 text-[#66737f]">No order will be created, shipping calculated, or payment taken.</p>
        </form>

        <aside aria-labelledby="checkout-summary-title" className="border border-[#e3e9ed] bg-white p-5 sm:p-6 lg:sticky lg:top-24"><h2 id="checkout-summary-title" className="text-xl font-extrabold text-[#17212b]">Order summary</h2><div className="mt-5 divide-y divide-[#e3e9ed] border-y border-[#e3e9ed]">{cartItems.map((item) => <div key={item.id} className="flex gap-3 py-3"><img src={item.image} alt="" className="h-14 w-14 shrink-0 object-cover bg-[#edf2f4]" /><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#17212b]">{item.name}</p><p className="mt-1 text-xs text-[#66737f]">Quantity: {item.quantity} | Unit price: · {formatPrice(item.price)}</p></div><p className="shrink-0 text-sm font-semibold">{formatPrice(item.price * item.quantity)}</p></div>)}</div><div className="mt-4 flex justify-between gap-4 text-sm"><span className="text-[#66737f]">Subtotal</span><span className="font-semibold">{formatPrice(cartTotal)}</span></div><div className="mt-3 flex justify-between gap-4 text-sm"><span className="text-[#66737f]">Shipping</span><span className="text-right text-xs text-[#66737f]">Not calculated in this demo</span></div><div className="mt-4 flex justify-between gap-4 border-t border-[#e3e9ed] pt-4"><span className="font-bold">Total before shipping</span><span className="text-lg font-extrabold">{formatPrice(cartTotal)}</span></div><p className="mt-4 bg-[#f3f7f8] p-3 text-xs leading-5 text-[#53616d]">Demo only: details are not sent to a server. Do not enter sensitive payment information.</p></aside>
      </div>
    </div>
  </main>;
}

export default Checkout;

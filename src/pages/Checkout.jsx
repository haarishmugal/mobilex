import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Checkout() {
  const {
    cartItems,
    cartTotal,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // ==========================================
  // PLACE ORDER
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    setOrderPlaced(true);

    clearCart();
  };

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <main className="min-h-screen bg-[#f7f5f0] px-4 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">

          <div className="rounded-[2rem] border border-black/5 bg-white px-6 py-16 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f7f5f0] text-5xl">
              🛒
            </div>

            <h1 className="mt-7 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
              Your Cart Is Empty
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              Add some products to your cart before proceeding
              to checkout.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#171717] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
            >
              ← Continue Shopping
            </Link>

          </div>

        </div>
      </main>
    );
  }

  // ==========================================
  // ORDER SUCCESS
  // ==========================================

  if (orderPlaced) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5f0] px-4 py-16">

        <div className="w-full max-w-2xl rounded-[2rem] border border-black/5 bg-white px-6 py-16 text-center shadow-[0_25px_70px_rgba(0,0,0,0.08)] sm:px-10">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-5xl">
            ✓
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-green-600">
            Order Confirmed
          </p>

          <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">
            Thank You!
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
            Your order has been placed successfully.
            We will contact you shortly with your delivery
            details.
          </p>

          <div className="mx-auto mt-7 max-w-md rounded-2xl bg-[#f7f5f0] p-5">

            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Order Status
            </p>

            <p className="mt-2 font-serif text-xl font-bold text-[#171717]">
              Processing
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Your order is being prepared.
            </p>

          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-8 rounded-full bg-[#171717] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
          >
            Continue Shopping →
          </button>

        </div>

      </main>
    );
  }

  // ==========================================
  // CHECKOUT
  // ==========================================

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-4 py-10 sm:py-14 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* ==========================================
            HEADER
        ========================================== */}

        <div className="mb-10">

          <Link
            to="/cart"
            className="text-sm font-bold text-gray-400 transition hover:text-[#171717]"
          >
            ← Back to Cart
          </Link>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            Secure Checkout
          </p>

          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">
            Complete Your Order
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Enter your delivery details and choose your preferred
            payment method.
          </p>

        </div>


        {/* ==========================================
            CHECKOUT GRID
        ========================================== */}

        <div className="grid gap-6 lg:grid-cols-3">

          {/* ==========================================
              CUSTOMER FORM
          ========================================== */}

          <form
            onSubmit={handleSubmit}
            className="space-y-6 lg:col-span-2"
          >

            {/* CUSTOMER INFORMATION */}

            <div className="rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_15px_50px_rgba(0,0,0,0.05)] sm:p-8">

              <div className="mb-6">

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                  Step 01
                </p>

                <h2 className="mt-1 font-serif text-2xl font-bold text-[#171717]">
                  Customer Information
                </h2>

              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-600">
                    First Name
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter first name"
                    required
                    className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-600">
                    Last Name
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter last name"
                    required
                    className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-600">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10 digit mobile number"
                    pattern="[0-9]{10}"
                    required
                    className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-600">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                  />
                </div>

              </div>

            </div>


            {/* ==========================================
                SHIPPING ADDRESS
            ========================================== */}

            <div className="rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_15px_50px_rgba(0,0,0,0.05)] sm:p-8">

              <div className="mb-6">

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                  Step 02
                </p>

                <h2 className="mt-1 font-serif text-2xl font-bold text-[#171717]">
                  Delivery Address
                </h2>

              </div>

              <div className="space-y-4">

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-600">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area..."
                    rows="3"
                    required
                    className="w-full resize-none rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-xs font-bold text-gray-600">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Your city"
                      required
                      className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-gray-600">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="Your state"
                      required
                      className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                    />
                  </div>

                </div>

                <div className="sm:max-w-xs">

                  <label className="mb-2 block text-xs font-bold text-gray-600">
                    PIN Code
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6 digit PIN code"
                    pattern="[0-9]{6}"
                    required
                    className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] px-4 py-3.5 text-sm outline-none transition focus:border-black/30 focus:bg-white"
                  />

                </div>

              </div>

            </div>


            {/* ==========================================
                PAYMENT
            ========================================== */}

            <div className="rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_15px_50px_rgba(0,0,0,0.05)] sm:p-8">

              <div className="mb-6">

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                  Step 03
                </p>

                <h2 className="mt-1 font-serif text-2xl font-bold text-[#171717]">
                  Payment Method
                </h2>

              </div>

              <div className="space-y-3">

                {/* COD */}

                <label
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                    paymentMethod === "cod"
                      ? "border-black bg-[#f7f5f0]"
                      : "border-black/10 bg-white hover:bg-[#f7f5f0]"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                    className="h-4 w-4"
                  />

                  <div className="flex-1">

                    <p className="text-sm font-bold text-[#171717]">
                      Cash on Delivery
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Pay when your order arrives.
                    </p>

                  </div>

                  <span className="text-xl">
                    💵
                  </span>

                </label>


                {/* UPI */}

                <label
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                    paymentMethod === "upi"
                      ? "border-black bg-[#f7f5f0]"
                      : "border-black/10 bg-white hover:bg-[#f7f5f0]"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                    className="h-4 w-4"
                  />

                  <div className="flex-1">

                    <p className="text-sm font-bold text-[#171717]">
                      UPI
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Pay securely using your UPI app.
                    </p>

                  </div>

                  <span className="text-xl">
                    📱
                  </span>

                </label>


                {/* CARD */}

                <label
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                    paymentMethod === "card"
                      ? "border-black bg-[#f7f5f0]"
                      : "border-black/10 bg-white hover:bg-[#f7f5f0]"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                    className="h-4 w-4"
                  />

                  <div className="flex-1">

                    <p className="text-sm font-bold text-[#171717]">
                      Credit / Debit Card
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Secure card payment.
                    </p>

                  </div>

                  <span className="text-xl">
                    💳
                  </span>

                </label>

              </div>

            </div>


            {/* ==========================================
                PLACE ORDER
            ========================================== */}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#171717] py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
            >
              <span>Place Order</span>
              <span>→</span>
            </button>

          </form>


          {/* ==========================================
              ORDER SUMMARY
          ========================================== */}

          <div>

            <div className="sticky top-24 rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_15px_50px_rgba(0,0,0,0.05)]">

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                Your Order
              </p>

              <h2 className="mt-1 font-serif text-2xl font-bold text-[#171717]">
                Order Summary
              </h2>


              {/* PRODUCTS */}

              <div className="mt-6 space-y-4">

                {cartItems.map((item) => (

                  <div
                    key={item.id}
                    className="flex gap-3"
                  >

                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f7f5f0]">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />

                      <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#171717] px-1 text-[9px] font-bold text-white">
                        {item.quantity}
                      </span>

                    </div>

                    <div className="min-w-0 flex-1">

                      <p className="line-clamp-2 text-sm font-bold text-[#171717]">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        ₹{item.price.toLocaleString("en-IN")} each
                      </p>

                    </div>

                    <p className="shrink-0 text-sm font-bold text-[#171717]">
                      ₹{(
                        item.price * item.quantity
                      ).toLocaleString("en-IN")}
                    </p>

                  </div>

                ))}

              </div>


              {/* TOTALS */}

              <div className="mt-6 space-y-4 border-t border-black/5 pt-6">

                <div className="flex justify-between text-sm">

                  <span className="text-gray-500">
                    Subtotal
                  </span>

                  <span className="font-bold text-[#171717]">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>

                </div>

                <div className="flex justify-between text-sm">

                  <span className="text-gray-500">
                    Delivery
                  </span>

                  <span className="font-bold text-green-600">
                    FREE
                  </span>

                </div>

              </div>


              <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-5">

                <span className="font-bold text-gray-600">
                  Total
                </span>

                <span className="font-serif text-2xl font-bold text-[#171717]">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>

              </div>


              {/* SECURITY */}

              <div className="mt-6 rounded-xl bg-[#f7f5f0] p-4 text-center">

                <p className="text-xs font-bold text-[#171717]">
                  🔒 Secure Checkout
                </p>

                <p className="mt-1 text-[11px] text-gray-400">
                  Your information is protected.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Checkout;
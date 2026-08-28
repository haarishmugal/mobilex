import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Reveal from "../components/Reveal.jsx";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useCart();

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (cartItems.length === 0) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#f7f5f0] px-4 py-16 sm:py-20 lg:px-8">

        {/* Background decorations */}

        <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#e9e5dc] opacity-70 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">

          <Reveal>

            <div className="rounded-[2rem] border border-black/5 bg-white px-6 py-16 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

              {/* Icon */}

              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#f7f5f0] text-5xl shadow-sm">
                🛒
              </div>

              {/* Heading */}

              <h1 className="mt-7 font-serif text-3xl font-bold text-[#171717] sm:text-4xl">
                Your Cart Is Empty
              </h1>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                Looks like you haven't added anything to your cart yet.
                Explore our collection and find something you love.
              </p>

              {/* Button */}

              <Link
                to="/"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
              >
                <span>←</span>

                <span>Continue Shopping</span>

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

            </div>

          </Reveal>

        </div>

      </main>
    );
  }

  // =====================================================
  // CART
  // =====================================================

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f5f0] px-4 py-10 sm:py-14 lg:px-8">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#e9e5dc] opacity-70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <Reveal>

          <div className="mb-10">

            {/* Continue Shopping */}

            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-5 py-2.5 text-sm font-bold text-gray-500 shadow-sm transition-all duration-300 hover:-translate-x-1 hover:text-[#171717]"
            >
              <span>←</span>
              Continue Shopping
            </Link>

            {/* Title */}

            <div className="mt-7">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">

                <span className="h-2 w-2 rounded-full bg-[#171717]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-600">
                  Shopping Bag
                </span>

              </div>

              <h1 className="font-serif text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">
                Your <span className="italic">Cart</span>
              </h1>

              <p className="mt-3 text-sm text-gray-500 sm:text-base">
                You have{" "}
                <span className="font-bold text-[#171717]">
                  {cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </span>{" "}
                item(s) in your cart.
              </p>

            </div>

          </div>

        </Reveal>


        {/* =====================================================
            CART LAYOUT
        ===================================================== */}

        <div className="grid gap-6 lg:grid-cols-3">

          {/* =====================================================
              CART ITEMS
          ===================================================== */}

          <div className="space-y-4 lg:col-span-2">

            {cartItems.map((item, index) => (

              <Reveal
                key={item.id}
                delay={index * 100}
              >

                <div className="group overflow-hidden rounded-[1.5rem] border border-black/5 bg-white p-4 shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] sm:p-5">

                  <div className="flex gap-4 sm:gap-6">

                    {/* =================================================
                        PRODUCT IMAGE
                    ================================================= */}

                    <Link
                      to={`/product/${item.id}`}
                      className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-[#ebe8e1] sm:h-36 sm:w-36"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                    </Link>


                    {/* =================================================
                        PRODUCT INFORMATION
                    ================================================= */}

                    <div className="flex min-w-0 flex-1 flex-col">

                      {/* Category */}

                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                        {item.category}
                      </p>


                      {/* Product Name */}

                      <Link
                        to={`/product/${item.id}`}
                        className="mt-1 line-clamp-2 font-serif text-base font-bold leading-6 text-[#171717] transition-colors duration-300 hover:text-gray-500 sm:text-lg"
                      >
                        {item.name}
                      </Link>


                      {/* Price */}

                      <div className="mt-2">

                        <span className="font-serif text-xl font-bold text-[#171717]">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>

                      </div>


                      {/* =================================================
                          ACTIONS
                      ================================================= */}

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">

                        {/* Quantity */}

                        <div className="flex items-center overflow-hidden rounded-xl border border-black/10 bg-[#f7f5f0]">

                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.id)}
                            className="flex h-9 w-9 items-center justify-center font-bold text-gray-600 transition-all duration-300 hover:bg-white hover:text-[#171717]"
                          >
                            −
                          </button>

                          <span className="flex h-9 min-w-9 items-center justify-center border-x border-black/10 bg-white text-sm font-bold text-[#171717]">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.id)}
                            className="flex h-9 w-9 items-center justify-center font-bold text-gray-600 transition-all duration-300 hover:bg-white hover:text-[#171717]"
                          >
                            +
                          </button>

                        </div>


                        {/* Remove */}

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="rounded-full px-3 py-2 text-xs font-bold text-gray-400 transition-all duration-300 hover:bg-red-50 hover:text-red-500"
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              </Reveal>

            ))}

          </div>


          {/* =====================================================
              ORDER SUMMARY
          ===================================================== */}

          <Reveal
            className="h-fit"
            delay={200}
          >

            <div className="sticky top-24 rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:p-7">

              {/* Heading */}

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                  Order Details
                </p>

                <h2 className="mt-2 font-serif text-2xl font-bold text-[#171717]">
                  Order Summary
                </h2>

              </div>


              {/* =================================================
                  PRICE DETAILS
              ================================================= */}

              <div className="mt-7 space-y-4 border-b border-black/5 pb-6">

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

                  <span className="font-bold text-gray-700">
                    FREE
                  </span>

                </div>

              </div>


              {/* =================================================
                  TOTAL
              ================================================= */}

              <div className="flex items-center justify-between py-6">

                <span className="font-bold text-gray-600">
                  Total
                </span>

                <span className="font-serif text-2xl font-bold text-[#171717]">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>

              </div>


              {/* =================================================
                  CHECKOUT
              ================================================= */}

              <Link
                to="/checkout"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#171717] py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
              >

                <span>
                  Proceed to Checkout
                </span>

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>

              </Link>


              {/* =================================================
                  SECURE CHECKOUT
              ================================================= */}

              <div className="mt-5 rounded-xl border border-black/5 bg-[#f7f5f0] p-4 text-center">

                <p className="text-xs font-bold text-[#171717]">
                  🔒 Secure Checkout
                </p>

                <p className="mt-1 text-[11px] text-gray-400">
                  Your information is protected
                </p>

              </div>


              {/* =================================================
                  FREE DELIVERY
              ================================================= */}

              <div className="mt-3 rounded-xl bg-[#171717] p-4 text-center">

                <p className="text-xs font-bold text-white">
                  ✦ Free Delivery Across India
                </p>

              </div>

            </div>

          </Reveal>

        </div>

      </div>

    </main>
  );
}

export default Cart;
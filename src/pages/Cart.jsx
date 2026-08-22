import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useCart();

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">

          <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-5xl">
              🛒
            </div>

            <h1 className="mt-6 text-3xl font-black text-gray-950">
              Your Cart Is Empty
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              Looks like you haven't added anything to your cart yet.
              Explore our collection and find something you love.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gray-950 px-7 py-3.5 text-sm font-black text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-600"
            >
              ← Continue Shopping
            </Link>

          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:py-14 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="mb-10">

          <Link
            to="/"
            className="text-sm font-bold text-gray-400 transition hover:text-blue-600"
          >
            ← Continue Shopping
          </Link>

          <div className="mt-4">

            <p className="text-xs font-black uppercase tracking-widest text-blue-600">
              Shopping Bag
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
              Your Cart
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              You have{" "}
              <span className="font-bold text-gray-900">
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>{" "}
              item(s) in your cart.
            </p>

          </div>

        </div>


        {/* ================================================= */}
        {/* CART LAYOUT */}
        {/* ================================================= */}

        <div className="grid gap-6 lg:grid-cols-3">

          {/* ================================================= */}
          {/* CART ITEMS */}
          {/* ================================================= */}

          <div className="space-y-4 lg:col-span-2">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
              >

                <div className="flex gap-4 sm:gap-6">

                  {/* Product Image */}

                  <Link
                    to={`/product/${item.id}`}
                    className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-36 sm:w-36"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />

                  </Link>


                  {/* Product Information */}

                  <div className="flex min-w-0 flex-1 flex-col">

                    <p className="text-[10px] font-black uppercase tracking-widest text-blue-600">
                      {item.category}
                    </p>

                    <Link
                      to={`/product/${item.id}`}
                      className="mt-1 line-clamp-2 text-base font-black text-gray-900 hover:text-blue-600 sm:text-lg"
                    >
                      {item.name}
                    </Link>


                    {/* Price */}

                    <div className="mt-2">

                      <span className="text-lg font-black text-gray-950">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>

                    </div>


                    {/* Bottom Actions */}

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">

                      {/* Quantity */}

                      <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50">

                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          className="flex h-9 w-9 items-center justify-center font-bold text-gray-600 transition hover:bg-white hover:text-blue-600"
                        >
                          −
                        </button>

                        <span className="flex h-9 min-w-9 items-center justify-center border-x border-gray-200 bg-white text-sm font-black text-gray-900">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                          className="flex h-9 w-9 items-center justify-center font-bold text-gray-600 transition hover:bg-white hover:text-blue-600"
                        >
                          +
                        </button>

                      </div>


                      {/* Remove */}

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs font-bold text-red-500 transition hover:text-red-700"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* ================================================= */}
          {/* ORDER SUMMARY */}
          {/* ================================================= */}

          <div>

            <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <h2 className="text-xl font-black text-gray-950">
                Order Summary
              </h2>


              {/* Price */}

              <div className="mt-6 space-y-4 border-b border-gray-100 pb-6">

                <div className="flex justify-between text-sm">

                  <span className="text-gray-500">
                    Subtotal
                  </span>

                  <span className="font-bold text-gray-900">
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


              {/* Total */}

              <div className="flex items-center justify-between py-6">

                <span className="font-bold text-gray-700">
                  Total
                </span>

                <span className="text-2xl font-black text-gray-950">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>

              </div>


              {/* Checkout */}

              <button
                type="button"
                className="w-full rounded-xl bg-gray-950 py-4 text-sm font-black text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                Proceed to Checkout →
              </button>


              {/* Secure */}

              <div className="mt-5 rounded-xl bg-gray-50 p-4 text-center">

                <p className="text-xs font-bold text-gray-600">
                  🔒 Secure Checkout
                </p>

                <p className="mt-1 text-[11px] text-gray-400">
                  Your information is protected
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Cart;
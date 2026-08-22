import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import products from "../data/products.js";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
            😕
          </div>

          <h1 className="mt-6 text-3xl font-black text-gray-950">
            Product Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            We couldn't find product #{id}.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex rounded-xl bg-gray-950 px-6 py-3 font-bold text-white transition hover:bg-blue-600"
          >
            ← Back to Products
          </Link>

        </div>
      </main>
    );
  }

  const discount =
    product.oldPrice && product.price
      ? Math.round(
          ((product.oldPrice - product.price) /
            product.oldPrice) *
            100
        )
      : 0;

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:py-12 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* ================= BACK ================= */}

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-gray-500 transition hover:text-blue-600"
        >
          ← Back to Products
        </Link>


        {/* ================= PRODUCT ================= */}

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="grid lg:grid-cols-2">


            {/* ================= IMAGE ================= */}

            <div className="relative bg-gray-100 p-4 sm:p-8 lg:p-10">

              <div className="relative overflow-hidden rounded-2xl bg-white">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[400px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[500px] lg:h-[600px]"
                />

                {/* Discount */}

                {discount > 0 && (
                  <div className="absolute left-5 top-5 rounded-full bg-red-500 px-4 py-2 text-xs font-black text-white shadow-lg">
                    {discount}% OFF
                  </div>
                )}

              </div>

            </div>


            {/* ================= DETAILS ================= */}

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">

              {/* Category */}

              <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-600">
                {product.category}
              </p>


              {/* Name */}

              <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>


              {/* Rating */}

              <div className="mt-5 flex flex-wrap items-center gap-3">

                <div className="flex items-center gap-2 rounded-xl bg-yellow-50 px-3 py-2">

                  <span className="text-yellow-500">
                    ★
                  </span>

                  <span className="font-black text-gray-900">
                    {product.rating}
                  </span>

                </div>

                <span className="text-sm text-gray-500">
                  {product.reviews} customer reviews
                </span>

              </div>


              {/* PRICE */}

              <div className="mt-7 flex flex-wrap items-end gap-4">

                <span className="text-4xl font-black tracking-tight text-gray-950">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>

                {product.oldPrice && (
                  <span className="pb-1 text-lg text-gray-400 line-through">
                    ₹{product.oldPrice.toLocaleString("en-IN")}
                  </span>
                )}

                {discount > 0 && (
                  <span className="rounded-lg bg-green-50 px-2.5 py-1 text-xs font-black text-green-600">
                    Save {discount}%
                  </span>
                )}

              </div>


              {/* Divider */}

              <div className="my-7 h-px bg-gray-100" />


              {/* DESCRIPTION */}

              <div>

                <h2 className="text-sm font-black uppercase tracking-wider text-gray-900">
                  Product Description
                </h2>

                <p className="mt-3 max-w-xl leading-7 text-gray-500">
                  Get the best experience with our{" "}
                  <strong className="text-gray-800">
                    {product.name}
                  </strong>
                  . This premium mobile accessory is designed
                  for everyday use with excellent quality,
                  durability and modern design.
                </p>

              </div>


              {/* FEATURES */}

              <div className="mt-7 grid grid-cols-2 gap-3">

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div className="text-xl">✓</div>
                  <p className="mt-1 text-sm font-bold text-gray-800">
                    Premium Quality
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div className="text-xl">🚚</div>
                  <p className="mt-1 text-sm font-bold text-gray-800">
                    Fast Delivery
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div className="text-xl">🔒</div>
                  <p className="mt-1 text-sm font-bold text-gray-800">
                    Secure Payment
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div className="text-xl">↩️</div>
                  <p className="mt-1 text-sm font-bold text-gray-800">
                    Easy Returns
                  </p>
                </div>

              </div>


              {/* ADD TO CART */}

              <button
                type="button"
                onClick={handleAddToCart}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-gray-950 py-4 text-sm font-black text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-600"
              >
                <span className="text-lg">
                  🛒
                </span>

                Add to Cart
              </button>


              {/* VIEW CART */}

              <Link
                to="/cart"
                className="mt-3 flex w-full items-center justify-center rounded-xl border border-gray-200 bg-white py-4 text-sm font-black text-gray-800 transition hover:border-blue-200 hover:text-blue-600"
              >
                View Shopping Cart →
              </Link>


              {/* DELIVERY INFO */}

              <div className="mt-6 rounded-xl bg-blue-50 p-4">

                <div className="flex gap-3">

                  <span className="text-lg">
                    📦
                  </span>

                  <div>

                    <p className="text-sm font-bold text-gray-900">
                      Fast & Reliable Delivery
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      We deliver across India with secure
                      packaging and reliable shipping.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default ProductDetails;
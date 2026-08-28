import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import products from "../data/products.js";
import Reveal from "../components/Reveal.jsx";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5f0] px-4">
        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl shadow-sm">
            😕
          </div>

          <h1 className="mt-6 font-serif text-3xl font-bold text-[#171717]">
            Product Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            We couldn't find product #{id}.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex rounded-full bg-[#171717] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333]"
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
    alert(`${product.name} added to cart!`);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f5f0] px-4 py-10 sm:py-14 lg:px-8">

      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#e9e5dc] opacity-70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* ================= BACK ================= */}

        <Reveal>

          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-5 py-2.5 text-sm font-bold text-gray-500 shadow-sm transition-all duration-300 hover:-translate-x-1 hover:text-[#171717]"
          >
            ← Back to Products
          </Link>

        </Reveal>


        {/* ================= PRODUCT ================= */}

        <div className="grid overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-[0_25px_70px_rgba(0,0,0,0.08)] lg:grid-cols-2">

          {/* ================= IMAGE ================= */}

          <Reveal className="h-full">

            <div className="relative h-full bg-[#ebe8e1] p-4 sm:p-8 lg:p-10">

              <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-white">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[520px] lg:h-[650px]"
                />

                {/* IMAGE OVERLAY */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

                {/* DISCOUNT */}

                {discount > 0 && (
                  <div className="absolute left-5 top-5 rounded-full bg-[#171717] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    {discount}% Off
                  </div>
                )}

              </div>

            </div>

          </Reveal>


          {/* ================= DETAILS ================= */}

          <Reveal
            className="flex h-full flex-col justify-center"
            delay={150}
          >

            <div className="p-6 sm:p-10 lg:p-14">

              {/* CATEGORY */}

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                {product.category}
              </p>


              {/* NAME */}

              <h1 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>


              {/* RATING */}

              <div className="mt-5 flex flex-wrap items-center gap-3">

                <div className="flex items-center gap-2 rounded-full bg-[#f7f5f0] px-3.5 py-2">

                  <span className="text-yellow-500">
                    ★
                  </span>

                  <span className="text-sm font-bold text-[#171717]">
                    {product.rating}
                  </span>

                </div>

                <span className="text-sm text-gray-400">
                  {product.reviews} customer reviews
                </span>

              </div>


              {/* PRICE */}

              <div className="mt-7 flex flex-wrap items-end gap-4">

                <span className="font-serif text-4xl font-bold tracking-tight text-[#171717]">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>

                {product.oldPrice && (
                  <span className="pb-1 text-lg text-gray-400 line-through">
                    ₹{product.oldPrice.toLocaleString("en-IN")}
                  </span>
                )}

                {discount > 0 && (
                  <span className="rounded-full bg-[#f7f5f0] px-3 py-1.5 text-xs font-bold text-gray-600">
                    Save {discount}%
                  </span>
                )}

              </div>


              {/* DIVIDER */}

              <div className="my-7 h-px bg-black/5" />


              {/* DESCRIPTION */}

              <div>

                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#171717]">
                  Product Description
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                  Get the best experience with our{" "}
                  <strong className="text-[#171717]">
                    {product.name}
                  </strong>
                  . This premium mobile accessory is designed
                  for everyday use with excellent quality,
                  durability and modern design.
                </p>

              </div>


              {/* ================= FEATURES ================= */}

              <div className="mt-7 grid grid-cols-2 gap-3">

                <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                  <div className="text-xl transition-transform duration-300 group-hover:scale-110">
                    ✓
                  </div>

                  <p className="mt-2 text-sm font-bold text-[#171717]">
                    Premium Quality
                  </p>
                </div>


                <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                  <div className="text-xl transition-transform duration-300 group-hover:scale-110">
                    🚚
                  </div>

                  <p className="mt-2 text-sm font-bold text-[#171717]">
                    Fast Delivery
                  </p>
                </div>


                <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                  <div className="text-xl transition-transform duration-300 group-hover:scale-110">
                    🔒
                  </div>

                  <p className="mt-2 text-sm font-bold text-[#171717]">
                    Secure Payment
                  </p>
                </div>


                <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                  <div className="text-xl transition-transform duration-300 group-hover:scale-110">
                    ↩️
                  </div>

                  <p className="mt-2 text-sm font-bold text-[#171717]">
                    Easy Returns
                  </p>
                </div>

              </div>


              {/* ================= ADD TO CART ================= */}

              <button
                type="button"
                onClick={handleAddToCart}
                className="group mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#171717] py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
              >

                <span className="text-lg transition-transform duration-300 group-hover:scale-110">
                  🛒
                </span>

                <span>
                  Add to Cart
                </span>

                <span className="text-lg opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </span>

              </button>


              {/* ================= VIEW CART ================= */}

              <Link
                to="/cart"
                className="mt-3 flex w-full items-center justify-center rounded-xl border border-black/10 bg-white py-4 text-sm font-bold text-[#171717] transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-md"
              >
                View Shopping Cart →
              </Link>


              {/* ================= DELIVERY ================= */}

              <div className="mt-6 rounded-xl border border-black/5 bg-[#f7f5f0] p-4">

                <div className="flex gap-3">

                  <span className="text-lg">
                    📦
                  </span>

                  <div>

                    <p className="text-sm font-bold text-[#171717]">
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

          </Reveal>

        </div>

      </div>

    </main>
  );
}

export default ProductDetails;
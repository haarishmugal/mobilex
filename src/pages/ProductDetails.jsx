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

          <p className="mt-3 text-sm text-gray-500">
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
    <main className="relative min-h-screen overflow-hidden bg-[#f7f5f0] px-4 py-8 sm:py-12 lg:px-8">

      {/* =====================================================
          BACKGROUND DECORATIONS
      ===================================================== */}

      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#e9e5dc] opacity-70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* =====================================================
            BACK BUTTON
        ===================================================== */}

        <Reveal>

          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-2.5 text-xs font-bold text-gray-500 shadow-sm transition-all duration-300 hover:-translate-x-1 hover:text-[#171717] sm:mb-8 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            ← Back to Products
          </Link>

        </Reveal>


        {/* =====================================================
            PRODUCT CONTAINER
        ===================================================== */}

        <div className="overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)] sm:rounded-[2rem]">

          <div className="grid lg:grid-cols-2">


            {/* =================================================
                PRODUCT IMAGE
            ================================================= */}

            <Reveal className="h-full">

              <div className="relative bg-[#ebe8e1] p-3 sm:p-6 lg:p-10">

                <div className="relative overflow-hidden rounded-[1.25rem] bg-white sm:rounded-[1.5rem]">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-[300px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[450px] lg:h-[600px]"
                  />

                  {/* Image Overlay */}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

                  {/* Discount */}

                  {discount > 0 && (
                    <div className="absolute left-4 top-4 rounded-full bg-[#171717] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg sm:left-5 sm:top-5 sm:px-4 sm:py-2 sm:text-xs">
                      {discount}% Off
                    </div>
                  )}

                </div>

              </div>

            </Reveal>


            {/* =================================================
                PRODUCT DETAILS
            ================================================= */}

            <Reveal
              className="flex h-full flex-col justify-center"
              delay={150}
            >

              <div className="p-5 sm:p-8 lg:p-14">

                {/* Category */}

                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 sm:text-[10px]">
                  {product.category}
                </p>


                {/* Product Name */}

                <h1 className="mt-2 font-serif text-2xl font-bold leading-tight tracking-tight text-[#171717] sm:mt-3 sm:text-4xl lg:text-5xl">
                  {product.name}
                </h1>


                {/* Rating */}

                <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">

                  <div className="flex items-center gap-2 rounded-full bg-[#f7f5f0] px-3 py-2">

                    <span className="text-yellow-500">
                      ★
                    </span>

                    <span className="text-xs font-bold text-[#171717] sm:text-sm">
                      {product.rating}
                    </span>

                  </div>

                  <span className="text-xs text-gray-400 sm:text-sm">
                    {product.reviews} customer reviews
                  </span>

                </div>


                {/* Price */}

                <div className="mt-5 flex flex-wrap items-end gap-3 sm:mt-7 sm:gap-4">

                  <span className="font-serif text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>

                  {product.oldPrice && (
                    <span className="pb-0.5 text-base text-gray-400 line-through sm:pb-1 sm:text-lg">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  )}

                  {discount > 0 && (
                    <span className="rounded-full bg-[#f7f5f0] px-2.5 py-1 text-[10px] font-bold text-gray-600 sm:px-3 sm:py-1.5 sm:text-xs">
                      Save {discount}%
                    </span>
                  )}

                </div>


                {/* Divider */}

                <div className="my-5 h-px bg-black/5 sm:my-7" />


                {/* Description */}

                <div>

                  <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#171717] sm:text-xs">
                    Product Description
                  </h2>

                  <p className="mt-2 text-xs leading-6 text-gray-500 sm:mt-3 sm:text-sm sm:leading-7">
                    Get the best experience with our{" "}
                    <strong className="text-[#171717]">
                      {product.name}
                    </strong>
                    . This premium mobile accessory is designed
                    for everyday use with excellent quality,
                    durability and modern design.
                  </p>

                </div>


                {/* =================================================
                    FEATURES
                ================================================= */}

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-3">

                  <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md sm:p-4">

                    <div className="text-lg transition-transform duration-300 group-hover:scale-110">
                      ✓
                    </div>

                    <p className="mt-1.5 text-xs font-bold text-[#171717] sm:mt-2 sm:text-sm">
                      Premium Quality
                    </p>

                  </div>


                  <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md sm:p-4">

                    <div className="text-lg transition-transform duration-300 group-hover:scale-110">
                      🚚
                    </div>

                    <p className="mt-1.5 text-xs font-bold text-[#171717] sm:mt-2 sm:text-sm">
                      Fast Delivery
                    </p>

                  </div>


                  <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md sm:p-4">

                    <div className="text-lg transition-transform duration-300 group-hover:scale-110">
                      🔒
                    </div>

                    <p className="mt-1.5 text-xs font-bold text-[#171717] sm:mt-2 sm:text-sm">
                      Secure Payment
                    </p>

                  </div>


                  <div className="group rounded-xl border border-black/5 bg-[#f7f5f0] p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md sm:p-4">

                    <div className="text-lg transition-transform duration-300 group-hover:scale-110">
                      ↩️
                    </div>

                    <p className="mt-1.5 text-xs font-bold text-[#171717] sm:mt-2 sm:text-sm">
                      Easy Returns
                    </p>

                  </div>

                </div>


                {/* =================================================
                    ADD TO CART
                ================================================= */}

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="group mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#171717] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl sm:mt-8 sm:py-4 sm:text-sm"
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


                {/* =================================================
                    VIEW CART
                ================================================= */}

                <Link
                  to="/cart"
                  className="mt-2.5 flex w-full items-center justify-center rounded-xl border border-black/10 bg-white py-3.5 text-xs font-bold text-[#171717] transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-md sm:mt-3 sm:py-4 sm:text-sm"
                >
                  View Shopping Cart →
                </Link>


                {/* =================================================
                    DELIVERY INFO
                ================================================= */}

                <div className="mt-4 rounded-xl border border-black/5 bg-[#f7f5f0] p-3 sm:mt-6 sm:p-4">

                  <div className="flex gap-3">

                    <span className="text-lg">
                      📦
                    </span>

                    <div>

                      <p className="text-xs font-bold text-[#171717] sm:text-sm">
                        Fast & Reliable Delivery
                      </p>

                      <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-xs sm:leading-5">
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

      </div>

    </main>
  );
}

export default ProductDetails;
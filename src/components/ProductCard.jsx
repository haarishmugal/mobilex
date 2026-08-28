import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Reveal from "./Reveal.jsx";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const discount =
    product.oldPrice && product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart(product);

    alert(`${product.name} added to cart!`);
  };

  return (
    <Reveal className="h-full">

      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] sm:rounded-[1.5rem]">

        {/* =====================================================
            PRODUCT IMAGE
        ===================================================== */}

        <Link
          to={`/product/${product.id}`}
          className="relative block overflow-hidden bg-[#ebe8e1]"
        >

          <div className="relative h-40 overflow-hidden sm:h-64 lg:h-72">

            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* IMAGE OVERLAY */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

          </div>


          {/* =================================================
              DISCOUNT
          ================================================= */}

          {discount > 0 && (
            <div className="absolute left-2 top-2 rounded-full bg-[#171717] px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-white shadow-lg sm:left-4 sm:top-4 sm:px-3.5 sm:py-2 sm:text-[10px]">
              {discount}% Off
            </div>
          )}


          {/* =================================================
              WISHLIST
          ================================================= */}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            aria-label="Add to wishlist"
            className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-black/5 bg-white text-base text-[#171717] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#171717] hover:text-white sm:right-4 sm:top-4 sm:h-10 sm:w-10 sm:text-lg"
          >
            ♡
          </button>


          {/* =================================================
              VIEW PRODUCT
          ================================================= */}

          <div className="pointer-events-none absolute bottom-2 left-1/2 hidden -translate-x-1/2 translate-y-3 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#171717] opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
            View Product
            <span>↗</span>
          </div>

        </Link>


        {/* =====================================================
            PRODUCT INFORMATION
        ===================================================== */}

        <div className="flex flex-1 flex-col p-3 sm:p-5">

          {/* CATEGORY */}

          <p className="truncate text-[8px] font-bold uppercase tracking-[0.15em] text-gray-400 sm:text-[10px] sm:tracking-[0.2em]">
            {product.category}
          </p>


          {/* PRODUCT NAME */}

          <Link
            to={`/product/${product.id}`}
            className="mt-1 line-clamp-2 min-h-10 font-serif text-sm font-bold leading-5 text-[#171717] transition-colors duration-300 hover:text-gray-500 sm:mt-2 sm:min-h-12 sm:text-lg sm:leading-6"
          >
            {product.name}
          </Link>


          {/* =================================================
              RATING
          ================================================= */}

          <div className="mt-3 flex min-w-0 items-center gap-1.5 sm:mt-4 sm:gap-2">

            <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#f7f5f0] px-2 py-1 sm:px-2.5 sm:py-1.5">

              <span className="text-[9px] text-yellow-500 sm:text-xs">
                ★
              </span>

              <span className="text-[10px] font-bold text-[#171717] sm:text-xs">
                {product.rating}
              </span>

            </div>

            <span className="truncate text-[9px] text-gray-400 sm:text-xs">
              {product.reviews} reviews
            </span>

          </div>


          {/* =================================================
              PRICE
          ================================================= */}

          <div className="mt-3 flex flex-wrap items-end gap-1.5 sm:mt-5 sm:gap-3">

            <span className="font-serif text-lg font-bold text-[#171717] sm:text-2xl">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            {product.oldPrice && (
              <span className="mb-0.5 text-[10px] text-gray-400 line-through sm:text-sm">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
            )}

          </div>


          {/* =================================================
              ADD TO CART
          ================================================= */}

          <button
            type="button"
            onClick={handleAddToCart}
            className="group/cart mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] py-3 text-[9px] font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#333333] hover:shadow-lg sm:mt-5 sm:gap-3 sm:py-3.5 sm:text-xs"
          >

            <span className="text-sm transition-transform duration-300 group-hover/cart:scale-110 sm:text-base">
              🛒
            </span>

            <span>
              Add to Cart
            </span>

            <span className="hidden translate-x-0 opacity-0 transition-all duration-300 group-hover/cart:translate-x-1 group-hover/cart:opacity-100 sm:inline">
              →
            </span>

          </button>

        </div>

      </div>

    </Reveal>
  );
}

export default ProductCard;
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
      <div className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]">

        {/* =====================================================
            PRODUCT IMAGE
        ===================================================== */}

        <Link
          to={`/product/${product.id}`}
          className="relative block overflow-hidden bg-[#ebe8e1]"
        >
          <div className="relative h-64 overflow-hidden sm:h-72">

            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Image Overlay */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

          </div>


          {/* =================================================
              DISCOUNT
          ================================================= */}

          {discount > 0 && (
            <div className="absolute left-4 top-4 rounded-full bg-[#171717] px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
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
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-black/5 bg-white text-lg text-[#171717] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#171717] hover:text-white"
          >
            ♡
          </button>


          {/* =================================================
              QUICK VIEW INDICATOR
          ================================================= */}

          <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 translate-y-3 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#171717] opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View Product
            <span>↗</span>
          </div>

        </Link>


        {/* =====================================================
            PRODUCT INFORMATION
        ===================================================== */}

        <div className="flex flex-1 flex-col p-5">

          {/* CATEGORY */}

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            {product.category}
          </p>


          {/* PRODUCT NAME */}

          <Link
            to={`/product/${product.id}`}
            className="mt-2 line-clamp-2 min-h-12 font-serif text-lg font-bold leading-6 text-[#171717] transition-colors duration-300 hover:text-gray-500"
          >
            {product.name}
          </Link>


          {/* =================================================
              RATING
          ================================================= */}

          <div className="mt-4 flex items-center gap-2">

            <div className="flex items-center gap-1 rounded-full bg-[#f7f5f0] px-2.5 py-1.5">

              <span className="text-xs text-yellow-500">
                ★
              </span>

              <span className="text-xs font-bold text-[#171717]">
                {product.rating}
              </span>

            </div>

            <span className="text-xs text-gray-400">
              {product.reviews} reviews
            </span>

          </div>


          {/* =================================================
              PRICE
          ================================================= */}

          <div className="mt-5 flex items-end gap-3">

            <span className="font-serif text-2xl font-bold text-[#171717]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            {product.oldPrice && (
              <span className="mb-0.5 text-sm text-gray-400 line-through">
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
            className="group/cart mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-[#171717] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#333333] hover:shadow-lg"
          >

            <span className="transition-transform duration-300 group-hover/cart:scale-110">
              🛒
            </span>

            <span>
              Add to Cart
            </span>

            <span className="translate-x-0 opacity-0 transition-all duration-300 group-hover/cart:translate-x-1 group-hover/cart:opacity-100">
              →
            </span>

          </button>

        </div>

      </div>
    </Reveal>
  );
}

export default ProductCard;
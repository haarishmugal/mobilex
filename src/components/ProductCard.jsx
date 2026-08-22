import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const discount =
    product.oldPrice && product.price
      ? Math.round(
          ((product.oldPrice - product.price) /
            product.oldPrice) *
            100
        )
      : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart(product);

    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* IMAGE */}

      <Link
        to={`/product/${product.id}`}
        className="relative block overflow-hidden bg-gray-100"
      >
        <div className="relative h-64 overflow-hidden sm:h-72">

          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />

        </div>

        {/* Discount */}

        {discount > 0 && (
          <div className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1.5 text-xs font-black text-white shadow">
            {discount}% OFF
          </div>
        )}

        {/* Wishlist */}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-md transition hover:bg-gray-950 hover:text-white"
        >
          ♡
        </button>
      </Link>


      {/* INFORMATION */}

      <div className="flex flex-1 flex-col p-5">

        {/* Category */}

        <p className="text-xs font-black uppercase tracking-widest text-blue-600">
          {product.category}
        </p>


        {/* Name */}

        <Link
          to={`/product/${product.id}`}
          className="mt-2 line-clamp-2 min-h-12 text-lg font-black text-gray-900 hover:text-blue-600"
        >
          {product.name}
        </Link>


        {/* Rating */}

        <div className="mt-3 flex items-center gap-2">

          <div className="rounded-lg bg-yellow-50 px-2 py-1 text-sm">
            ⭐ {product.rating}
          </div>

          <span className="text-xs text-gray-400">
            {product.reviews} reviews
          </span>

        </div>


        {/* PRICE */}

        <div className="mt-4 flex items-center gap-3">

          <span className="text-2xl font-black text-gray-950">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>
          )}

        </div>


        {/* ADD TO CART */}

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-950 py-3.5 text-sm font-black text-white transition duration-300 hover:bg-blue-600"
        >
          🛒 Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
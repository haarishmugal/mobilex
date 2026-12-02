import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

function Wishlist() {
  const { wishlistIds } = useCart();
  const savedProducts = products.filter((product) =>
    wishlistIds.includes(product.id)
  );

  return (
    <main className="min-h-[60vh] bg-[#f8fafb] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/#products"
          className="text-sm font-semibold text-[#087e8b] hover:underline"
        >
          &#8592; Back to catalog
        </Link>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#e3e9ed] pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
              Saved items
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">
              Your wishlist
            </h1>
          </div>
          <p className="text-sm font-medium text-[#66737f]">
            {savedProducts.length}{" "}
            {savedProducts.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        {savedProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#e3e9ed] bg-white px-6 py-14 text-center shadow-2xs">
            <h2 className="text-2xl font-extrabold text-[#17212b]">
              No saved products yet
            </h2>
            <p className="mt-2 text-sm text-[#66737f]">
              Tap the heart icon on any accessory to bookmark it for later.
            </p>
            <Link
              to="/#products"
              className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]"
            >
              Explore products
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default Wishlist;

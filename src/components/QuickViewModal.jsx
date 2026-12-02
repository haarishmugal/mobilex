import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import { formatPrice, getDiscountPercent } from "../utils/formatPrice.js";

function QuickViewContent({ product, onClose }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(
    () => product.variants?.[0]?.label || "Standard"
  );

  const discount = getDiscountPercent(product.price, product.oldPrice);
  const wishlisted = isWishlisted(product.id);

  return (
    <div
      className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#e3e9ed] bg-white shadow-2xl md:grid-cols-2"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-[#e3e9ed] bg-white text-lg font-bold text-[#17212b] hover:border-[#087e8b]"
      >
        &#215;
      </button>

      <div className="flex items-center justify-center bg-[#edf2f4] p-6">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-square w-full rounded-xl object-cover"
        />
      </div>

      <div className="flex flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[.14em] text-[#087e8b]">
          {product.category}
        </p>
        <h2
          id="quick-view-title"
          className="mt-1.5 text-2xl font-extrabold text-[#17212b]"
        >
          {product.name}
        </h2>

        <div className="mt-2 flex items-center gap-2 text-xs">
          <span className="text-amber-500" aria-hidden="true">
            &#9733;
          </span>
          <span className="font-bold text-[#17212b]">{product.rating}</span>
          <span className="text-[#66737f]">({product.reviews} reviews)</span>
        </div>

        <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
          <span className="text-2xl font-extrabold text-[#17212b]">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice > product.price && (
            <span className="text-sm text-[#89949d] line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
              Save {discount}%
            </span>
          )}
        </div>

        <p className="mt-3 text-sm leading-6 text-[#53616d]">
          {product.description}
        </p>

        {product.variants?.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#66737f]">
              Variant:{" "}
              <span className="text-[#17212b]">{selectedVariant}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.label}
                  type="button"
                  onClick={() => setSelectedVariant(variant.label)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedVariant === variant.label
                      ? "border-[#087e8b] bg-[#eef8f9] text-[#087e8b]"
                      : "border-[#dce4e8] text-[#53616d] hover:border-[#087e8b]"
                  }`}
                >
                  {variant.hex && (
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: variant.hex }}
                    />
                  )}
                  {variant.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2.5 pt-6">
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => {
                addToCart(product, selectedVariant, { openDrawer: true });
                onClose();
              }}
              className={`min-h-11 flex-1 rounded-xl px-4 text-sm font-bold text-white transition-colors ${
                product.inStock
                  ? "bg-[#087e8b] hover:bg-[#066b75]"
                  : "cursor-not-allowed bg-[#cbd5e1] text-[#64748b]"
              }`}
            >
              {product.inStock ? "Add to cart" : "Out of stock"}
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                wishlisted ? "Remove from wishlist" : "Save to wishlist"
              }
              className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors ${
                wishlisted
                  ? "border-rose-200 bg-rose-50 text-rose-600"
                  : "border-[#dce4e8] text-[#53616d] hover:border-rose-300 hover:text-rose-600"
              }`}
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill={wishlisted ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 20.5s-7.5-4.6-9.5-9A5.4 5.4 0 0 1 12 6.6a5.4 5.4 0 0 1 9.5 4.9c-2 4.4-9.5 9-9.5 9Z" />
              </svg>
            </button>
          </div>
          <Link
            to={`/product/${product.id}`}
            onClick={onClose}
            className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[#dce4e8] text-xs font-bold text-[#17212b] hover:border-[#087e8b] hover:text-[#087e8b]"
          >
            View full details &amp; specs &#8594;
          </Link>
        </div>
      </div>
    </div>
  );
}

function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useCart();

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  return (
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-[#17212b]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={closeQuickView}
    >
      <QuickViewContent
        key={quickViewProduct.id}
        product={quickViewProduct}
        onClose={closeQuickView}
      />
    </div>
  );
}

export default QuickViewModal;

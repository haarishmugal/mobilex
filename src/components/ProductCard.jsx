import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import { formatPrice, getDiscountPercent } from "../utils/formatPrice.js";

function matchesDevice(product, deviceId) {
  if (!deviceId || deviceId === "all") return false;
  const text = (product.compatibility || []).join(" ").toLowerCase();
  if (deviceId === "iphone") return text.includes("iphone");
  if (deviceId === "magsafe") return text.includes("magsafe") || text.includes("qi2");
  if (deviceId === "android") return text.includes("android") || text.includes("samsung");
  if (deviceId === "usbc") return text.includes("usb-c") || text.includes("universal");
  return false;
}

function ProductCard({ product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    openQuickView,
    selectedDevice,
  } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const defaultVariant = product.variants?.[0]?.label;
  const isDeviceMatch = matchesDevice(product, selectedDevice);

  const handleAdd = () => {
    if (!product.inStock) return;
    addToCart(product, defaultVariant);
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e3e9ed] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cdd8dd] hover:shadow-md">
      <div className="relative overflow-hidden bg-[#edf2f4]">
        <Link
          to={`/product/${product.id}`}
          className="block"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          {!product.inStock ? (
            <span className="rounded-md bg-[#17212b]/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              Out of stock
            </span>
          ) : (
            <>
              {product.badge && (
                <span className="rounded-md bg-[#087e8b] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                  {product.badge}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 shadow-xs">
                  -{discount}%
                </span>
              )}
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full border bg-white/95 shadow-xs backdrop-blur-xs transition-colors ${
            wishlisted
              ? "border-rose-200 text-rose-600"
              : "border-[#e3e9ed] text-[#53616d] hover:text-rose-600"
          }`}
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 20.5s-7.5-4.6-9.5-9A5.4 5.4 0 0 1 12 6.6a5.4 5.4 0 0 1 9.5 4.9c-2 4.4-9.5 9-9.5 9Z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="absolute bottom-2.5 right-2.5 rounded-lg bg-[#17212b]/85 px-2.5 py-1.5 text-[11px] font-bold text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100 focus:opacity-100"
        >
          Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#087e8b]">
            {product.category}
          </p>
          {product.variants?.some((v) => v.hex) && (
            <div className="flex items-center gap-1" aria-hidden="true">
              {product.variants
                .filter((v) => v.hex)
                .slice(0, 3)
                .map((v) => (
                  <span
                    key={v.label}
                    title={v.label}
                    className="h-2.5 w-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: v.hex }}
                  />
                ))}
            </div>
          )}
        </div>

        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[#17212b] sm:text-base">
          <Link
            to={`/product/${product.id}`}
            className="transition-colors hover:text-[#087e8b]"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-xs">
          <div
            className="flex items-center gap-1.5"
            aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}
          >
            <span className="text-amber-500" aria-hidden="true">
              &#9733;
            </span>
            <span className="font-bold text-[#17212b]">{product.rating}</span>
            <span className="text-[#66737f]">({product.reviews})</span>
          </div>
          {isDeviceMatch && (
            <span className="rounded bg-[#eef8f9] px-1.5 py-0.5 text-[10px] font-bold text-[#087e8b]">
              Fits device
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-2">
          <p className="text-lg font-extrabold text-[#17212b]">
            {formatPrice(product.price)}
          </p>
          {product.oldPrice > product.price && (
            <p className="text-xs font-medium text-[#89949d] line-through">
              {formatPrice(product.oldPrice)}
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={!product.inStock}
          aria-label={
            product.inStock
              ? `Add ${product.name} to cart`
              : `${product.name} is out of stock`
          }
          onClick={handleAdd}
          className={`mt-auto min-h-10 w-full rounded-lg px-3 py-2 text-xs font-bold transition-colors sm:mt-3.5 sm:text-sm ${
            !product.inStock
              ? "cursor-not-allowed bg-[#e3e9ed] text-[#66737f]"
              : justAdded
              ? "bg-emerald-600 text-white"
              : "bg-[#087e8b] text-white hover:bg-[#066b75]"
          }`}
        >
          {!product.inStock
            ? "Out of stock"
            : justAdded
            ? "Added \u2713"
            : "Add to cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;

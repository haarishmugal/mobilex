import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import { formatPrice, getDiscountPercent } from "../utils/formatPrice.js";
import { checkPincodeServiceability } from "../utils/pricing.js";
import { trackEvent } from "../utils/analytics.js";
import { useDocumentTitle } from "../utils/seo.js";

function ProductDetailsView({ product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recentlyViewedIds,
    recordView,
  } = useCart();

  useDocumentTitle(
    `${product.name} | MobileX`,
    product.description || `Shop ${product.name} in the MobileX catalog.`
  );

  const gallery = useMemo(
    () =>
      product.images && product.images.length > 0
        ? product.images
        : [product.image],
    [product.images, product.image]
  );

  const [selectedImage, setSelectedImage] = useState(() => gallery[0]);
  const [selectedVariant, setSelectedVariant] = useState(
    () => product.variants?.[0]?.label || "Standard"
  );
  const [announcement, setAnnouncement] = useState("");
  const [pincode, setPincode] = useState("");
  const [pinResult, setPinResult] = useState(null);

  useEffect(() => {
    recordView(product.id);
    trackEvent("view_item", {
      item_id: product.id,
      category: product.category,
      price: product.price,
    });
  }, [product.id, product.category, product.price, recordView]);

  const relatedProducts = useMemo(() => {
    const sameCategory = products.filter(
      (item) => item.category === product.category && item.id !== product.id
    );
    const others = products.filter(
      (item) => item.category !== product.category && item.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  const recentProducts = useMemo(() => {
    return recentlyViewedIds
      .filter((recentId) => recentId !== product.id)
      .map((recentId) => products.find((item) => item.id === recentId))
      .filter(Boolean)
      .slice(0, 4);
  }, [product.id, recentlyViewedIds]);

  const discount = getDiscountPercent(product.price, product.oldPrice);
  const wishlisted = isWishlisted(product.id);

  const jsonLd = useMemo(
    () =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: gallery,
        description: product.description,
        brand: {
          "@type": "Brand",
          name: product.brand || "MobileX",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.price,
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        },
      }),
    [product, gallery]
  );

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, selectedVariant);
    setAnnouncement(`${product.name} (${selectedVariant}) added to cart.`);
  };

  const handleCheckPincode = (event) => {
    event.preventDefault();
    setPinResult(checkPincodeServiceability(pincode));
  };

  return (
    <main className="bg-[#f8fafb] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <Link
            to="/#products"
            className="font-semibold text-[#087e8b] hover:underline"
          >
            &#8592; Back to products
          </Link>
          <span className="text-[#89949d]">/</span>
          <Link
            to={`/?category=${encodeURIComponent(product.category)}#products`}
            className="font-medium text-[#66737f] hover:text-[#087e8b]"
          >
            {product.category}
          </Link>
        </nav>

        <article className="mt-4 grid overflow-hidden rounded-2xl border border-[#e3e9ed] bg-white shadow-2xs md:grid-cols-2">
          <div className="flex flex-col gap-4 bg-[#edf2f4]/60 p-4 sm:p-8">
            <div className="overflow-hidden rounded-xl bg-white">
              <img
                src={selectedImage}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {gallery.map((imgUrl, index) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    aria-label={`View image ${index + 1} of ${product.name}`}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-all ${
                      selectedImage === imgUrl
                        ? "border-[#087e8b] ring-2 ring-[#087e8b]/20"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-[#087e8b]">
                {product.brand || "MobileX"} · {product.category}
              </p>
              {product.badge && (
                <span className="rounded-md bg-[#eef8f9] px-2 py-0.5 text-[11px] font-bold text-[#087e8b]">
                  {product.badge}
                </span>
              )}
              {!product.inStock && (
                <span className="rounded-md bg-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                  Out of stock
                </span>
              )}
            </div>

            <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#17212b] sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="text-amber-500" aria-hidden="true">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <span className="font-bold text-[#17212b]">{product.rating}</span>
              <span className="text-[#66737f]">
                ({product.reviews} sample reviews)
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-[#e3e9ed] py-4">
              <span className="text-3xl font-extrabold text-[#17212b]">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice > product.price && (
                <>
                  <span className="text-base font-medium text-[#89949d] line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    Save {discount}% (
                    {formatPrice(product.oldPrice - product.price)})
                  </span>
                </>
              )}
            </div>

            {product.description && (
              <p className="mt-4 text-sm leading-6 text-[#53616d]">
                {product.description}
              </p>
            )}

            {product.variants?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#66737f]">
                  Option:{" "}
                  <span className="text-[#17212b]">{selectedVariant}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariant(variant.label)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        selectedVariant === variant.label
                          ? "border-[#087e8b] bg-[#eef8f9] text-[#087e8b]"
                          : "border-[#dce4e8] bg-white text-[#53616d] hover:border-[#087e8b]"
                      }`}
                    >
                      {variant.hex && (
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: variant.hex }}
                        />
                      )}
                      {variant.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.compatibility?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#66737f]">
                  Compatibility
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.compatibility.map((device) => (
                    <span
                      key={device}
                      className="rounded-md border border-[#e3e9ed] bg-[#f8fafb] px-2.5 py-1 text-xs font-medium text-[#53616d]"
                    >
                      {device}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-2.5">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                aria-label={`Add ${product.name} to cart`}
                className={`min-h-12 flex-1 rounded-xl px-5 py-3 text-sm font-bold text-white transition-colors ${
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
                aria-pressed={wishlisted}
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border transition-colors ${
                  wishlisted
                    ? "border-rose-200 bg-rose-50 text-rose-600"
                    : "border-[#dce4e8] bg-white text-[#53616d] hover:border-rose-300 hover:text-rose-600"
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

            <p
              aria-live="polite"
              className="mt-2 min-h-5 text-sm font-medium text-[#087e8b]"
            >
              {announcement}
            </p>
            <Link
              to="/cart"
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#dce4e8] px-5 text-sm font-bold text-[#17212b] hover:border-[#087e8b] hover:text-[#087e8b]"
            >
              View cart
            </Link>

            <form
              onSubmit={handleCheckPincode}
              className="mt-6 rounded-xl border border-[#e3e9ed] bg-[#f8fafb] p-3.5"
            >
              <label
                htmlFor="pincode-check"
                className="text-xs font-bold uppercase tracking-wider text-[#66737f]"
              >
                Check delivery estimate
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="pincode-check"
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN (e.g. 560001)"
                  className="h-9 min-w-0 flex-1 rounded-lg border border-[#dce4e8] bg-white px-3 text-xs outline-none focus:border-[#087e8b]"
                />
                <button
                  type="submit"
                  className="h-9 shrink-0 rounded-lg bg-[#17212b] px-3.5 text-xs font-bold text-white hover:bg-[#087e8b]"
                >
                  Check
                </button>
              </div>
              {pinResult && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    pinResult.valid ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  {pinResult.message}
                </p>
              )}
            </form>

            {product.specs && (
              <div className="mt-6 border-t border-[#e3e9ed] pt-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#66737f]">
                  Specifications (Preview)
                </h2>
                <dl className="mt-3 divide-y divide-[#e3e9ed] rounded-xl border border-[#e3e9ed] bg-[#f8fafb] px-4 text-sm">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between gap-4 py-2.5"
                    >
                      <dt className="text-[#66737f]">{key}</dt>
                      <dd className="text-right font-semibold text-[#17212b]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </article>

        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#17212b]">
              You might also like
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}

        {recentProducts.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xl font-extrabold tracking-tight text-[#17212b]">
              Recently viewed
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {recentProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="grid min-h-[55vh] place-items-center bg-[#f8fafb] px-4 py-12">
        <div className="max-w-md rounded-xl border border-[#e3e9ed] bg-white p-8 text-center">
          <h1 className="text-3xl font-extrabold text-[#17212b]">
            Product not found
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#66737f]">
            This item is not in the current catalog.
          </p>
          <Link
            to="/#products"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]"
          >
            Browse products
          </Link>
        </div>
      </main>
    );
  }

  return <ProductDetailsView key={product.id} product={product} />;
}

export default ProductDetails;

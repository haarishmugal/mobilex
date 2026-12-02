import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/products.js";
import { useCart } from "../context/useCart.js";
import DeviceSelector from "./DeviceSelector.jsx";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";

const PRICE_RANGES = [
  { id: "all", label: "All prices" },
  { id: "under500", label: "Under ₹500" },
  { id: "500to1000", label: "₹500 – ₹1,000" },
  { id: "over1000", label: "Over ₹1,000" },
];

const COMPATIBILITY_FILTERS = [
  { id: "all", label: "All devices" },
  { id: "iphone", label: "iPhone 15 / 16" },
  { id: "magsafe", label: "MagSafe" },
  { id: "android", label: "Samsung / Android" },
  { id: "usbc", label: "Universal USB-C" },
];

function matchesCompatibility(product, filterId) {
  if (filterId === "all") return true;
  const text = (product.compatibility || []).join(" ").toLowerCase();
  if (filterId === "iphone") return text.includes("iphone");
  if (filterId === "magsafe") return text.includes("magsafe") || text.includes("qi2");
  if (filterId === "android") return text.includes("android") || text.includes("samsung");
  if (filterId === "usbc") return text.includes("usb-c") || text.includes("universal");
  return true;
}

function matchesPrice(price, rangeId) {
  if (rangeId === "under500") return price < 500;
  if (rangeId === "500to1000") return price >= 500 && price <= 1000;
  if (rangeId === "over1000") return price > 1000;
  return true;
}

function ProductGrid() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedDevice, setSelectedDevice } = useCart();

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    []
  );

  const queryCategory = searchParams.get("category");
  const category = categories.includes(queryCategory) ? queryCategory : "All";
  const search = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "default";
  const priceRange = searchParams.get("price") || "all";
  const compat = searchParams.get("device") || selectedDevice || "all";
  const inStockOnly = searchParams.get("stock") === "1";

  const updateParam = (key, value, defaultValue = "") => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { preventScrollReset: true, replace: true });
  };

  const handleDeviceChange = (deviceId) => {
    setSelectedDevice(deviceId);
    updateParam("device", deviceId, "all");
  };

  const resetFilters = () => {
    setSelectedDevice("all");
    setSearchParams(new URLSearchParams(), { preventScrollReset: true, replace: true });
  };

  const categoryCounts = useMemo(() => {
    const counts = { All: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const result = products.filter((product) => {
      const haystack = `${product.name} ${product.category} ${product.brand || ""} ${
        product.description || ""
      } ${(product.compatibility || []).join(" ")}`.toLowerCase();

      return (
        haystack.includes(normalizedSearch) &&
        (category === "All" || product.category === category) &&
        matchesPrice(product.price, priceRange) &&
        matchesCompatibility(product, compat) &&
        (!inStockOnly || product.inStock)
      );
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sort === "discount") {
      result.sort((a, b) => {
        const discA = a.oldPrice ? (a.oldPrice - a.price) / a.oldPrice : 0;
        const discB = b.oldPrice ? (b.oldPrice - b.price) / b.oldPrice : 0;
        return discB - discA;
      });
    }
    return result;
  }, [search, category, sort, priceRange, compat, inStockOnly]);

  const hasActiveFilters =
    Boolean(search.trim()) ||
    category !== "All" ||
    sort !== "default" ||
    priceRange !== "all" ||
    compat !== "all" ||
    inStockOnly;

  return (
    <section
      id="products"
      className="scroll-mt-24 bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
                MobileX catalog
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">
                Browse products
              </h2>
              <p className="mt-2 text-sm text-[#66737f]">
                Filter by category, price, or device compatibility.
              </p>
            </div>
            <p className="text-sm font-medium text-[#66737f]" aria-live="polite">
              Showing <strong className="text-[#17212b]">{filteredProducts.length}</strong> of{" "}
              {products.length} {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>
        </Reveal>

        <div className="mt-6">
          <DeviceSelector onSelect={handleDeviceChange} />
        </div>

        <div className="mt-4 grid gap-3 rounded-xl border border-[#e3e9ed] bg-white p-3.5 shadow-2xs sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] lg:items-center lg:p-4">
          <label className="flex min-w-0 items-center gap-2.5 rounded-lg border border-[#dce4e8] bg-[#f8fafb] px-3 focus-within:border-[#087e8b] focus-within:bg-white sm:col-span-2 lg:col-span-1">
            <svg
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#66737f]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(event) => updateParam("q", event.target.value, "")}
              placeholder="Search chargers, MagSafe, earbuds..."
              aria-label="Search products"
              className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#89949d]"
            />
          </label>

          <select
            id="filter-price"
            aria-label="Filter by price range"
            value={priceRange}
            onChange={(event) => updateParam("price", event.target.value, "all")}
            className="h-11 rounded-lg border border-[#dce4e8] bg-white px-3 text-sm font-semibold text-[#17212b]"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.id} value={range.id}>
                {range.label}
              </option>
            ))}
          </select>

          <select
            id="filter-device"
            aria-label="Filter by device compatibility"
            value={compat}
            onChange={(event) => handleDeviceChange(event.target.value)}
            className="h-11 rounded-lg border border-[#dce4e8] bg-white px-3 text-sm font-semibold text-[#17212b]"
          >
            {COMPATIBILITY_FILTERS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            id="sort-products"
            aria-label="Sort products"
            value={sort}
            onChange={(event) => updateParam("sort", event.target.value, "default")}
            className="h-11 rounded-lg border border-[#dce4e8] bg-white px-3 text-sm font-semibold text-[#17212b]"
          >
            <option value="default">Sort: Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
            <option value="discount">Biggest discount</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex max-w-full gap-2 overflow-x-auto pb-1"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => updateParam("category", item, "All")}
                aria-pressed={category === item}
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === item
                    ? "border-[#087e8b] bg-[#087e8b] text-white"
                    : "border-[#dce4e8] bg-white text-[#53616d] hover:border-[#087e8b] hover:text-[#087e8b]"
                }`}
              >
                <span>{item}</span>
                <span
                  className={`text-[10px] ${
                    category === item ? "text-white/80" : "text-[#89949d]"
                  }`}
                >
                  {categoryCounts[item]}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#53616d]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) =>
                  updateParam("stock", event.target.checked ? "1" : "", "")
                }
                className="h-4 w-4 accent-[#087e8b]"
              />
              In stock only
            </label>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-[#087e8b] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-[#e3e9ed] bg-white px-4 py-14 text-center">
            <h3 className="text-lg font-bold text-[#17212b]">No products found</h3>
            <p className="mt-2 text-sm text-[#66737f]">
              Try adjusting your search keywords or clearing active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-10 items-center rounded-lg bg-[#087e8b] px-4 text-sm font-bold text-white hover:bg-[#066b75]"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;

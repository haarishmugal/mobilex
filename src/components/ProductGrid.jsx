import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

function ProductGrid() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [searchParams, setSearchParams] = useSearchParams();
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const queryCategory = searchParams.get("category");
  const category = categories.includes(queryCategory) ? queryCategory : "All";

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const result = products.filter((product) =>
      `${product.name} ${product.category}`.toLowerCase().includes(normalizedSearch) &&
      (category === "All" || product.category === category)
    );
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, category, sort]);

  const chooseCategory = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value === "All") next.delete("category");
    else next.set("category", value);
    setSearchParams(next, { preventScrollReset: true });
  };

  const resetFilters = () => {
    setSearch("");
    setSort("default");
    chooseCategory("All");
  };

  return <section id="products" className="scroll-mt-24 bg-[#f8fafb] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">MobileX products</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">Browse products</h2><p className="mt-2 text-sm text-[#66737f]">Search the catalog or narrow it by category.</p></div>
        <p className="text-sm text-[#66737f]" aria-live="polite">Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}</p>
      </div>

      <aside className="mt-5 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950" role="note">
        <strong>Storefront preview:</strong> Product names, prices, ratings, and images below are sample data, not approved offers. Product compatibility has not been verified. Do not use this catalog to make a purchase decision.
      </aside>

      <div className="mt-7 grid gap-3 rounded-lg border border-[#e3e9ed] bg-white p-3 sm:grid-cols-[1fr_auto] sm:p-4">
        <label className="flex min-w-0 items-center gap-2 rounded-md border border-[#dce4e8] px-3"><span className="text-xs font-semibold text-[#66737f]">Search</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name of an accessory" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#89949d]" /></label>
        <label className="sr-only" htmlFor="sort-products">Sort products</label>
        <select id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)} className="h-11 rounded-md border border-[#dce4e8] bg-white px-3 text-sm font-semibold text-[#17212b]"><option value="default">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Rating: high to low</option></select>
      </div>

      <div role="group" aria-label="Filter by category" className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {categories.map((item) => <button key={item} type="button" onClick={() => chooseCategory(item)} aria-pressed={category === item} className={`min-h-10 shrink-0 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${category === item ? "border-[#087e8b] bg-[#087e8b] text-white" : "border-[#dce4e8] bg-white text-[#53616d] hover:border-[#087e8b]"}`}>{item}</button>)}
      </div>

      {filteredProducts.length > 0 ? <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="mt-5 border border-[#e3e9ed] bg-white px-4 py-14 text-center"><h3 className="text-lg font-bold text-[#17212b]">No products found</h3><p className="mt-2 text-sm text-[#66737f]">Try a different search or category.</p><button type="button" onClick={resetFilters} className="mt-4 min-h-10 px-3 font-semibold text-[#087e8b] hover:underline">Clear filters</button></div>}
    </div>
  </section>;
}

export default ProductGrid;

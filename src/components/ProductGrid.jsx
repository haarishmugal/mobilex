import { useState } from "react";
import products from "../data/products.js";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";

function ProductGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // =====================================================
  // GET CATEGORIES
  // =====================================================

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // =====================================================
  // FILTER PRODUCTS
  // =====================================================

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // =====================================================
  // SORT PRODUCTS
  // =====================================================

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-[#f7f5f0] px-4 py-20 sm:py-24 lg:px-8"
    >
      {/* =====================================================
          BACKGROUND DECORATIONS
      ===================================================== */}

      <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#e9e5dc] opacity-70 blur-3xl" />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative mx-auto max-w-7xl">

        {/* =====================================================
            SECTION HEADING
        ===================================================== */}

        <Reveal className="mx-auto mb-14 max-w-2xl text-center">

          {/* Label */}

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#171717]" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-600">
              Our Collection
            </span>
          </div>

          {/* Heading */}

          <h2 className="font-serif text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
            Featured{" "}
            <span className="italic">
              Products
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Discover premium mobile accessories designed to
            make your everyday experience better.
          </p>

        </Reveal>


        {/* =====================================================
            SEARCH + SORT
        ===================================================== */}

        <Reveal className="mb-8">

          <div className="rounded-[1.5rem] border border-black/5 bg-white/80 p-4 shadow-[0_15px_50px_rgba(0,0,0,0.05)] backdrop-blur-sm">

            <div className="flex flex-col gap-3 md:flex-row">

              {/* Search */}

              <div className="group relative flex-1">

                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition duration-300 group-focus-within:text-[#171717]">
                  🔍
                </span>

                <input
                  type="text"
                  placeholder="Search mobile accessories..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-[#f7f5f0] py-3.5 pl-11 pr-4 text-sm text-[#171717] outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-black/20 focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,0,0,0.04)]"
                />

              </div>


              {/* Sort */}

              <div className="relative">

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full cursor-pointer appearance-none rounded-xl border border-black/10 bg-[#f7f5f0] px-5 py-3.5 pr-11 text-sm font-semibold text-[#171717] outline-none transition-all duration-300 focus:border-black/20 focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,0,0,0.04)] md:w-60"
                >

                  <option value="default">
                    Sort By
                  </option>

                  <option value="low">
                    Price: Low to High
                  </option>

                  <option value="high">
                    Price: High to Low
                  </option>

                  <option value="rating">
                    Highest Rated
                  </option>

                </select>

                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                  ↓
                </span>

              </div>

            </div>

          </div>

        </Reveal>


        {/* =====================================================
            CATEGORY FILTERS
        ===================================================== */}

        <Reveal className="mb-10">

          <div className="overflow-x-auto pb-2">

            <div className="flex min-w-max gap-2">

              {categories.map((item) => (

                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                    category === item
                      ? "bg-[#171717] text-white shadow-lg"
                      : "border border-black/10 bg-white text-gray-600 hover:-translate-y-0.5 hover:border-black/20 hover:bg-[#171717] hover:text-white hover:shadow-md"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

        </Reveal>


        {/* =====================================================
            PRODUCT HEADER
        ===================================================== */}

        <Reveal className="mb-7">

          <div className="flex items-center justify-between">

            <p className="text-sm text-gray-500">

              Showing{" "}

              <span className="font-bold text-[#171717]">
                {filteredProducts.length}
              </span>{" "}

              products

            </p>


            {search && (

              <button
                type="button"
                onClick={() => setSearch("")}
                className="rounded-full px-3 py-2 text-xs font-bold text-gray-500 transition duration-300 hover:bg-white hover:text-[#171717]"
              >
                Clear Search
              </button>

            )}

          </div>

        </Reveal>


        {/* =====================================================
            PRODUCTS
        ===================================================== */}

        {filteredProducts.length > 0 ? (

          /*
           * IMPORTANT:
           * Do NOT wrap this grid in another Reveal.
           *
           * Each ProductCard already has its own Reveal.
           * This allows every card to animate individually.
           */

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        ) : (

          /* =====================================================
             NO PRODUCTS
          ===================================================== */

          <Reveal>

            <div className="rounded-[2rem] border border-black/5 bg-white px-6 py-20 text-center shadow-[0_20px_60px_rgba(0,0,0,0.05)]">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f7f5f0] text-3xl">
                🔍
              </div>

              <h3 className="mt-6 font-serif text-2xl font-bold text-[#171717]">
                No Products Found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                Try searching for another product or choose a
                different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setSort("default");
                }}
                className="mt-7 rounded-full bg-[#171717] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
              >
                Clear Filters
              </button>

            </div>

          </Reveal>

        )}

      </div>

    </section>
  );
}

export default ProductGrid;
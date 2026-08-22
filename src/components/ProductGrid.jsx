import { useState } from "react";
import products from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

function ProductGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Get categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter products
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products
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
      className="relative overflow-hidden bg-gray-50 px-4 py-16 sm:py-20 lg:px-8"
    >
      {/* Background Decoration */}

      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-indigo-100/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* ================================================= */}
        {/* SECTION HEADING */}
        {/* ================================================= */}

        <div className="mx-auto mb-12 max-w-2xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">

            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Our Collection
            </span>

          </div>

          <h2 className="text-3xl font-black tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Featured{" "}
            <span className="text-blue-600">
              Products
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Discover premium mobile accessories designed to
            make your everyday experience better.
          </p>

        </div>


        {/* ================================================= */}
        {/* SEARCH + SORT */}
        {/* ================================================= */}

        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-4 md:flex-row">

            {/* Search */}

            <div className="relative flex-1">

              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>

              <input
                type="text"
                placeholder="Search mobile accessories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />

            </div>


            {/* Sort */}

            <div className="relative">

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-gray-50 px-5 py-3.5 pr-10 text-sm font-semibold text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 md:w-56"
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

              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                ↓
              </span>

            </div>

          </div>

        </div>


        {/* ================================================= */}
        {/* CATEGORY FILTERS */}
        {/* ================================================= */}

        <div className="mb-8 overflow-x-auto pb-2">

          <div className="flex min-w-max gap-2">

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition duration-300 ${
                  category === item
                    ? "bg-gray-950 text-white shadow-lg"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

        </div>


        {/* ================================================= */}
        {/* PRODUCT HEADER */}
        {/* ================================================= */}

        <div className="mb-6 flex items-center justify-between">

          <div>

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-black text-gray-900">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>

          </div>

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              Clear Search
            </button>
          )}

        </div>


        {/* ================================================= */}
        {/* PRODUCTS */}
        {/* ================================================= */}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        ) : (

          /* No Products */

          <div className="rounded-3xl border border-gray-200 bg-white px-6 py-20 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-50 text-4xl">
              🔍
            </div>

            <h3 className="mt-5 text-xl font-black text-gray-900">
              No products found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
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
              className="mt-6 rounded-xl bg-gray-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
            >
              Clear Filters
            </button>

          </div>

        )}

      </div>
    </section>
  );
}

export default ProductGrid;
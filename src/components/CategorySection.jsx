import { Link } from "react-router-dom";
import products from "../data/products.js";
import Reveal from "./Reveal.jsx";

const categories = [...new Set(products.map((product) => product.category))].map(
  (name) => ({
    name,
    product: products.find((product) => product.category === name),
    count: products.filter((product) => product.category === name).length,
  })
);

function CategorySection() {
  return (
    <section
      id="categories"
      className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">
                Shop by category
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">
                Find your everyday essential
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#66737f]">
              Choose a category to jump directly to matching accessories in the
              catalog.
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-4">
          {categories.map(({ name, product, count }, index) => (
            <Reveal key={name} delay={index * 45}>
              <Link
                to={`/?category=${encodeURIComponent(name)}#products`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e3e9ed] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087e8b] hover:shadow-md focus-visible:outline-offset-2"
              >
                <div className="relative overflow-hidden bg-[#edf2f4]">
                  <img
                    src={product.image}
                    alt=""
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#17212b] backdrop-blur-xs">
                    {count} {count === 1 ? "item" : "items"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5 sm:p-4">
                  <h3 className="text-sm font-bold text-[#17212b] transition-colors group-hover:text-[#087e8b]">
                    {name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-sm text-[#89949d] transition-transform group-hover:translate-x-0.5 group-hover:text-[#087e8b]"
                  >
                    &#8594;
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;

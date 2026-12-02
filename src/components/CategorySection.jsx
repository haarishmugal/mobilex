import { Link } from "react-router-dom";
import products from "../data/products.js";

const categories = [...new Set(products.map((product) => product.category))].map((name) => ({
  name,
  product: products.find((product) => product.category === name),
  count: products.filter((product) => product.category === name).length,
}));

function CategorySection() {
  return <section id="categories" className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">Shop by category</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">Find your everyday essential</h2></div>
        <p className="max-w-md text-sm leading-6 text-[#66737f]">Choose a category to see matching products from the current collection.</p>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {categories.map(({ name, product, count }) => <Link key={name} to={`/?category=${encodeURIComponent(name)}#products`} className="group overflow-hidden border border-[#e3e9ed] bg-white transition-colors hover:border-[#087e8b] focus-visible:outline-offset-2">
          <div className="overflow-hidden bg-[#edf2f4]"><img src={product.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" /></div>
          <div className="p-3 sm:p-4"><h3 className="text-sm font-bold text-[#17212b] group-hover:text-[#087e8b]">{name}</h3><p className="mt-1 text-xs text-[#66737f]">{count} {count === 1 ? "product" : "products"}</p></div>
        </Link>)}
      </div>
    </div>
  </section>;
}

export default CategorySection;

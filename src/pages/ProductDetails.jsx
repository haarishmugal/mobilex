import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import products from "../data/products.js";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format(value);

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [announcement, setAnnouncement] = useState("");
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <main className="grid min-h-[55vh] place-items-center bg-[#f8fafb] px-4 py-12">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-extrabold text-[#17212b]">Product not found</h1>
        <p className="mt-3 text-sm leading-6 text-[#66737f]">This item is not in the current catalog.</p>
        <Link to="/#products" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">Browse products</Link>
      </div>
    </main>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAnnouncement(`${product.name} added to cart.`);
  };

  return <main className="bg-[#f8fafb] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
    <div className="mx-auto max-w-6xl">
      <Link to="/#products" className="inline-flex min-h-10 items-center text-sm font-semibold text-[#087e8b] hover:underline">&#8592; Back to products</Link>
      <aside className="mt-3 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950" role="note">
        <strong>Storefront preview:</strong> This listing uses sample product details and imagery. Price, ratings, and compatibility have not been approved or verified.
      </aside>
      <article className="mt-3 grid overflow-hidden border border-[#e3e9ed] bg-white md:grid-cols-2">
        <div className="flex items-center justify-center bg-[#edf2f4] p-4 sm:p-8">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-contain" />
        </div>
        <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#087e8b]">{product.category}</p>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#17212b] sm:text-3xl lg:text-4xl">{product.name}</h1>

          <dl className="mt-6 divide-y divide-[#e3e9ed] border-y border-[#e3e9ed]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <dt className="text-sm text-[#66737f]">Listed price</dt>
              <dd className="text-2xl font-extrabold text-[#17212b]">{formatPrice(product.price)}</dd>
            </div>
            {product.oldPrice != null && <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
              <dt className="text-sm text-[#66737f]">Comparison price</dt>
              <dd className="text-sm font-medium text-[#53616d]">{formatPrice(product.oldPrice)}</dd>
            </div>}
          </dl>

          <button type="button" onClick={handleAddToCart} aria-label={`Add ${product.name} to cart`} className="mt-6 min-h-12 w-full rounded-md bg-[#087e8b] px-5 py-3 text-sm font-bold text-white hover:bg-[#066b75]">Add to cart</button>
          <p aria-live="polite" className="mt-2 min-h-5 text-sm font-medium text-[#087e8b]">{announcement}</p>
          <Link to="/cart" className="mt-2 inline-flex min-h-11 w-full items-center justify-center border border-[#dce4e8] px-5 text-sm font-bold text-[#17212b] hover:border-[#087e8b]">View cart</Link>
        </div>
      </article>
    </div>
  </main>;
}

export default ProductDetails;

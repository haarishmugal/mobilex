import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import Reveal from "./Reveal.jsx";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format(value);

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return <Reveal className="h-full">
    <article className="group flex h-full flex-col overflow-hidden border border-[#e3e9ed] bg-white transition-shadow hover:shadow-lg">
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-[#edf2f4]" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
        {discount > 0 && <span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[11px] font-bold text-[#087e8b]">Save {discount}%</span>}
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#66737f]">{product.category}</p>
        <Link to={`/product/${product.id}`} className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[#17212b] hover:text-[#087e8b] sm:text-base">{product.name}</Link>
        <div className="mt-2 flex items-center gap-1.5 text-xs" aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}><span className="text-amber-600" aria-hidden="true">&#9733;</span><span className="font-semibold">{product.rating}</span><span className="text-[#66737f]">({product.reviews} reviews)</span></div>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1"><span className="text-lg font-extrabold text-[#17212b]">{formatPrice(product.price)}</span>{product.oldPrice && <span className="text-xs text-[#66737f] line-through">{formatPrice(product.oldPrice)}</span>}</div>
        <button type="button" onClick={() => { addToCart(product); setAdded(true); }} className="mt-3 min-h-10 w-full rounded-md bg-[#087e8b] px-3 text-xs font-bold text-white hover:bg-[#066b75] sm:text-sm">Add to cart</button>
        <p aria-live="polite" className="sr-only">{added ? `${product.name} added to cart.` : ""}</p>
      </div>
    </article>
  </Reveal>;
}

export default ProductCard;

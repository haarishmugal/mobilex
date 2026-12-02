import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format(value);

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  return <article className="group flex h-full flex-col overflow-hidden border border-[#e3e9ed] bg-white">
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-[#edf2f4]" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" className="aspect-square w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#66737f]">{product.category}</p>
        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[#17212b] sm:text-base"><Link to={`/product/${product.id}`} className="hover:text-[#087e8b]">{product.name}</Link></h3>
        <div className="mt-2 flex items-center gap-1.5 text-xs" aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}><span className="text-amber-600" aria-hidden="true">&#9733;</span><span className="font-semibold">{product.rating}</span><span className="text-[#66737f]">({product.reviews} reviews)</span></div>
        <p className="mt-3 text-lg font-extrabold text-[#17212b]">{formatPrice(product.price)}</p>
        <button type="button" aria-label={`Add ${product.name} to cart`} onClick={() => { addToCart(product); setAdded(true); }} className="mt-auto min-h-10 w-full rounded-md bg-[#087e8b] px-3 py-2 text-xs font-bold text-white hover:bg-[#066b75] sm:mt-3 sm:text-sm">Add to cart</button>
        <p aria-live="polite" className="sr-only">{added ? `${product.name} added to cart.` : ""}</p>
      </div>
  </article>;
}

export default ProductCard;

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import products from "../data/products.js";

const formatPrice = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [announcement, setAnnouncement] = useState("");
  const product = products.find((item) => item.id === Number(id));

  if (!product) return <main className="grid min-h-[55vh] place-items-center bg-[#f8fafb] px-4 py-12"><div className="max-w-md text-center"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">MobileX</p><h1 className="mt-3 text-3xl font-extrabold text-[#17212b]">Product not found</h1><p className="mt-3 text-sm leading-6 text-[#66737f]">This item is not in the current catalog.</p><Link to="/#products" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">Browse products</Link></div></main>;

  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  const handleAddToCart = () => {
    addToCart(product);
    setAnnouncement(`${product.name} added to cart.`);
  };

  return <main className="bg-[#f8fafb] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <Link to="/#products" className="text-sm font-semibold text-[#087e8b] hover:underline">&#8592; Back to products</Link>
      <article className="mt-5 grid overflow-hidden border border-[#e3e9ed] bg-white lg:grid-cols-2">
        <div className="relative bg-[#edf2f4] p-3 sm:p-6 lg:p-10"><img src={product.image} alt={product.name} className="aspect-square max-h-[640px] w-full object-cover" />{discount > 0 && <span className="absolute left-6 top-6 bg-white px-3 py-1.5 text-xs font-bold text-[#087e8b]">Save {discount}%</span>}</div>
        <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-12">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">{product.category}</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#17212b] sm:text-4xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm" aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}><span className="text-amber-600" aria-hidden="true">&#9733;</span><span className="font-semibold">{product.rating}</span><span className="text-[#66737f]">({product.reviews} reviews in catalog data)</span></div>
          <div className="mt-5 flex flex-wrap items-baseline gap-3"><span className="text-3xl font-extrabold text-[#17212b]">{formatPrice(product.price)}</span>{product.oldPrice && <><span className="text-base text-[#66737f] line-through">{formatPrice(product.oldPrice)}</span><span className="text-sm font-semibold text-[#087e8b]">Save {discount}%</span></>}</div>
          <div className="my-6 border-t border-[#e3e9ed]" />
          <h2 className="text-sm font-bold text-[#17212b]">Product information</h2>
          <p className="mt-2 text-sm leading-6 text-[#66737f]">This item is listed in {product.category}. Price and rating are shown from the current product catalog.</p>
          <dl className="mt-5 divide-y divide-[#e3e9ed] border-y border-[#e3e9ed] text-sm"><div className="flex justify-between gap-4 py-3"><dt className="text-[#66737f]">Category</dt><dd className="font-semibold text-[#17212b]">{product.category}</dd></div><div className="flex justify-between gap-4 py-3"><dt className="text-[#66737f]">Listed price</dt><dd className="font-semibold text-[#17212b]">{formatPrice(product.price)}</dd></div></dl>
          <button type="button" onClick={handleAddToCart} className="mt-6 min-h-12 rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">Add to cart</button>
          <p aria-live="polite" className="mt-3 min-h-5 text-sm font-medium text-[#087e8b]">{announcement}</p>
          <Link to="/cart" className="mt-2 inline-flex min-h-11 items-center justify-center border border-[#dce4e8] px-5 text-sm font-bold text-[#17212b] hover:border-[#087e8b]">View cart</Link>
        </div>
      </article>
    </div>
  </main>;
}

export default ProductDetails;

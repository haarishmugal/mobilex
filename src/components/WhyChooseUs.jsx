import { Link } from "react-router-dom";

const details = [
  { mark: "01", title: "Browse by category", copy: "Jump straight to cases, audio, chargers, cables, and more." },
  { mark: "02", title: "Compare at a glance", copy: "See listed prices, sale prices, and product ratings on each item." },
  { mark: "03", title: "Prices in INR", copy: "Product and cart prices use Indian rupees." },
  { mark: "04", title: "Pick up where you left off", copy: "Your cart is saved in this browser while you shop." },
];

function WhyChooseUs() {
  return <section id="about" className="border-t border-[#e3e9ed] bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]">A simpler way to shop</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#17212b] sm:text-4xl">Useful details, easy choices.</h2><p className="mt-3 text-sm leading-6 text-[#66737f]">Find an accessory, check the product information, and add it to your cart when you are ready.</p></div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {details.map((item) => <article key={item.mark} className="border border-[#e3e9ed] bg-[#f8fafb] p-5 sm:p-6"><span className="text-xs font-bold tracking-widest text-[#087e8b]">{item.mark}</span><h3 className="mt-4 text-base font-bold text-[#17212b]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#66737f]">{item.copy}</p></article>)}
      </div>
      <div className="mt-7 flex flex-col items-start justify-between gap-4 border border-[#dce4e8] bg-[#f8fafb] p-5 sm:flex-row sm:items-center sm:p-6"><div><p className="text-sm font-bold text-[#17212b]">Ready to browse?</p><p className="mt-1 text-sm text-[#66737f]">Explore all products in the current collection.</p></div><Link to="/#products" className="inline-flex min-h-11 items-center rounded-md bg-[#087e8b] px-5 text-sm font-bold text-white hover:bg-[#066b75]">View products <span aria-hidden="true" className="ml-2">&#8594;</span></Link></div>
    </div>
  </section>;
}

export default WhyChooseUs;

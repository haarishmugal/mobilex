import { Link } from "react-router-dom";

function Footer() {
  return <footer className="border-t border-[#25313a] bg-[#17212b] text-white">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
      <div><Link to="/" className="text-lg font-extrabold tracking-tight">MOBILE<span className="text-[#56bdc5]">X</span></Link><p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">Everyday accessories for the devices you rely on.</p></div>
      <div><h2 className="text-xs font-bold uppercase tracking-widest text-slate-300">Explore</h2><div className="mt-4 flex flex-col gap-3 text-sm text-slate-300"><a href="/#products" className="hover:text-white">Shop all</a><a href="/#categories" className="hover:text-white">Categories</a><a href="/#about" className="hover:text-white">About MobileX</a></div></div>
      <div><h2 className="text-xs font-bold uppercase tracking-widest text-slate-300">Shopping</h2><div className="mt-4 flex flex-col gap-3 text-sm text-slate-300"><Link to="/cart" className="hover:text-white">Shopping cart</Link><Link to="/checkout" className="hover:text-white">Demo checkout</Link></div></div>
    </div>
    <div className="border-t border-white/10"><div className="mx-auto max-w-7xl px-4 py-4 text-xs text-slate-400 sm:px-6 lg:px-8">&#169; {new Date().getFullYear()} MobileX</div></div>
  </footer>;
}
export default Footer;

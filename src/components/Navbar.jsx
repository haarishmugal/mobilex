import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

const links = [["Shop", "/#products"], ["Categories", "/#categories"], ["How it works", "/#about"]];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const closeMenu = () => setMenuOpen(false);

  return <header className="sticky top-0 z-50 border-b border-[#e3e9ed] bg-white/95 backdrop-blur">
    <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <Link to="/" className="flex items-center gap-2.5" aria-label="MobileX home">
        <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-lg bg-[#087e8b] font-bold text-white">M</span>
        <span className="font-[Manrope] text-lg font-extrabold tracking-tight">MOBILE<span className="text-[#087e8b]">X</span></span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
        {links.map(([label, href]) => <a key={label} href={href} className="text-sm font-semibold text-[#53616d] transition-colors hover:text-[#087e8b]">{label}</a>)}
      </nav>
      <div className="flex items-center gap-2">
        <Link to="/cart" className="relative inline-flex h-10 items-center gap-2 rounded-lg border border-[#e3e9ed] px-3 text-sm font-semibold hover:border-[#087e8b] hover:text-[#087e8b]" aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}>
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.5L20 9H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          <span className="hidden sm:inline">Cart</span>{cartCount > 0 && <span aria-hidden="true" className="grid h-5 min-w-5 place-items-center rounded-full bg-[#087e8b] px-1 text-[11px] text-white">{cartCount}</span>}
        </Link>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-[#e3e9ed] lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <span aria-hidden="true">&#215;</span> : <span aria-hidden="true">&#9776;</span>}</button>
      </div>
    </div>
    {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-[#e3e9ed] bg-white px-4 py-3 lg:hidden">{links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu} className="block rounded-md px-3 py-3 text-sm font-semibold text-[#53616d] hover:bg-[#f3f7f8]">{label}</a>)}</nav>}
  </header>;
}

export default Navbar;
